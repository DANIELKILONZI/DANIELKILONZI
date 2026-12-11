<p align="center">
  <img src="./assets/silicon-oath-covenant.svg" width="100%" alt="Daniel Kimeu, Silicon Oath. Covenant Article VII: Let the record speak the truth.">
</p>

# Daniel Kilonzi Kimeu

**Founder & Systems Architect, Silicon Oath · Kenya**

I build for two failure modes: the network drops, or the next team gets a record they can’t verify. My work spans **application security, offline infrastructure, and protocol engineering**.

| If you're here to… | Start with… |
| --- | --- |
| See what I built | [Change one finding in a signed inspection](https://danielkilonzi.github.io/silicon-oath/#verify). The public sample verifies in your browser. |
| Review how I engineer | [Read the Engineering Fieldbook](./FIELDNOTES.md). Four systems, with runnable tests, pinned source, and what each result does not prove. |
| Try Silicon Oath in your workflow | [Propose a paid pilot](https://danielkilonzi.github.io/silicon-oath/#pilot): one returns, repair, or claims decision, five authorized test phones, and a comparison against your current process. |

[Founder profile](https://danielkilonzi.github.io/silicon-oath/#founder) · [LinkedIn](https://www.linkedin.com/in/daniel-kimeu/) · [Founder essay](https://medium.com/@dnlkilonzi/the-machine-is-the-missing-witness-50430eec36c2) · [Hack The Box](https://app.hackthebox.com/public/users/2066822) · [ORCID](https://orcid.org/0009-0004-0277-674X)

## Engineering review: start with the failure

| Area | What you can check | Evidence |
| --- | --- | --- |
| Application security | Rewrite one line in a signed inspection and the signature fails. OpenSSL also rejects a single extra newline. | [Browser exhibit](https://danielkilonzi.github.io/silicon-oath/#verify) · [Passing CI run](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941) |
| Offline infrastructure | After a simulated disconnect and restart, two peers exchange just the two missing message bodies. A repeat sync sends none. | [Run the scenario](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer#reproduce-a-disconnect-and-rejoin) · [Passing CI run](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/actions/runs/48551881639) |
| Protocol engineering | Python and JavaScript produce identical wire bytes for three fixed values and decode each other’s output. | [See the bytes](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol#see-the-bytes-in-60-seconds) · [Passing CI run](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol/actions/runs/48551425175) |
| Fintech risk tooling | A synthetic flagged case shows an analyst what triggered the flag and which related accounts to review, without deciding the outcome. | [Run the review](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System#run-a-synthetic-analyst-review) · [Passing CI run](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System/actions/runs/48552458024) |

The [Engineering Fieldbook](./FIELDNOTES.md) explains the design choices, pins the source, and says where each result stops.

## The Second Bench: one finding, two stories

A returned phone rings. Its screen stays dark. If the next person sees “display passed” instead, they might put it back in stock. Which record would you act on?

1. **[Make the call in your browser](https://danielkilonzi.github.io/silicon-oath/#verify).** Change the display finding and see the signature fail. The sample is synthetic; the check is real.
2. **[Download the current verification kit](https://github.com/DANIELKILONZI/silicon-oath/releases/latest).** Run the same example with OpenSSL. The original verifies; either a rewritten finding or a single extra newline is rejected. [See the CI evidence](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941).
3. **[Bring one decision to a paid pilot](https://danielkilonzi.github.io/silicon-oath/#pilot).** On five authorized test handsets, compare your usual handoff with a signed record. Measure time to decision, repeat checks, and what the receiving team still can’t verify.

A valid signature can show the record stayed intact under the key used to verify it. It doesn’t establish that the technician made the right call.
