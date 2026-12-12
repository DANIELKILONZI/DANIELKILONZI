# The stale screen test

**Would you walk into a room because this tablet said “Available”?**

A room display is most convincing when it’s wrong with confidence. Before installing ten tablets, try one failure on the first: let it display **Available**, disconnect it, and make a booking from another device. Then walk up to the screen as if you were a visitor.

This is a repeatable acceptance test for an authorized pilot tablet and a dummy room calendar. It is not a customer case or a claim that the test has already been run. [Try the browser illustration first](https://mullahsblog254.blogspot.com/p/hire-daniel-engineering-services.html#tt-failure-test).

## Agree what the screen means

- **Available** and **Booked** describe the latest successful calendar check while it is still fresh.
- **Status unavailable** is what a visitor sees when the tablet can no longer substantiate either answer. If visitors need another way to check, name it on the screen.
- Agree how long a result may be treated as fresh before the test. For a short rehearsal, **60 seconds** is a sample setting, not a recommendation for every site. Record the agreed window, whether a known disconnect should invalidate the display immediately, and the maximum recovery time after a successful refresh.

## Five things to see before rollout

Use a test room, a dummy calendar, two devices, and a timer. Keep everything else on the network in service; disconnect only the test tablet. Use dummy bookings with no names or meeting details.

| Step | Set up the event | What a visitor should see |
| --- | --- | --- |
| 1. Establish a baseline | Sync the panel with a calendar that has no current booking. | **Available** after a successful check. |
| 2. Change reality while the panel is offline | Disconnect the tablet. On another device, create a dummy booking that starts now. Watch from the disconnect through the agreed freshness limit. | **Status unavailable** by the agreed limit. If policy calls for immediate invalidation on a known disconnect, it must switch sooner. The screen must not present a stale result as current. |
| 3. Restart while still offline | Restart only the test tablet without reconnecting. | **Status unavailable** on first render. A restart must not make a cached availability result look fresh again. |
| 4. Reconnect without a successful refresh | Restore the network while the dummy calendar remains unavailable to the panel, using an approved test setup. | **Status unavailable**. A connection indicator is not a calendar check. |
| 5. Confirm recovery | Restore access to the dummy calendar and verify that the tablet fetches the active booking. | **Booked** within the agreed recovery time, without showing the booker’s name or meeting details. |

If the room currently has more than one booking source, agree which source is authoritative before judging the pilot.

## Put the result in the handoff

```text
DEVICE AND APP VERSION:
AGREED FRESHNESS / RECOVERY LIMITS:
STEP THAT FAILED:
WHAT THE VISITOR SAW:
WHEN IT CHANGED:
WHAT STILL NEEDS CHECKING:
NEXT OWNER:
RELEASE DECISION: PROCEED / HOLD
```

**Hold** if the screen claims **Available** after the agreed freshness limit, at offline startup, or before a successful refresh that should clear the unknown state. If a required check could not be run, record it as untested and leave it open. A short pilot on one model does not clear an entire fleet.

[Scope one screen](https://mullahsblog254.blogspot.com/p/hire-daniel-engineering-services.html#brief-screen) · [See the full independent service catalog](./WORK-WITH-ME.md)
