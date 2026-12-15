# The customer already got it.
A courier submits “delivered,” then an older “out for delivery” event arrives. The rehearsal shows why the second update must not reach the customer.

## Run it in n8n
1. Import `status-rehearsal.n8n.json` with **Import from File**.
2. Run the workflow manually. Open **Check decisions and show evidence**.
3. Expand the JSON: start with **Delivered before stale out-for-delivery**. The first event produces `WOULD_NOTIFY`; the late event produces `IGNORE_STALE`. The recorded state stays delivered. Then show the contradictory newer event, which is held for review.

The workflow includes seven synthetic fixtures. The numbers and identifiers are illustrative. `WOULD_NOTIFY` is a decision label, not a delivered message. There are no external endpoints, credentials, schedules or messaging nodes. No platform account is needed.

## Verification
`n8n-execution-evidence.json` records an inactive import to disposable SQLite and a manual workflow run in n8n 2.50.9. All seven synthetic checks passed, with zero external sends. `negative-control.json` documents a separate deliberately broken run that the workflow rejected. The broken workflow is not included.

## What a paid pilot would add
Check whether the real courier provides trustworthy sequencing, authenticate its events, normalize statuses and reconcile ambiguous updates against the authoritative record. Persist per-order decisions and outbound deduplication keys across workers and restarts. On failure, send a case to a named human owner. Only connect approved WhatsApp templates and consent rules after staging acceptance. Returns, corrections and partial shipments need their own buyer-approved transition rules. This demo does none of that in production.
