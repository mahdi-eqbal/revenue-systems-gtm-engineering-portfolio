# AI Lead-to-Opportunity System

*Previously published as AI Lead Recovery & Booking. Focus: AI lead recovery, qualification, booking and controlled CRM handoff.*

An independent HighLevel prototype for local service businesses. It records quote requests and channel consent, uses AI to ask an intake question, helps customers book, and rechecks queued follow-up after customer activity.

[Published portfolio case study](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/lead-recovery-booking/)

| Audience | Walkthrough | Guide |
| --- | --- | --- |
| Service businesses | [YouTube](https://youtu.be/sS4sKWWhOnU) | [Service-business guide (PDF)](guides/Lead-Recovery-Booking-Service-Business.pdf) |
| HighLevel agencies | [YouTube](https://youtu.be/IDbfLEw6QUw) | [Agency guide (PDF)](guides/Lead-Recovery-Booking-Agency.pdf) |
| Engineers and automation specialists | [Technical evidence on the portfolio](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/lead-recovery-booking/#evidence) | [Technical guide (PDF)](guides/Lead-Recovery-Booking-Technical.pdf) |

## Workflow

1. A HighLevel estimate request form captures contact details and separate email and SMS consent choices.
2. Conversation AI asks a question relevant to the request. The controlled preview shows an air-conditioning replacement example. The intake design allows handoff for review.
3. The calendar and booking form collect the appointment time, details, and contact preferences.
4. A booking can remove queued follow-up. An incoming email reply is recorded and informs a follow-up eligibility decision. Consent withdrawal was exercised in QA.
5. The local outcome demo distinguishes estimate acceptance, a CRM opportunity marked won, and payment evidence.

## Implementation and validation

| Check | Observed result | Evidence |
| --- | --- | --- |
| AI intake and form | The preview asked what air-conditioning system was already installed. Separate consent choices are visible on the request form. | [Agent preview](evidence/01-agent-preview.png), [request form](evidence/08-estimate-request-form.png) |
| Booking stop | HighLevel logged the removal from queued follow-up as executed. | [Booking stop log](evidence/05-booking-stop-log.png) |
| Email reply | The reply was recorded. After the QA wait was manually advanced, the follow-up workflow stopped. | [Reply and stop evidence](evidence/email-reply-test.png) |
| Replay | PostgreSQL reserved the event key, the HighLevel write and key read-back were confirmed, and the ledger was completed. Replaying the event was blocked. Final lookup returned one opportunity. | [Manually orchestrated replay evidence](evidence/ledger-round-trip.png) |
| Coverage | Eight controlled HighLevel recovery and consent scenarios included consent withdrawal. Eighty-eight local regression tests passed with PostgreSQL. | [Technical guide (PDF)](guides/Lead-Recovery-Booking-Technical.pdf) |

The local booking route checks appointment status, location, calendar, contact identity, and consent before an opportunity write. Tests used synthetic contacts and controlled paths. Automated SMS delivery, the direct live booking-to-opportunity integration, and production rollout remain unverified.

## Workload assumptions

At 90 eligible quote requests per month, the model yields 16½ staff hours and about $355 per month in gross staff-time value. At 500, it yields about 92 hours and $1,974. Both use 12 minutes of manual work versus 1 minute of average staff time per request, at $21.53/hour. Figures exclude software, setup, and operating costs. [U.S. BLS wage reference](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm)
