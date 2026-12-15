# The customer already got it.
**A 90-second delivery-status rehearsal. Synthetic events; no messages sent.**

A courier says the parcel was delivered. Then an older “out for delivery” update arrives. Should another WhatsApp message go out?

| Event at the workflow | Simulated decision | Why |
|---|---|---|
| Delivered, sequence 3 | Would notify | This is a new milestone. |
| Out for delivery, sequence 2 | Stay quiet | The event is older than the saved delivery. |
| Separate scenario: out for delivery, sequence 4, after delivery | Hold for a person | A newer sequence contradicts the terminal state. |

**Show the evidence:** run the workflow and open the first case. The customer state stays delivered. Open the contradictory case next. The workflow does not silently accept a reversal.

**Paid pilot:** One integration, one status flow, one person who handles exceptions. Agree which system is authoritative and replay approved synthetic fixtures before any live message is enabled. Deliver the workflow, its acceptance tests, and a recovery runbook the client can use without the builder.

The rehearsal establishes the decision logic under controlled input, not the reliability of any courier, WhatsApp provider or client system.
