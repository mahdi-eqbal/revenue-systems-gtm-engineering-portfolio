# Lead Recovery & Booking

[Portfolio case study](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/lead-recovery-booking/)

An independent, synthetic-data HighLevel prototype covering estimate intake, consent, AI-assisted qualification, booking, follow-up, CRM opportunity replay protection, and outcome verification.

| Check | Observed evidence |
| --- | --- |
| AI intake | [Agent preview](evidence/01-agent-preview.png) asked a relevant follow-up question. Human-review routing was examined in the controlled preview. |
| Consent | [Estimate request form](evidence/08-estimate-request-form.png) presents separate consent choices. Eight controlled HighLevel recovery and consent scenarios included consent withdrawal. |
| Booking | [Booking-test log](evidence/05-booking-stop-log.png) shows the workflow-removal action executed. |
| Email reply | A controlled inbound reply was recorded and tagged. QA advanced the wait and the workflow took the stop branch before a follow-up email action ran. |
| Event replay | A controlled HighLevel and PostgreSQL round trip created one opportunity. The same event was blocked on replay and a CRM search returned one opportunity. |
| Local regression | 88 tests passed against disposable PostgreSQL. The local outcome demo distinguishes estimate acceptance, CRM won status and payment evidence. |

The live checks above cover individual paths with synthetic contacts. Direct booking-to-opportunity API deployment and automated SMS delivery remain unverified. Workload estimates on the portfolio page are illustrative.
