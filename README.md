<p align="center">
  <img src="./assets/silicon-oath-profile.svg" width="100%" alt="Daniel Kilonzi Kimeu, Founder and Systems Architect at Silicon Oath. Offline systems and verifiable evidence.">
</p>

# Daniel Kilonzi Kimeu

**Founder & Systems Architect, Silicon Oath · Kenya**

I build systems for two conditions I care about: the network can disappear, and the next person needs to verify what happened without taking my word for it.

[Silicon Oath](https://danielkilonzi.github.io/silicon-oath/) · [Founder essay](https://medium.com/@dnlkilonzi/the-machine-is-the-missing-witness-50430eec36c2) · [LinkedIn](https://www.linkedin.com/in/daniel-kimeu/) · [Hack The Box](https://app.hackthebox.com/public/users/2066822) · [ORCID](https://orcid.org/0009-0004-0277-674X)

> **[Engineering Fieldbook](./FIELDNOTES.md)** · Four systems, their reproducible tests, and where each claim stops.

## Start here: change one finding

A phone can ring while its display stays dark. A repair ticket that says “dead” loses the distinction. Silicon Oath turns an ordinary Android handset into an offline inspection station for supported devices. It signs what the technician observed and leaves what they couldn't establish visible to the next team.

**[Open the signed record](https://danielkilonzi.github.io/silicon-oath/#verify).** Change the display finding and watch verification fail. [Run the same synthetic example outside the app with OpenSSL](https://github.com/DANIELKILONZI/silicon-oath#verify-outside-silicon-oath) or [see the test run](https://github.com/DANIELKILONZI/silicon-oath/actions/runs/48549797941). The signature checks whether the record changed, not whether the observation was right.

The inspection workflow is deployed in **three Kenyan repair shops**. The next question is commercial: can two teams use one inspection without repeating the work? [Discuss a partner pilot](https://www.linkedin.com/company/silicon-oath/services/request-proposal).

## Three other things you can reproduce

**[Offline-First Internet Layer](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer#reproduce-a-disconnect-and-rejoin) · Reconnect without resending everything**  
Two peers write during a simulated split. One reloads its store from disk. On rejoin, they transfer only the two missing messages; a repeat sync transfers no message bodies. [Test run](https://github.com/DANIELKILONZI/Offline-First-Internet-Layer/actions/runs/48551881639)

**[Human-Readable Binary Protocol](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol#see-the-bytes-in-60-seconds) · Follow 28 bytes by eye**  
Read the type tags in one wire sample. Then run JavaScript and Python against three fixed vectors and check that both produce the same bytes and decode each other’s output. [Test run](https://github.com/DANIELKILONZI/Human-Readable-Binary-Protocol/actions/runs/48551425175)

**[Mobile Money Fraud DNA](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System#run-a-synthetic-analyst-review) · Explain a flag before anyone acts on it**  
Compare baseline and flagged synthetic accounts, then inspect the reasons and related-account graph a human analyst would review. The demo does not measure accuracy on real traffic. [Test run and review card](https://github.com/DANIELKILONZI/Mobile-Money-Fraud-DNA-System/actions/runs/48552458024)
