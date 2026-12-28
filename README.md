# Revenue Systems & GTM Engineering Portfolio

I build systems that help sales teams decide which leads to pursue, who owns the next step and when a customer request is ready for an order. This portfolio follows those decisions from the first product signal through order approval, invoicing and settlement.

**[P03 · Interactive Order to Cash case study](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/order-to-cash/)** — A £342 receipt matches one invoice exactly. The customer instructed a £100 / £242 split. Try both allocations and see why the total receivable can look right while both invoice balances are wrong.

**Watch P03 on YouTube** · [Finance teams (1:38)](https://youtu.be/-kk_AoO9QhE) · [Agency partners (2:14)](https://youtu.be/B0h8HozGubQ) · [Engineering (5:30)](https://youtu.be/ApX3j1j1mL0) · [YouTube Short (0:57)](https://youtube.com/shorts/0YFakCzewPk?feature=share)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Focus](https://img.shields.io/badge/focus-Revenue_Systems-1f2937)
![Discipline](https://img.shields.io/badge/discipline-GTM_Engineering-0f766e)
![CRM](https://img.shields.io/badge/CRM-HubSpot_%7C_Salesforce-2563eb)
![Automation](https://img.shields.io/badge/automation-n8n_%7C_Make-ea4b71)
![Data](https://img.shields.io/badge/data-PostgreSQL_%7C_Supabase-3ecf8e)

> Each case study shows a business decision, the data behind it and what happens when the evidence is missing or conflicting.

**[Explore the live portfolio](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/)** · **[Try the HandoffTrace synthetic preview](https://handofftrace.htlabs.workers.dev/)**

## P02 AI Opportunity to Order

[![From email to order draft](projects/opportunity-to-order/hero.jpg)](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/opportunity-to-order/)

A simulated HVAC distributor receives a purchase order one penny above the approved unit price. Try the price check, trace the correction to a £342 draft and estimate staff capacity with your own assumptions.

[Interactive case study](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/opportunity-to-order/) · [Product tour (2:11)](https://youtu.be/oC9EXls0Cv4) · [Engineering walkthrough (4:44)](https://youtu.be/-unrL-bLxr8) · [Test notes](projects/opportunity-to-order/)

**What the desk checks.** P02 brings a request for quotation, an approved price and a buyer’s purchase order into one review workflow. A price discrepancy pauses the line for correction. The operator can trace the revised draft back to its source, and submission requires separate authorisation. If a submission times out, the desk checks ERPNext for an existing order before trying again.

## AI Voice Gateway

> “I need fifty Filter 15 units.”

The two numbers have different jobs. **F15** identifies the product. **50** is the quantity. In the Fenmere mobile demo, the caller hears the proposed line, can correct the quantity without changing the model and explicitly sends the enquiry to an operator. If the product remains unclear, the caller can ask the desk for help.

**How the projects connect.** The gateway captures and confirms the caller’s intent. P02 handles commercial review. In a separate integration exercise, the gateway sent a synthetic text enquiry to an isolated copy of P02 and checked the resulting case. Replaying the same request returned the original receipt. The exercise stopped before quotation or order creation.

**What was demonstrated.** The mobile walkthrough covered spoken input, caller confirmation, operator review and a local receipt. The [interactive ERPNext case study](projects/opportunity-to-order/) illustrates the downstream pricing decision. Both use fictional data.

[Voice Gateway case study](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/voice-gateway/) · [All projects and tools](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/)

The operational source repositories for Voice Gateway and Opportunity to Order are private. Public examples use synthetic data.

## Portfolio at a Glance

| Project | Demonstration | Tools | Evidence |
|---|---|---|---|
| [Order to cash](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/order-to-cash/) | Engineering lab | ERPNext, n8n, Python, OpenAI API, PostgreSQL, Power BI, QuickBooks Sandbox, FastAPI, Windows OCR, Excel, REST API, OAuth 2.0, DAX, Power Query, Docker, Hypothesis, Git, GitHub | [Invoice-level balance checks in ERPNext](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/order-to-cash/#evidence) |
| [AI-assisted quoting](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/opportunity-to-order/) | Engineering lab | OpenAI, ERPNext, Python, PostgreSQL, Mailpit | [Source checks on five AI-extracted fields](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/opportunity-to-order/#evidence) |
| [Lead recovery and booking](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/lead-recovery-booking/) | Prototype | HighLevel, Conversation AI, Workflows, PostgreSQL | [AI intake and human-review preview](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/lead-recovery-booking/#evidence) |
| [HandoffTrace](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/revenue-leak-monitor/) | In development | Python, Django, JavaScript, CSV, GitHub Actions, HubSpot Sandbox, Cloudflare Workers | [Five example findings with an audit trail](https://github.com/mahdi-eqbal/revenue-systems-gtm-engineering-portfolio/blob/main/projects/revenue-leak-monitor/EVIDENCE.md) |
| [Product signals to HubSpot](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/product-led-handoff/) | Implementation | HubSpot, n8n, PostgreSQL, Supabase, REST APIs, JavaScript | [Event validation and persistent processing state](https://github.com/mahdi-eqbal/p1-product-led-revenue-system/tree/main/evidence) |
| [CRM duplicate repair](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/crm-data-quality/) | Controlled demo | Python, HubSpot, PostgreSQL, Make, Airtable | [Deterministic and fuzzy candidate matching](https://github.com/mahdi-eqbal/crm-data-quality-controlled-repair/blob/main/docs/31-a11-public-verification.md) |
| [Voice order intake](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/voice-gateway/) | Prototype | Python, PostgreSQL, Browser audio | [Confirm F15 as the model and 50 as the quantity.](https://github.com/mahdi-eqbal/revenue-systems-gtm-engineering-portfolio#ai-voice-gateway) |
| [Salesforce lead routing](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/salesforce-routing/) | Implementation | Salesforce, Salesforce Flow, n8n, PostgreSQL, REST APIs | [Inbound validation and intake idempotency](https://github.com/mahdi-eqbal/p2-lead-to-opportunity-revenue-system/blob/main/TEST-MATRIX.md) |
| [Zoho lead intake](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/zoho-crm-integration/) | Sandbox | Zoho CRM, Make, HighLevel, Google Sheets, Python, SQLite, Webhooks | [HighLevel and Google Sheets intake through Make](https://github.com/mahdi-eqbal/revenue-systems-gtm-engineering-portfolio/tree/main/projects/zoho-crm-integration) |
| [Chat to booked appointment](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/p02-ai-lead-appointment/) | Controlled test | HighLevel, Conversation AI, Live Chat, Workflows, CRM, Calendar API | [Qualification and exclusion rules](https://github.com/mahdi-eqbal/revenue-systems-gtm-engineering-portfolio/blob/main/projects/p02-ai-lead-appointment/README.md) |
| [Consent-based email nurture](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/kajabi-email-automation/) | Controlled test | Kajabi, Kajabi Forms, Email Sequences, Gmail (delivery test) | [Double opt-in and separate marketing consent](https://github.com/mahdi-eqbal/revenue-systems-gtm-engineering-portfolio/blob/main/projects/kajabi-email-automation/README.md) |
| [Account research with Clay](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/account-prioritization/) | Research workflow | Clay, Claygent | [Enrichment and GTM job-signal resolution](https://github.com/mahdi-eqbal/p3-ai-gtm-intelligence-system/blob/main/evidence/EVIDENCE-MANIFEST.md) |
| [Campaign outcome review](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/campaign-learning-engine/) | Prototype | n8n, JavaScript, n8n Data Tables | [Validated campaign outcome intake](https://github.com/mahdi-eqbal/revenue-systems-gtm-engineering-portfolio/blob/main/projects/campaign-learning-engine/evidence/n8n-execution.md) |
| [Hidden errors in n8n](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/workflow-error-detection/) | Independent test | n8n, REST API, JavaScript | [Three synthetic workflows](https://github.com/mahdi-eqbal/revenue-systems-gtm-engineering-portfolio/blob/main/case-studies/okum-n8n-caught-error-detection.md#maintainer-response-and-retest) |

[Filter projects by tool or business need](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/#systems) · [Browse videos by audience](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/#walkthroughs)

---

## P1 — Product-Led Revenue Qualification & Sales Handoff

[![View Repository](https://img.shields.io/badge/View-Repository-24292f?style=for-the-badge&logo=github)](https://github.com/mahdi-eqbal/p1-product-led-revenue-system)

A product-led B2B SaaS may collect signup and usage signals without a controlled way to convert them into sales action. P1 introduces an operational decision layer that authenticates and validates product events, resolves contact and company identity, calculates product intent, applies deterministic qualification rules, checks existing handoffs and active deals, routes eligible records, and creates an auditable HubSpot sales handoff.

### System Flow

```text
Product Signal
→ Validation & Persistence
→ Identity Resolution
→ Intent + ICP + Data Readiness
→ Qualification
→ Handoff & Active-Deal Guards
→ Routing
→ HubSpot Sales Handoff
```

### Key Controls

- authenticated webhook ingress;
- durable event persistence;
- event-level idempotency;
- email and product-user identity resolution;
- rolling product-intent state;
- deterministic qualification;
- duplicate-handoff protection;
- active-deal suppression;
- retry-safe completion and audit history.

![P1 complete workflow](https://raw.githubusercontent.com/mahdi-eqbal/p1-product-led-revenue-system/main/evidence/n8n/final-workflow-overview.png)

**Review:** [Architecture](https://github.com/mahdi-eqbal/p1-product-led-revenue-system/tree/main/architecture) · [Workflow](https://github.com/mahdi-eqbal/p1-product-led-revenue-system/tree/main/workflows) · [Evidence](https://github.com/mahdi-eqbal/p1-product-led-revenue-system/tree/main/evidence)

---

## P2 — Lead-to-Opportunity Revenue Operations

[![View Repository](https://img.shields.io/badge/View-Repository-24292f?style=for-the-badge&logo=github)](https://github.com/mahdi-eqbal/p2-lead-to-opportunity-revenue-system)

Inbound leads frequently arrive with incomplete data, duplicate submissions, inconsistent qualification, unclear ownership, and no reliable follow-up SLA. P2 controls the lead lifecycle before and during Salesforce handoff, preserving processing state separately from CRM availability.

### System Flow

```text
Inbound Lead
→ Validation & Idempotency
→ Data Readiness
→ Qualification
→ Routing & SLA
→ Salesforce Identity Resolution
→ Lead Reuse or Creation
→ Salesforce Flow Task
```

### Key Controls

- invalid-lead rejection;
- incomplete-data review routing;
- deterministic ICP and buying-intent qualification;
- event identity separated from lead identity;
- Salesforce Lead lookup before creation;
- SLA state persisted before CRM handoff;
- CRM-native follow-up task;
- explicit API retry and failure states.

![P2 complete workflow](https://raw.githubusercontent.com/mahdi-eqbal/p2-lead-to-opportunity-revenue-system/main/evidence/n8n/00-final-workflow-architecture.png)

**Review:** [Architecture](https://github.com/mahdi-eqbal/p2-lead-to-opportunity-revenue-system/tree/main/architecture) · [Test Matrix](https://github.com/mahdi-eqbal/p2-lead-to-opportunity-revenue-system/blob/main/TEST-MATRIX.md) · [Evidence](https://github.com/mahdi-eqbal/p2-lead-to-opportunity-revenue-system/tree/main/evidence/n8n)

---

## P3 — AI-Assisted GTM Intelligence & Account Prioritization

[![View Repository](https://img.shields.io/badge/View-Repository-24292f?style=for-the-badge&logo=github)](https://github.com/mahdi-eqbal/p3-ai-gtm-intelligence-system)

A target-account list does not explain which accounts fit, what recent GTM signals exist, why timing matters, or when AI research is too uncertain for action. P3 combines company enrichment, job-posting signals, Claygent research, structured output, deterministic scoring, and human-review governance.

### System Flow

```text
Target Accounts
→ Company Enrichment
→ GTM Signal Monitoring
→ Signal-to-Account Resolution
→ Evidence-Aware AI Research
→ Deterministic Scoring
→ Human Review Gate
→ Actionable Accounts or Review Queue
```

### Key Controls

- real and synthetic record separation;
- multi-row signal-to-account lookup;
- evidence and inference separation;
- structured AI output preservation;
- deterministic post-AI scoring;
- signal-recency logic;
- confidence and uncertainty handling;
- manual review before uncertain action.

![P3 actionable accounts](https://raw.githubusercontent.com/mahdi-eqbal/p3-ai-gtm-intelligence-system/main/evidence/clay/09-actionable-accounts-view.png)

**Review:** [Implementation Summary](https://github.com/mahdi-eqbal/p3-ai-gtm-intelligence-system/blob/main/docs/implementation-summary.md) · [Prioritization Model](https://github.com/mahdi-eqbal/p3-ai-gtm-intelligence-system/blob/main/docs/prioritization-model.md) · [Evidence Manifest](https://github.com/mahdi-eqbal/p3-ai-gtm-intelligence-system/blob/main/evidence/EVIDENCE-MANIFEST.md)

---

## HandoffTrace — Standalone Lead Handoff Assurance Product

**Public [interactive synthetic preview v0.5](https://handofftrace.htlabs.workers.dev/) published on 2026-11-03; commercial product remains under active development.** HandoffTrace is a standalone, evidence-first audit product built under the earlier code name Revenue Leak Monitor. It is **not** another CRM workflow or a hosted customer-connected SaaS.

The private Python engine compares source events with CRM evidence, evaluates event identity, ownership, Task and timing expectations under configurable rules, and returns reason codes and next checks. A private local Django application supports saved audits and operator review. The **public site** is a safe, static replay of engine-generated results on five fictional events; it does not accept user records or connect to a CRM.

- **[Try the HandoffTrace interactive preview](https://handofftrace.htlabs.workers.dev/)**
- [Public technical case study](projects/revenue-leak-monitor/README.md)
- [Verification evidence and limitations](projects/revenue-leak-monitor/EVIDENCE.md)
- [Architecture decisions](projects/revenue-leak-monitor/ARCHITECTURE.md)
- [Dated build log](projects/revenue-leak-monitor/BUILD_LOG.md)

Authorized HubSpot Sandbox form/Contact/Task diagnostics have been carried out on bounded synthetic examples, but event-specific source-to-sales follow-up, production integration, continuous monitoring, and customer self-service remain **unverified or unreleased**. A scoped, read-only pilot may be discussed only after feasibility, permission and security reviews. No customer deployment or recovered revenue is claimed.

---

## Capability Matrix — Core Systems and HandoffTrace

The Campaign Learning Engine is a smaller, review-first n8n prototype rather than a full CRM implementation, so it is not included in this comparison. HandoffTrace is a **private product prototype** with a public static demonstration; its evidence-review features should not be confused with production CRM execution.

| Capability | P1 | P2 | P3 | HandoffTrace |
|---|---|---|---|---|
| Main role | Product-led sales handoff | Lead-to-opportunity operations | AI-assisted GTM research | Independent handoff assurance |
| CRM focus | HubSpot | Salesforce | Account signals | Source-event and CRM evidence |
| Event or signal processing | Product events | Inbound leads | GTM signals | Source/CRM snapshot reconciliation |
| Identity controls | Contact and company | Lead and CRM record | Account and signal | Event IDs, repeats, shared-record exceptions |
| Deterministic decisions | Qualification and routing | Qualification and SLA | Scoring and review gates | Evidence findings and reason codes |
| State and auditability | PostgreSQL/Supabase | PostgreSQL/Supabase | Structured Clay tables | Private audit history and rules |
| Integration scope | Implemented HubSpot flows | Implemented Salesforce flows | Clay platform integrations | Selected HubSpot Sandbox reads; no live customer connection |
| SLA/sales follow-up | Creates handoff | Creates CRM Task | Prioritizes accounts | Reviews owner/Task/SLA evidence; does not execute follow-up |
| AI research | — | — | Claygent | Not a released feature |
| Review and limitations | Identity exceptions | Readiness and API failures | Confidence and uncertainty | Explicit evidence bounds and manual checks |
| Public verification | Repository and test evidence | Repository and test evidence | Repository and evidence manifest | Case study, limitations and synthetic public preview |

## Engineering Principles

- The CRM is the revenue lifecycle and execution layer—not the raw event store.
- Operational state must survive transient workflow execution and integration failure.
- Deterministic rules should control repeatable business decisions.
- AI-generated research should expose evidence, inference, confidence, and uncertainty.
- Duplicate events, missing data, partial failures, and retry behavior are architecture requirements.
- Evidence is part of implementation, not an afterthought added during packaging.

## Technology Coverage

| Area | Tools and methods |
|---|---|
| CRM & RevOps | HubSpot, Salesforce, HubSpot Workflows, Salesforce Flow |
| Automation | n8n, Make, event-driven and scheduled workflows |
| Data | PostgreSQL, Supabase, SQL, operational state, audit trails |
| Integration | REST APIs, webhooks, JSON, authentication, pagination, JavaScript |
| GTM Intelligence | Clay, Claygent, enrichment, GTM signals, ICP rules, deterministic scoring |
| Reliability | Idempotency, validation, retries, failure paths, testing, observability |
| Governance | Source-of-truth design, architecture decisions, human review, evidence capture |

## P02 — HighLevel AI Lead Qualification & Appointment Handoff

A restricted synthetic website-chat demonstration for a fictional Dublin residential interior-painting service. The HighLevel conversation agent triggers a qualification workflow, the CRM creates an `Estimates / Qualified` opportunity, and a confirmed appointment created via API for the existing contact moves **that same opportunity** to `Booked`.

**Verified test cases:** positive AI qualification and CRM write, a repeat enquiry without a second opportunity, commercial exterior painting in Cork excluded from qualification, and an API-created confirmed appointment advancing the original opportunity.

**Important boundary:** the public booking form's ability to resolve an anonymous chat visitor to that same CRM contact has **not** been tested. This is not a production deployment or a customer service.

[Detailed case study and evidence](projects/p02-ai-lead-appointment/README.md) · [Synthetic chat test page](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/demos/dublin-painting-ai-chat/)

---

## Kajabi — Consent-Based Lead Capture & Email Nurturing

[**View visual case study and guided walkthrough**](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/projects/kajabi-email-automation/) · [**Watch the narrated visual overview**](https://youtu.be/pZIc1UYPD8c) · [**Implementation details**](projects/kajabi-email-automation/README.md)

An independent hands-on Kajabi build for a fictional online-learning business. Two public pages, a native form, Double Opt-in and optional marketing-consent capture lead into a published conditional workflow. When consent is present, the workflow tags the contact and enrolls them in a configured Day 0 / Day 2 / Day 4 email series. Controlled tests observed form confirmation, positive consent enrollment, absence of enrollment for a no-consent test and browser access to the Starter Kit. Day 0 and Day 2 emails were independently verified in the test Gmail inbox on 21 and 23 November 2026 respectively; Day 4 delivery was not verified in this record. [See the QA evidence](projects/kajabi-email-automation/QA-VERIFICATION.md). The YouTube video is a narrated illustrated overview (not a recording of the Kajabi interface). The public interactive walkthrough is an explanatory simulation and does not submit leads or send email.

---

## Project Positioning

These projects and the in-development product are documented engineering implementations using synthetic or public-safe evidence. Some were built with AI-assisted implementation, guided by explicit engineering requirements and local validation.

They do not represent client deployments, employer projects, paid engagements, production SaaS implementations, or claimed commercial revenue results. The MIT license for this portfolio does not cover the private source repositories for HandoffTrace, P02 AI Opportunity to Order or AI Voice Gateway.

The portfolio is intended to demonstrate practical Revenue Systems and GTM Engineering capability through implemented, tested, documented, and evidence-backed systems.

## Contact

- **GitHub:** [github.com/mahdi-eqbal](https://github.com/mahdi-eqbal)
- **LinkedIn:** [linkedin.com/in/mahdi-eqbal-b50329296](https://www.linkedin.com/in/mahdi-eqbal)
- **Email:** [m.mahdi.eqbal@gmail.com](mailto:m.mahdi.eqbal@gmail.com)

---

Built and maintained by [Mahdi Eqbal](https://github.com/mahdi-eqbal).

