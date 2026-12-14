# Architecture and integration boundaries

## Business workflow

Before: request intake → staff retrieve information → manual PDF preparation → manual storage and communication. After: structured request → field mapping → rendering → archival and notification. Financial review and authorization remain separate.

## Component responsibilities

| Layer | Responsibility |
|---|---|
| Jira Service Management | System of record; request type, issue key, custom fields, attachments, status |
| Jira Automation | Event-driven orchestration, smart-value extraction, JSON payload creation |
| Document generation API | Authenticated request, template rendering, returned document URL |
| Apps Script / Drive | Fetch the approved PDF, store a file in an authorized folder |
| Slack | Communicate document availability to authorized recipients |

The original Jira responses were inspected in September 2026; the November design team minutes reported the generation turnaround improvement. Original production triggers, complete rules, credentials, response contract and exact downstream deployment details are not reproduced.

## Recommended integration sequence

1. Filter for the sponsorship request type.
2. Extract required data and validate field formats.
3. Create a template-specific payload, using only necessary information.
4. Send an authenticated POST using a secret stored outside source control.
5. Check the HTTP status and confirm the response contains an authorized PDF URL.
6. Archive the document and notify authorized personnel. Separate these branches if appropriate, and surface failures independently.
7. Record request identity and execution status to support traceability.

This is a reconstructed design sequence, not an exact export of the production rule. `src/demo.mjs` simulates generation, archive and notification locally. `integrations/archive-document.gs` is an illustrative, non-deployed example. The example API payload is vendor-neutral rather than a verified vendor-specific API contract.
