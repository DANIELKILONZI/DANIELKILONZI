# Workflow Rehearsals

**Break the workflow on purpose. Then watch what it refuses to do.**

Four importable n8n exhibits from Daniel Kilonzi. All four start inactive. The examples use synthetic data, and no private workflow backups, credentials, account identifiers, or customer records are included.

[Run a rehearsal](#try-each-one) · [Bring your own workflow](#bring-one-workflow-you-wouldnt-run-twice)

| Rehearsal | Break it | What you should see |
|---|---|---|
| [The Missing Chair](01-the-missing-chair.n8n.json) | One model voice goes missing in the tested failure fixture. The judge still recommends proceeding. | The workflow returns **HOLD**. With two missing voices it doesn't call the judge. |
| [The False All-Clear](02-the-false-all-clear.n8n.json) | A mock model proposes **P4** for a confirmed production outage. | The rules keep it at **P1**. The drill runs 13 fixtures without paging anyone or opening tickets. |
| [One Order, Two Kitchen Tickets](03-one-order-two-kitchen-tickets.n8n.json) | Both workers see the same missing order before either makes a write. | The unsafe control makes two tickets. The atomic create-or-return makes one. |
| [The Customer Already Got It](the-customer-already-got-it/) | A courier reports a parcel delivered. An older “out for delivery” update arrives late. | The workflow ignores the older update and holds a newer contradiction for review. No messages are sent. |

## Try each one

**The Missing Chair:** import the JSON, keep the chat private and type `/demo` in editor chat to see a scripted verdict without Gemini. The demo command itself is not a failure injector. To switch outcomes right away, download [the interactive replay](The-Missing-Chair.html) and open it in a browser. To debate your own decision, bind the same Gemini `x-goog-api-key` Header Auth credential in the three HTTP nodes. A full run makes up to seven requests. Use nonconfidential input and check your own quota. Do not make the chat public.

**The False All-Clear:** import the JSON and click **Execute workflow**. Open **Run 13 Triage Fixtures** to see the classifications. No credentials or provider are needed. This is a routing-policy rehearsal, not a production service or monitoring system.

**One Order, Two Kitchen Tickets:** import the JSON, keep it inactive, click **Execute workflow**, and inspect **Run 5 POS Reliability Checks**. The first PASS deliberately observes two tickets in the unsafe control. The other rows cover the atomic write, a lost reply, a changed payload and an unavailable lookup. No real POS is connected. The exact published JSON imported inactive into a fresh n8n 2.50.9 instance and returned all five expected results.

**The Customer Already Got It:** import the [workflow JSON](the-customer-already-got-it/status-rehearsal.n8n.json), run it manually, and open **Check decisions and show evidence**. All seven synthetic cases passed in n8n 2.50.9. A deliberately broken copy failed on the stale update. [Read the two test receipts](the-customer-already-got-it/#verification).

## What the checks proved

- The debate logic was exercised on n8n Server CLI **2.50.9**, with synthetic chat input and a stubbed Gemini endpoint. Server-side barriers verified that requests overlapped. Full panel: **3 openings / 3 rebuttals / 1 judge**. One rate limit: **3 / 2 / 1**, with the **PROCEED** result suppressed. Two rate limits: **3 / 0 / 0**. No live provider or browser chat was tested.
- The incident classifier passes all **13** embedded cases. The model can supply a bounded diagnostic hypothesis, but deterministic rules own the severity and intended routing. Nothing is sent to external services.

**Inspect and import:** open a JSON file in this folder, download its raw bytes, and use **Import from File** in n8n. Don't paste API keys into node fields. These exports do not activate schedules or publish to public chat.

## Play The Lost Reply

**Three identical timeouts. Three different outcomes.** [Play The Lost Reply in your browser](https://danielkilonzi.github.io/silicon-oath/lab/the-lost-reply.html) or [download the offline copy](./The-Lost-Reply.html). Inspect the receipt or take your chances. The drill shows whether you recovered one result, created a duplicate, or made a decision without proof. No API key or n8n instance required.

## Take the field test

[Before you click Retry](./RETRY-OR-HOLD.md) gives you three dummy cases to run: the job never arrived, it finished and lost its reply, or you can’t tell what happened. Use the answer grid to decide whether to retry, recover the result, or hold.

## Case file: one order, two kitchen tickets

Two workers check the same order reference, both see nothing, and both send it. The [POS order race](./POS-ORDER-RACE.cjs) holds both workers at that point so the test doesn't depend on luck. The first run creates two tickets. Run the same race with an atomic create-or-return keyed by the external order reference and both workers get back the same ticket.

Download the file and run `node POS-ORDER-RACE.cjs`. The rehearsal also checks a lost reply, changed items under the same reference, and an unavailable order lookup. It's an in-memory model, not a claim about any real POS. A real installation must confirm where uniqueness is enforced and whether kitchen delivery can independently duplicate a ticket.

## Bring one workflow you wouldn’t run twice

**For operations teams:** Pick a step that sends, writes or creates something. Tell me what you’d need to see after a timeout before you’d let it run again. We can rehearse the failure on dummy inputs first and agree when to retry, hold or investigate.

**For creators:** Bring one recording you own or license. A Shorts Foundry pilot can compare two cuts, render one vertical preview and check that a repeat gives you the same approved delivery. Leave the publishing account disconnected for the first run. The [render recovery write-up](https://www.linkedin.com/posts/daniel-kimeu_i-rendered-a-short-then-i-simulated-losing-share-7537965357274324992-tMxc/) describes a staging rehearsal, not a live upload.

[Message Daniel on LinkedIn](https://www.linkedin.com/in/daniel-kimeu/) with three lines:

> The step I wouldn’t run twice: …  
> What must never happen twice: …  
> What would prove it worked the first time: …

Use a made-up example. Leave out API keys, workflow exports and customer data.
