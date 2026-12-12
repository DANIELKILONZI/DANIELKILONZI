# The Bench Record

**Daniel Kilonzi Kimeu · Independent Android Systems Engineering**

A handoff should let the next person decide what to do without turning a symptom into a diagnosis. I use this format to put the observation, the limit, and the next decision on one page.

## Example 01 · The phone rings. The screen stays dark.

*Illustrative example. No client, handset, or repair outcome is represented.*

| | What the next person needs to know |
| --- | --- |
| **Decision** | Should the handset go back into stock, go to a repair bench, or be held for more evidence? |
| **Observed** | The handset rang when called. The display stayed dark during that observation. |
| **Not established** | The cause of the dark display. Ringing does not rule out a display, connector, power, or initialization fault. No conclusion about those components was recorded. |
| **Changed** | Nothing in this example. No reset, firmware change, or parts swap. |
| **Next action** | Hold it for targeted display diagnosis. Do not mark the screen as passed or order a replacement on the ringing observation alone. |
| **Who owns it** | The receiving technician decides which non-destructive check is appropriate and records the result before changing the disposition. |

The same structure works for an Android release or a kiosk setup. For a field app, “interview still queued after reconnect” is the observation. “Upload failed” is a conclusion that needs another check. The record should give the developer enough to repeat what happened.

## Blank handoff

Copy this into a ticket or job note. Keep identifiers and sensitive data out of the public version.

```text
JOB / TEST REFERENCE:
DECISION THE NEXT PERSON HAS TO MAKE:
AUTHORIZED SCOPE:
EXPECTED BEHAVIOR:
OBSERVED BEHAVIOR:
TEST CONDITIONS / STEPS TO REPEAT:
NOT CHECKED OR NOT ESTABLISHED:
CHANGED OR LEFT UNTOUCHED:
NEXT ACTION AND OWNER:
```

**A steady hand. A faithful record.** That is the [Covenant behind Silicon Oath](https://danielkilonzi.github.io/silicon-oath/#article-7). This sample is a plain-language handoff, not a digitally signed record. The separate [Silicon Oath verifier](https://danielkilonzi.github.io/silicon-oath/#verify) shows how a signature can verify whether a sample record changed, not whether an observation was correct.

[See the jobs you can hand me](./WORK-WITH-ME.md) · [Discuss one device or workflow](https://www.linkedin.com/in/daniel-kimeu/)
