# Before you click Retry
*A one-page n8n rehearsal by Daniel Kilonzi*

A node timed out after sending a request. You know the reply didn’t arrive. You don’t yet know whether the action happened. Before running it again, try to make that ambiguity happen on purpose.

## Pick one action

Use a test account and dummy inputs. Choose an action that would cause trouble twice: a queue ticket, a customer reply, or a clip sent for review. Write the job reference down before the first run. Keep the same reference across retries.

| Rehearsal | Evidence to look for | Expected operator decision |
|---|---|---|
| The request never reaches the test destination | The destination reliably confirms no record for that job. | Retry only if the operation is safe to repeat or protected against duplicates. |
| The destination finishes but the response is lost | The destination already has a matching record or receipt. | Recover the result. Don’t send the action again. |
| The destination can’t tell you whether it finished | The lookup fails, disagrees, or can’t identify the job. | Hold. Write down what’s missing and who should check it. |

**Pass condition:** Re-submit the same dummy job after a lost reply. There should be one action at the destination, one result tied to the original reference, and no second write. In the ambiguous case, there should be no automatic replay. A “success” badge in n8n isn’t the evidence; check the destination or its receipt.

**Example: one clip, one review.** In a Shorts Foundry staging rehearsal, the worker finished the render but the completion reply was deliberately lost. The workflow recovered the existing render and produced one review entry. It uploaded nothing. [Read the rehearsal write-up](https://www.linkedin.com/posts/daniel-kimeu_i-rendered-a-short-then-i-simulated-losing-share-7537965357274324992-tMxc/).

## Write down the handoff

- **Action:** What can go wrong if it happens twice?
- **Reference:** What can the next operator search for?
- **Evidence:** What can we verify at the destination?
- **Decision:** Retry, recover, or hold?
- **Owner:** Who can clear a hold, and what would they need to see?

[Try the two public n8n rehearsals](./README.md) or [message Daniel on LinkedIn](https://www.linkedin.com/in/daniel-kimeu/) with the one step you’d hesitate to run twice. A dummy example is enough; don’t send credentials or customer records.
