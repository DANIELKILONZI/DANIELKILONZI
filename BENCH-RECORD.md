# The Bench Record

**Daniel Kilonzi Kimeu · Independent Android Systems Engineering**

A handoff should let the next person decide what to do without turning a symptom into a diagnosis. I use this format to put the observation, the limit, and the next decision on one page.

## Example 01 · It rings. There’s nothing to tap.

*Illustrative example. No client, handset, or repair outcome is represented.*

![Bench Record 01: The phone rings but shows no answer controls. First check if the screen wakes between calls. If it does, compare locked and awake calls. If it stays dark, check the display path.](./assets/bench-record-incoming-call.svg)

You hear the ringtone from the handset on the bench. You pick it up. The screen is still dark: no caller card, no answer or decline controls. The person calling eventually hangs up. If the ticket only says “phone rings,” the next technician might assume you answered. If it says “screen dead,” they might order a part. Neither belongs in the record yet.

| | What the next person needs to know |
| --- | --- |
| **Decision** | Can the handset be handed back as able to receive calls, or does it need further diagnosis? |
| **Observed** | An incoming call made the handset ring. The screen stayed dark during the call. No incoming-call interface or answer control appeared, so the call could not be answered from the screen in this check. |
| **Not established** | Whether the display can wake outside the call, whether the incoming-call screen was generated, or whether the cause is in the display path or the call interface. Touch input and call audio were not tested. |
| **Changed** | Nothing. No reset, firmware change, or parts swap. |
| **Next check** | On the authorized handset, check whether the screen wakes normally outside a call. If it does, compare one incoming test call while locked with one while the screen is already awake. If it stays dark outside the call too, check the display path before blaming the dialer. |
| **Disposition** | **Hold: incoming call rings; answering from the screen is unverified.** Record the next result before clearing the handset or quoting a replacement screen. |

The same structure works for an Android release or a kiosk setup. For a field app, “interview still queued after reconnect” is the observation. “Upload failed” is a conclusion that needs another check. The record should give the developer enough to repeat what happened.

## Blank handoff

Copy this into a ticket or job note. Use an approved job reference. Keep PINs, account secrets, personal files and device identifiers out of any shared example.

```text
JOB REFERENCE:
DATE / TIME ZONE:

01 / DECISION AND AUTHORIZED SCOPE:
02 / TEST AND OBSERVATION (conditions, expected, observed):
03 / STILL UNKNOWN (blocked checks and unproven causes):
04 / CHANGED OR LEFT UNTOUCHED:
05 / NEXT CHECK AND OWNER:
06 / DISPOSITION (proceed, hold, or refer; what would change it):
```

Before closing the ticket, check that the receiving person can tell **what to do next** and **why** without asking you to repeat the whole inspection.

**A steady hand. A faithful record.** That is the [Covenant behind Silicon Oath](https://danielkilonzi.github.io/silicon-oath/#article-7). This sample is a plain-language handoff, not a digitally signed record. The separate [Silicon Oath verifier](https://danielkilonzi.github.io/silicon-oath/#verify) shows how a signature can verify whether a sample record changed, not whether an observation was correct.

[See the jobs you can hand me](./WORK-WITH-ME.md) · [Discuss one device or workflow](https://www.linkedin.com/in/daniel-kimeu/)
