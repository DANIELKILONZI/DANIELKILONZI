# Daniel Kilonzi Kimeu

**Android systems engineer in Kenya · Founder, Silicon Oath**

<img src="./assets/handoff-bench.svg" width="100%" alt="The Handoff Bench: observe, test, hand off.">

A phone rings. The display stays dark. It would be easy to write “replace the screen.” I’d write down what happened and what I still need to check. That’s how I work on Android devices, offline software and automations someone else has to run after I leave.

[**Try a public example**](#three-things-to-try) · [**Hire me**](./WORK-WITH-ME.md#start-with-the-job-your-team-owns) · [**LinkedIn**](https://www.linkedin.com/in/daniel-kimeu/)

## Three things to try

**01 / Change one line.** [Open the Silicon Oath verifier](https://danielkilonzi.github.io/silicon-oath/#verify) and change the display finding in a sample inspection. The original verifies; the edited record doesn’t. The record is synthetic and the signature check is real. A valid signature doesn’t tell you whether the inspection was right. [CI evidence](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941)

**02 / Disconnect two peers.** [Run the offline rejoin scenario](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer#reproduce-a-disconnect-and-rejoin). In the simulated run, the peers exchange two missing message bodies after reconnecting. A second sync sends none. [CI evidence](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/actions/runs/48551881639)

**03 / Give two workers the same order.** [Import the n8n rehearsal](./workflow-rehearsals/README.md#try-each-one). In the mock POS, checking before writing creates two tickets. An atomic create-or-return produces one. The published workflow passed five checks on n8n 2.50.9 without connecting to a real POS.

[**Open the Engineering Fieldbook**](./FIELDNOTES.md#pick-a-claim-to-check) for source, test limits, and two more exhibits: [Python ↔ JavaScript wire bytes](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol#see-the-bytes-in-60-seconds) and [a synthetic mobile-money analyst review](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System#run-a-synthetic-analyst-review).

## Bring me one job

- **Fleet or facilities:** Set up a managed Android device, queue display or kiosk and rehearse what it does after a restart or disconnect. [Try the stale-screen test](./STALE-SCREEN-TEST.md).
- **Product or repair:** Reproduce an Android failure on a real device before you ship, reset or quote a part. [Read a bench handoff](./BENCH-RECORD.md) or [try the field-readiness exercise](./FIELD-READINESS.md).
- **Operations:** Keep ownership visible across a WhatsApp handoff, or stop an n8n workflow from repeating a write after it loses a reply. [Try the dispatch exercise](./ANSWERED-CHAT-TEST.md) or [play The Lost Reply](https://danielkilonzi.github.io/silicon-oath/lab/the-lost-reply.html).

[**See the full service catalog**](./WORK-WITH-ME.md#start-with-the-job-your-team-owns). For a device-evidence pilot rather than independent services: [bring one decision and five authorised handsets to Silicon Oath](https://danielkilonzi.github.io/silicon-oath/#pilot).

[Engineering essays](https://mullahsblog254.blogspot.com/) · [The Silicon Oath Covenant](https://danielkilonzi.github.io/silicon-oath/#article-7) · [Hack The Box](https://app.hackthebox.com/public/users/2066822) · [ORCID](https://orcid.org/0009-0004-0277-674X)
