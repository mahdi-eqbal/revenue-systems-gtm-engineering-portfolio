# Opportunity to Order · ERPNext and OpenAI

[Open the case study](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/opportunity-to-order/) · [Try the calculator](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/opportunity-to-order/#value)

This folder contains a static public demonstration. The interactive price check uses two fixed purchase orders and cannot write to the business systems. All customer records in the demo are synthetic.

## Video library

- [From email to ERP draft (2:11)](https://youtu.be/oC9EXls0Cv4)
- [The one-penny test (0:29)](https://youtu.be/9CVapj84hGs)
- [Could sales recover 200 hours? (0:53)](https://youtu.be/Sr-P9VY5-_I)
- [Stop retyping order details (1:25)](https://youtu.be/dRYcsKpRG_o)
- [Inside 17 test scenarios (4:44)](https://youtu.be/-unrL-bLxr8)

## What the tests establish

| Check | Observation | Boundary |
| --- | --- | --- |
| Source validation | An ambiguous reference label caused a hold. Five fields passed on a new message with a clearer label. | This is one controlled extraction case. |
| Price control | £142.51 against £142.50 stopped the order. The corrected draft totaled £342 including VAT. | The order remained unsubmitted. |
| Reminder | One reminder after about 63 seconds in a one-minute rehearsal. Acceptance stopped further reminders. | Internal mail only. |
| Replay | 17 scenarios, 72 events and 10 exceptions. The repeated dashboard fingerprint matched. | Offline synthetic inputs. |
| Restore | A second host retained matching counts for 17 tables across a service restart. | Counts alone do not prove row-level equality or production recovery. |

The separate intent classifier scored 20/24 on a small local sample. The calculator estimates labor capacity before costs. A pilot would measure time per request, corrections and incorrect releases against an agreed baseline.

## Maintenance

Keep this directory URL stable because the five videos link here by QR code. Update the YouTube IDs and thumbnails in `index.html` when replacing a video. Also update the featured tour in `../../content/catalog.js` and the portfolio README. The implementation and operational data stay private.
