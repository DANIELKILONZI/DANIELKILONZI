<p align="center">
  <img src="./assets/silicon-oath-covenant.svg" width="100%" alt="Daniel Kimeu, Silicon Oath. Covenant Article VII: Let the record speak the truth.">
</p>

# Daniel Kilonzi Kimeu

**Founder & Systems Architect, Silicon Oath · Kenya**

I build systems for two conditions I care about: the network can disappear, and the next person needs to verify what happened without taking my word for it.

| If you're here to… | Start with… |
| --- | --- |
| See what I built | [Change one finding in a signed inspection](https://danielkilonzi.github.io/silicon-oath/#verify). The public sample verifies in your browser. |
| Review how I engineer | [Read the Engineering Fieldbook](./FIELDNOTES.md). Four systems, with runnable tests, pinned source, and what each result does not prove. |
| Try Silicon Oath in your workflow | [Propose a paid pilot](https://danielkilonzi.github.io/silicon-oath/#pilot): one returns, repair, or claims decision, five authorized test phones, and a comparison against your current process. |

[Silicon Oath](https://danielkilonzi.github.io/silicon-oath/) · [LinkedIn](https://www.linkedin.com/in/daniel-kimeu/) · [Founder essay](https://medium.com/@dnlkilonzi/the-machine-is-the-missing-witness-50430eec36c2) · [Hack The Box](https://app.hackthebox.com/public/users/2066822) · [ORCID](https://orcid.org/0009-0004-0277-674X)

## The Second Bench: one finding, two stories

A returned phone rings. Its screen stays dark. If the next person sees “display passed” instead, they might put it back in stock. Which record would you act on?

1. **[Make the call in your browser](https://danielkilonzi.github.io/silicon-oath/#verify).** Change the display finding and see the signature fail. The sample is synthetic; the check is real.
2. **[Download the current verification kit](https://github.com/DANIELKILONZI/silicon-oath/releases/latest).** Run the same example with OpenSSL. The original verifies; either a rewritten finding or a single extra newline is rejected. [See the CI evidence](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941).
3. **[Bring one decision to a paid pilot](https://danielkilonzi.github.io/silicon-oath/#pilot).** On five authorized test handsets, compare your usual handoff with a signed record. Measure time to decision, repeat checks, and what the receiving team still can’t verify.

A valid signature can show the record stayed intact under the key used to verify it. It doesn’t establish that the technician made the right call.

## Three other things you can reproduce

**[Offline-First Internet Layer](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer#reproduce-a-disconnect-and-rejoin) · Reconnect without resending everything**  
Two peers write during a simulated split. One reloads its store from disk. On rejoin, they transfer only the two missing messages; a repeat sync transfers no message bodies. [Test run](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/actions/runs/48551881639)

**[Human-Readable Binary Protocol](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol#see-the-bytes-in-60-seconds) · Follow 28 bytes by eye**  
Read the type tags in one wire sample. Then run JavaScript and Python against three fixed vectors and check that both produce the same bytes and decode each other’s output. [Test run](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol/actions/runs/48551425175)

**[Mobile Money Fraud DNA](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System#run-a-synthetic-analyst-review) · Explain a flag before anyone acts on it**  
Compare baseline and flagged synthetic accounts, then inspect the reasons and related-account graph a human analyst would review. The demo does not measure accuracy on real traffic. [Test run and review card](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System/actions/runs/48552458024)
