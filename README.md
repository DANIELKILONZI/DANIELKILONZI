<p align="center">
  <img src="./assets/daniel-workbench.svg" width="100%" alt="Daniel Kilonzi Kimeu. Make the fault visible. Android diagnostics, device setup and real-device QA.">
</p>

# Daniel Kilonzi Kimeu

**Independent Android Systems Engineer · Founder, Silicon Oath · Kenya**

**Make the fault visible.**

I work on Android systems people have to trust at a front desk, in a field survey, or on a repair bench. I turn a failure into a check someone else can repeat, then leave a record of what changed and what still needs checking.

### Hire me for one job

- **Put a tablet to work.** Reception, queue and room displays, or a managed kiosk. [Try the stale screen test](./STALE-SCREEN-TEST.md).
- **Make a WhatsApp request survive a shift change.** Give the next operator a clear owner, a confirmed status, and a record of what the customer was told. [Try the dispatch handoff test](./ANSWERED-CHAT-TEST.md).
- **Stop one n8n step from running twice.** Rehearse a lost reply with dummy data and decide when to retry, recover, or hold. [Play The Lost Reply](https://danielkilonzi.github.io/silicon-oath/lab/the-lost-reply.html) · [Scope one workflow](./workflow-rehearsals/README.md#bring-one-workflow-you-wouldnt-run-twice).
- **Check the failure before you roll out or reset.** Test an Android workflow through a disconnect and restart, or diagnose a handset that rings with no answer controls. [Rehearse a field failure](./FIELD-READINESS.md) · [Read a sample bench handoff](./BENCH-RECORD.md).

**[See the starting jobs and full service catalog →](./WORK-WITH-ME.md#start-with-the-job-your-team-owns)**

**Review my engineering:** [Run the portfolio examples](./FIELDNOTES.md#pick-a-claim-to-check). Each case links to source, tests, and what the result doesn’t prove.

**Work with Silicon Oath:** [Verify a signed sample](https://danielkilonzi.github.io/silicon-oath/#verify) or [scope a five-handset pilot](https://danielkilonzi.github.io/silicon-oath/#pilot). This is separate from my independent services.

[Hire Daniel](https://mullahsblog254.blogspot.com/p/hire-daniel-engineering-services.html#dkk-job-desk) · [LinkedIn](https://www.linkedin.com/in/daniel-kimeu/) · [Founder profile](https://danielkilonzi.github.io/silicon-oath/#founder) · [Founder essay](https://medium.com/@dnlkilonzi/the-machine-is-the-missing-witness-50430eec36c2) · [Hack The Box](https://app.hackthebox.com/public/users/2066822) · [ORCID](https://orcid.org/0009-0004-0277-674X)

## What the seal stands for

**A steady hand. A faithful record.** I use the Silicon Oath seal where the record matters: a device changes hands, someone has to act on a finding, and the next person needs to know what was checked. The [Covenant’s seventh article](https://danielkilonzi.github.io/silicon-oath/#article-7) is the rule I want the work to live by: record what you observed and what you changed, and leave unknowns visible.

## Engineering review: start with the failure

| Area | What you can check | Evidence |
| --- | --- | --- |
| Application security | Rewrite one line in a signed inspection and the signature fails. OpenSSL also rejects a single extra newline. | [Browser exhibit](https://danielkilonzi.github.io/silicon-oath/#verify) · [Passing CI run](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941) |
| Offline infrastructure | After a simulated disconnect and restart, two peers exchange just the two missing message bodies. A repeat sync sends none. | [Run the scenario](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer#reproduce-a-disconnect-and-rejoin) · [Passing CI run](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/actions/runs/48551881639) |
| Automation reliability | Two simulated workers both see “no order.” A lookup before creating produces two mock tickets; an atomic create-or-return produces one. The exact workflow passed five checks in n8n 2.50.9. | [Import the POS case](./workflow-rehearsals/03-one-order-two-kitchen-tickets.n8n.json) · [See all three workflow rehearsals](./workflow-rehearsals/README.md) |
| Protocol engineering | Python and JavaScript produce identical wire bytes for three fixed values and decode each other’s output. | [See the bytes](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol#see-the-bytes-in-60-seconds) · [Passing CI run](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol/actions/runs/48551425175) |
| Fintech risk tooling | A synthetic flagged case shows an analyst what triggered the flag and which related accounts to review, without deciding the outcome. | [Run the review](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System#run-a-synthetic-analyst-review) · [Passing CI run](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System/actions/runs/48552458024) |

The [Engineering Fieldbook](./FIELDNOTES.md) explains the design choices, pins the source, and says where each result stops.

## The Second Bench: one finding, two stories

A returned phone rings. Its screen stays dark. If the next person sees “display passed” instead, they might put it back in stock. Which record would you act on?

1. **[Make the call in your browser](https://danielkilonzi.github.io/silicon-oath/#verify).** Change the display finding and see the signature fail. The sample is synthetic; the check is real.
2. **[Download the current verification kit](https://github.com/DANIELKILONZI/silicon-oath/releases/latest).** Run the same example with OpenSSL. The original verifies; either a rewritten finding or a single extra newline is rejected. [See the CI evidence](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941).
3. **[Bring one decision to a paid pilot](https://danielkilonzi.github.io/silicon-oath/#pilot).** On five authorized test handsets, compare your usual handoff with a signed record. Measure time to decision, repeat checks, and what the receiving team still can’t verify.

A valid signature can show the record stayed intact under the key used to verify it. It doesn’t establish that the technician made the right call.
