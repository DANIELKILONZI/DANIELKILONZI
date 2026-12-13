#!/usr/bin/env node
"use strict";

// A local simulation, not a POS integration. No requests, credentials, or writes
// outside this process. The list below represents durable kitchen tickets.
const order = Object.freeze({ key: "demo:shop-01:order-018", lines: [{ sku: "rice", qty: 1 }] });

function makeBarrier(parties) {
  let waiting = 0, release;
  const done = new Promise(resolve => { release = resolve; });
  return async () => { if (++waiting === parties) release(); await done; };
}

function mockPOS() {
  const tickets = [], byKey = new Map();
  const fingerprint = o => JSON.stringify(o.lines);
  return {
    get tickets() { return tickets.slice(); },
    lookup(key) { return byKey.get(key); },
    createWithoutUniqueness(o) {
      const entry = { key: o.key, id: "T-" + (tickets.length + 1), fingerprint: fingerprint(o) };
      tickets.push(entry); byKey.set(o.key, entry); return entry;
    },
    // Synchronous on purpose: represents one atomic destination-side operation.
    // A real POS has to enforce this at the database or provider boundary.
    createOnce(o) {
      const prior = byKey.get(o.key);
      if (prior) return prior.fingerprint === fingerprint(o)
        ? { status: "EXISTING", id: prior.id }
        : { status: "HOLD_PAYLOAD_CHANGED", id: prior.id };
      return { status: "CREATED", id: this.createWithoutUniqueness(o).id };
    }
  };
}

function assert(condition, description) {
  if (!condition) throw Error(description);
  console.log("PASS: " + description);
}

async function run() {
  const legacy = mockPOS(), sameMoment = makeBarrier(2);
  const lookupThenCreate = async () => {
    const prior = legacy.lookup(order.key);
    await sameMoment(); // Both saw the missing row before either tried to create.
    return prior ?? legacy.createWithoutUniqueness(order);
  };
  const unsafe = await Promise.all([lookupThenCreate(), lookupThenCreate()]);
  assert(legacy.tickets.length === 2 && unsafe[0].id !== unsafe[1].id,
    "control: simultaneous lookup-then-create produced two tickets");

  const safe = mockPOS(), race = makeBarrier(2);
  const createWithKey = async () => { await race(); return safe.createOnce(order); };
  const results = await Promise.all([createWithKey(), createWithKey()]);
  assert(safe.tickets.length === 1 && results[0].id === results[1].id &&
    results.map(x => x.status).sort().join("/") === "CREATED/EXISTING",
    "atomic create-or-return gave both attempts the same ticket");

  const lost = mockPOS();
  const send = () => { lost.createOnce(order); throw Error("SIMULATED_LOST_REPLY"); };
  try { send(); } catch (e) { if (e.message !== "SIMULATED_LOST_REPLY") throw e; }
  const recovered = lost.createOnce(order);
  assert(recovered.status === "EXISTING" && recovered.id === lost.tickets[0].id && lost.tickets.length === 1,
    "a lost reply recovered the existing ticket without another kitchen send");

  const changed = lost.createOnce({ key: order.key, lines: [{ sku: "rice", qty: 2 }] });
  assert(changed.status === "HOLD_PAYLOAD_CHANGED" && lost.tickets.length === 1,
    "the same reference with changed items held for review");

  // When neither lookup nor destination-side create-once is available, don't dispatch.
  function onTimeoutWithoutReceipt(lookupAvailable, destinationCanCreateOnce) {
    return !lookupAvailable && !destinationCanCreateOnce ? "HOLD_UNKNOWN" : "RECONCILE";
  }
  assert(onTimeoutWithoutReceipt(false, false) === "HOLD_UNKNOWN" && lost.tickets.length === 1,
    "no receipt or safe destination primitive means hold, not a second write");
}
run().catch(e => { console.error(e.message); if (typeof process !== "undefined") process.exitCode = 1; throw e; });
