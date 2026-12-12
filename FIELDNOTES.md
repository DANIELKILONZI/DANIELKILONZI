# Engineering Fieldbook

**Four systems. Four ways to check the claim.**

A device rings, but its display stays dark. Two peers keep writing while they can’t reach one another. A parser has to explain a byte it didn’t expect. A risk score lands on an analyst’s desk. In each case, the next person needs more than “it worked.” They need something they can check.

Each entry links to the exact public revision and the run that tested it. No production access or customer records are required.

## Pick a claim to check

| If you're assessing… | Start here | What you should see | Where it stops |
| --- | --- | --- | --- |
| Record integrity | [01 · Evidence survives the handoff](#01--evidence-must-survive-the-handoff) | The original sample verifies. Changing one line invalidates it. | Synthetic record and demonstration key, not inspection accuracy or device identity. |
| Offline recovery | [02 · Lost connection, retained work](#02--losing-contact-shouldnt-lose-the-work) | After rejoin, two missing message bodies travel in total. A repeat run sends none. | Simulated link failure, not a physical radio or throughput test. |
| Cross-language interoperability | [03 · Read the wire](#03--you-should-be-able-to-read-the-wire) | Python and JavaScript produce identical bytes on three fixed vectors and decode each other's output. | Three vectors, not coverage across all types and implementations. |
| Reviewable risk signals | [04 · Give the analyst a starting point](#04--a-flag-should-give-an-analyst-somewhere-to-start) | One synthetic case shows the reason for review and related accounts. | A workflow check, not a fraud finding or an accuracy estimate. |

[See the illustrated Bench Record](./BENCH-RECORD.md) for how I distinguish a finding from the next decision in a customer handoff.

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

---

[Back to the GitHub profile](https://github.com/DANIELKILONZI)
