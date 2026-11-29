# Testing Caught Error Detection in n8n: Okum Case Study

**Date:** 29 November 2026  
**Test type:** Synthetic, read-only integration review  
**Environment:** Local n8n 2.34.6 connected to Okum through a temporary tunnel

A friend asked me to help test his startup’s n8n monitoring product. The test explored a subtle reliability case: a workflow can complete successfully while a node returns an error-shaped item and downstream processing continues.

## Test design

I prepared three isolated n8n workflows. They used synthetic conditions, no customer data, and no customer workflows. The Okum connection used a read-only n8n API key.

| Test | Synthetic condition | Observed Okum result |
|---|---|---|
| T1 — Hard Node Failure | A Code node throws a deliberate synthetic exception. | Flagged for review. |
| T3 — HubSpot Auth Failure | A GET request uses an intentionally invalid dummy token and returns HTTP 401. | Flagged for reconnection. |
| T2 — Caught Node Error | A Code node throws a controlled error with `onError: continueRegularOutput`; the downstream node emits a confirmation marker. | In the initial scan, shown as successful with no silent finding. |

## Why T2 mattered

A read-only query to n8n’s executions API showed that T2’s workflow and node statuses were `success`. The node’s `runData.error` field was absent, but its regular output contained a `json.error` item with the synthetic error marker. The downstream node also ran and returned `OKUM_T2_DOWNSTREAM_REACHED`.

The initial Okum result surfaced T1 and T3, while T2 appeared successful. This exposed an important distinction for monitoring: workflow status, per-node error metadata, error-shaped regular output, and downstream execution are separate signals.

## Maintainer response and retest

I shared the API evidence with the Okum maintainer. The maintainer acknowledged the parsing gap and said the fix was live. In the written response, the maintainer said Okum now reads caught errors from nodes configured with “On Error: Continue,” including regular and error outputs, and handles HTTP 4xx/5xx responses from nodes configured with “Never Error.”

I reran T2. n8n recorded execution #5 as successful in 2.584 seconds, with all three nodes complete and the downstream confirmation step reached. In the subsequent Okum Run History view, the new T2 run appeared. The page showed four runs, two failures, and zero silent findings; T1 and T3 were the two intentional negative tests.

The visible T2 row remained marked successful. The retest therefore confirms that the new execution appeared in Okum’s history, while the available UI evidence does not independently show whether the caught error was surfaced as a distinct classification. This note does not claim that the UI displayed T2 as a failure.

## What this test demonstrates

- A green workflow status does not, by itself, describe every node output.
- A monitoring system may need to inspect caught errors carried in regular output items as well as execution-level and per-node error fields.
- A downstream step can run after a caught error, so downstream completion should be recorded separately from error detection.
- A useful regression test should preserve the exact n8n output shape, workflow settings, downstream marker, and expected Okum classification.

## Scope and privacy

All three workflows were isolated synthetic tests. T3 used a dummy invalid token. No customer data, production workflow, or real HubSpot credential was used. The API key, temporary tunnel address, and account details are omitted from this public write-up.

The screenshots accompanying the LinkedIn post show the relevant n8n and Okum states. They are supporting evidence; the API response was used to verify the T2 node output and downstream marker.

---

Prepared by Mahdi Eqbal as an independent product test. The findings describe this specific test run and do not represent a customer deployment or a broad reliability assessment of Okum.
