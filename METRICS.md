# Metrics

## North Star metric

**Qualified reports per month:** completed savings reports where the visitor’s current monthly spend is at least $500.

Daily active users is the wrong North Star. Most people will use a cost calculator a few times a year, when a bill jumps or a model launches. A report from a $20 coding-tool user is useful as a free product, but it does not create a Meterline customer. The North Star has to count reports that could become a sales conversation.

## Three input metrics that drive it

1. **Intake completion rate:** visitors who either submit the manual form or successfully review AI-filled fields. If people bounce on token counts, qualified reports never happen.
2. **Share-link creation rate:** completed reports that generate a public `/r/[id]` URL. Sharing is how a second engineer on the same team arrives.
3. **High-savings email capture rate:** reports with monthly savings over $1,000 that leave an email. That is the lead Meterline can actually call.

## What I'd instrument first

I would log four events, with no extra personal data beyond what the lead form already stores:

- `report_completed` with current spend, savings, and verdict (`meterline` / `standard` / `efficient`)
- `intake_failed` with the error code (`invalid_output`, `daily_cap`, `llm_failed`)
- `share_created`
- `lead_saved` with intent (`save_report`, `price_alert`, `meterline_call`)

The first dashboard would be a weekly funnel: visitors → reports → qualified reports → shares → high-savings emails → calls booked. I would also watch intake failure rate, because a broken AI path silently pushes people back to the harder form.

## What number would make me change direction

If fewer than **10% of qualified reports** create a share link or save an email for four weeks in a row, the results page is not trusted or not useful enough to pass around. I would stop adding levers and fix the report: clearer proof, a live spot-check of one real prompt, or a usage CSV import.

If qualified reports are healthy but **zero calls** are booked from high-savings emails in a month, the Meterline offer is the problem, not the calculator. Then the tool can stay as a free utility, but it is not yet a lead-generation asset.
