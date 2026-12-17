# Daniel Kilonzi Kimeu

**Android systems engineer in Kenya · Founder, Silicon Oath**

I work on the awkward cases: a phone that rings without an answer screen, peers that lose their connection, and an order that arrives twice. I build Android diagnostics and write software that has to handle those cases in the field.

[**Hire me**](./WORK-WITH-ME.md) · [**Engineering Fieldbook**](./FIELDNOTES.md#pick-a-claim-to-check) · [**LinkedIn**](https://www.linkedin.com/in/daniel-kimeu/)

## Three things to try

<a href="https://danielkilonzi.github.io/silicon-oath/#verify"><img src="./assets/bench-test-record.svg" width="100%" alt="01. Change one line in a signed inspection record. Open the Silicon Oath verifier."></a>

**Signed evidence.** Change a display finding in the synthetic record. The original verifies; the edit fails. The signature checks the record’s integrity, not the diagnosis. [CI evidence](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941)

<a href="https://github.com/DANIELKILONZI/Offline-First-Internet-Layer#reproduce-a-disconnect-and-rejoin"><img src="./assets/bench-test-rejoin.svg" width="100%" alt="02. Disconnect two peers. Run the offline rejoin scenario."></a>

**Offline recovery.** In the simulated rejoin, peers exchange two missing message bodies. Run sync again and nothing is resent. [CI evidence](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/actions/runs/48551881639)

<a href="./workflow-rehearsals/README.md#try-each-one"><img src="./assets/bench-test-duplicate.svg" width="100%" alt="03. Send the same order twice. Open the n8n rehearsal instructions."></a>

**Duplicate work.** Let two workers process one order. The mock POS creates two tickets with a check-then-write flow and one with atomic create-or-return. The rehearsal passed five checks on n8n 2.50.9; no real POS was connected.

[**See source, test limits and two more experiments**](./FIELDNOTES.md#pick-a-claim-to-check): Python and JavaScript wire bytes, and a synthetic mobile-money analyst review.

**Field essay:** [Four Seconds Between Fortresses](https://mullahsblog254.blogspot.com/2026/12/four-seconds-between-fortresses.html). A USB detector joined events from two devices, and a diagnostic invented a 98% score with no readings. Here’s what I changed.

**Hack The Box record:** [Hall of Fame](https://mullahsblog254.blogspot.com/2026/12/hall-of-fame-129-hack-box-completions.html). The full roll of 129 completions, including all six Fortresses. **Pro Hacker** is my Labs rank; **Master III** is my XP title.

## Bench Notes

Three case studies in what a passing check can miss. Start with **The Commit Point** if you only have time for one.

- [**The Commit Point**](https://mullahsblog254.blogspot.com/2026/12/the-commit-point-what-survives-sqlite.html): A SQLite restore can leave eight rows in place and still mix old and new data. The crash rehearsal checks which generation each record belongs to.
- [**Frame 512**](https://mullahsblog254.blogspot.com/2026/12/blog-post_16.html): Keep 512 readings from before the trigger. Then test whether the parser notices when 256 records never arrive.
- [**The Weight of Two Microseconds**](https://mullahsblog254.blogspot.com/2026/12/blog-post.html): A 300 µs sampling interval can make 1, 4, and 180 µs cutoffs look identical. The software checks passed; the physical cutoff still needs a bench measurement.

## Bring me one job

- **Facilities or fleet:** Make a queue screen, kiosk or managed Android device recover after a restart. [Try the stale-screen test](./STALE-SCREEN-TEST.md).
- **Product or repair:** Reproduce an Android failure before you ship, reset or quote a part. [Read a bench handoff](./BENCH-RECORD.md) or [try the field-readiness exercise](./FIELD-READINESS.md).
- **Operations:** Check who owns a WhatsApp request after shift change or what n8n does when a reply disappears. [Try the dispatch exercise](./ANSWERED-CHAT-TEST.md) or [play The Lost Reply](https://danielkilonzi.github.io/silicon-oath/lab/the-lost-reply.html).

[**Browse seven engineering services**](./WORK-WITH-ME.md) · [**See the separate Silicon Oath five-handset pilot**](https://danielkilonzi.github.io/silicon-oath/#pilot)

[Engineering essays](https://mullahsblog254.blogspot.com/) · [The Silicon Oath Covenant](https://danielkilonzi.github.io/silicon-oath/#article-7) · [Hack The Box](https://app.hackthebox.com/public/users/2066822) · [ORCID](https://orcid.org/0009-0004-0277-674X)
