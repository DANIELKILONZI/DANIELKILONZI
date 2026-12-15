# Engineering Fieldbook

**Five experiments. Start with what each one actually showed.**

<img src="./assets/fieldbook-results.svg" width="100%" alt="Results: original signature passes and edited record fails; offline rejoin moves two message bodies and repeat moves zero; three cross-language wire vectors match; one synthetic case is flagged for review; atomic creation reduces two mock tickets to one.">

## Pick a claim to check

- **01 · [Signed record](#01--evidence-must-survive-the-handoff).** Change one finding and see what the signature check can prove.
- **02 · [Offline rejoin](#02--losing-contact-shouldnt-lose-the-work).** Read what crosses the link after peers reconnect.
- **03 · [Binary codec](#03--you-should-be-able-to-read-the-wire).** Match Python and JavaScript at the byte level.
- **04 · [Mobile-money review](#04--a-flag-should-give-an-analyst-somewhere-to-start).** See what an analyst gets beyond the score.
- **05 · [Order handoff](#05--one-order-should-create-one-ticket).** Reproduce a duplicate ticket without connecting a till.

Every entry includes a way to repeat the check and a limit on what you can conclude. No production accounts or customer records required. [See the illustrated Bench Record](./BENCH-RECORD.md) for how I document the next decision when a check is inconclusive.

## 01 · Evidence must survive the handoff

**Silicon Oath · record integrity**

“It rang. The display stayed dark.” Those are observations. “The phone is beyond repair” is a different claim. The sample record makes room for the difference, including a cause that wasn’t established.

**Design choice:** Sign the exact inspection bytes, not a rendered ticket. That makes rewriting detectable, but it also makes formatting part of the contract. Even a trailing newline changes what gets verified.

**Try it:** Open the [browser exhibit](https://danielkilonzi.github.io/silicon-oath/#verify), or run `sh verification/check-openssl.sh` from the pinned checkout with Python 3 and OpenSSL. OpenSSL accepted the original and rejected both a rewritten finding and an extra newline.

**Where the proof stops:** The sample is synthetic. Integrity under the demo key does not establish device identity, the accuracy of the inspection, or commercial results. A field trial would have a second technician act from a real, authorized record before repeating the inspection.

[Pinned source](https://github.com/DANIELKILONZI/silicon-oath/blob/dca3997e3cfa0652ba4b2b241d1820057d24cbdc/verification/check-openssl.sh) · [Passing GitHub Actions run](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941)

## 02 · Losing contact shouldn’t lose the work

**Offline-First Internet Layer · storage and reconciliation**

Imagine two people each recording a decision when neither can reach the other. When the link comes back, each needs the other decision, not a fresh copy of everything they already share.

**Design choice:** Keep a file-backed store and compare inventories of message IDs before transferring missing message bodies. That avoids repeating already-shared bodies in this test. The IDs themselves still have to travel; this isn’t evidence of bounded metadata at scale.

**Try it:** Run `npm ci --ignore-scripts`, then `node examples/partition-and-rejoin.js`. Two peers write during a simulated split. One reopens its store from disk. Reconciliation moves exactly two missing bodies in total; the next round moves none.

**Where the proof stops:** The store and reconciliation code are real; the transport is simulated. This is not a physical radio, power-loss, or throughput test.

[Pinned source](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/blob/e9fc2296daffa37d815654efdb8bd31e4798a822/examples/partition-and-rejoin.js) · [Passing GitHub Actions run](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/actions/runs/48551881639)

## 03 · You should be able to read the wire

**Human-Readable Binary Protocol · wire format**

If you open the packet for `{"ok":true,"count":42}` in a hex viewer, the printable tags give you landmarks: `S` marks a string, `T` means true, and `I` introduces the integer. The familiar characters are clues; lengths and values still follow a binary format.

**Design choice:** Favor recognizable type tags and fixed examples over a claim that the whole byte stream is human-readable. A hex viewer helps you orient yourself, but the wire specification tells you what a field means.

**Try it:** Run `python3 examples/codec-interoperability.py` with Node.js and Python 3 installed. For three fixed values, JavaScript and Python produced identical wire bytes and decoded one another’s output.

**Where the proof stops:** Three vectors are a starting point, not parity across every language port, type, and protocol feature.

[Pinned source](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol/blob/c576bd7d1aa2f45655d80a0d94bd6e14c3d27c1f/examples/codec-interoperability.py) · [Passing GitHub Actions run](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol/actions/runs/48551425175)

## 04 · A flag should give an analyst somewhere to start

**Mobile Money Fraud DNA · explainable review**

A queue with just a risk score can tell an analyst which case to open first. It can’t tell them where to look. The prototype pairs the score with reasons, a case narrative when available, and the related-account graph.

**Design choice:** Show the signal beside its context and keep the investigation decision with a human. A connected account is something to examine, not a verdict.

**Try it:** In a Python 3.12 environment, install `requirements.txt` and run `python -m examples.review_demo`. The command compares a baseline account with a seeded case for review; the passing run includes the two-row review card. The app runs in-process without contacting a payment network.

**Where the proof stops:** The fixture verifies the review workflow. It cannot measure false-positive rates, establish fraud, or validate policy on real transactions.

[Pinned source](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System/blob/1030a9031d19b219a0a94df25e7a8eeef3892760/examples/review_demo.py) · [Passing GitHub Actions run](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System/actions/runs/48552458024)

## 05 · One order should create one ticket

**n8n Workflow Rehearsals · duplicate writes**

Two workers receive the same order. Both ask whether it exists. Both get “no” before either writes. In the mock kitchen, both tickets print. Retrying less often doesn’t close the gap between reading and writing.

**Design choice:** Make creation and the uniqueness check one operation using the external order reference. An identical retry gets the original ticket. A changed payload under the same reference needs review; an unavailable lookup is not evidence that a ticket doesn’t exist.

**Try it:** Download [the order-race script](./workflow-rehearsals/POS-ORDER-RACE.cjs), then run `node POS-ORDER-RACE.cjs`. The unsafe control gives two tickets; atomic create-or-return gives one. Or [import the n8n rehearsal](./workflow-rehearsals/03-one-order-two-kitchen-tickets.n8n.json), keep it inactive, run it manually and inspect **Run 5 POS Reliability Checks**. The five checks cover the unsafe control, the atomic write, a lost reply, a changed payload and an unavailable lookup.

**Where the proof stops:** This is an in-memory model and an inactive n8n rehearsal. It doesn’t show that a real till or kitchen printer enforces uniqueness. In a real installation, test that boundary separately.

[Read the test instructions](./workflow-rehearsals/README.md#try-each-one) · [Play the lost-reply exercise in a browser](https://danielkilonzi.github.io/silicon-oath/lab/the-lost-reply.html)

---

[Back to the GitHub profile](https://github.com/DANIELKILONZI) · [Work with Daniel](./WORK-WITH-ME.md)
