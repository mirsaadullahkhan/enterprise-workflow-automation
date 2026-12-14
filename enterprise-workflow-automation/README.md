# Enterprise Workflow Automation

**Automated sponsorship document processing | Jira Service Management**

A sanitized portfolio case study by Mir Saadullah Khan, Mechatronics Engineering, Toronto Metropolitan University. The original project addressed repetitive sponsorship document preparation in an existing enterprise service-management workflow. November 2026 stakeholder meeting notes reported a reduction in PDF generation turnaround from days to seconds (not the overall financial approval or payment process).

This repository is a **recreated demonstration**, not an export of the original university deployment. All examples use fictional data and neutral field identifiers. The local demo does not contact Jira, CraftMyPDF, Google Drive or Slack. The code and tests illustrate the design principles; they are not original production code or evidence of original production test coverage.

## Project at a glance

- Investigated Jira REST API responses and internal custom-field schemas.
- Mapped sponsorship request information into a structured JSON document-generation payload.
- Developed an automated PDF-generation workflow and worked on Google Drive archival and Slack notification design.
- Explored opportunities to improve reimbursement visibility and a centralized student group portal.
- Preserved human oversight of financial decisions.

[Read the full technical case study (PDF)](docs/case-study.pdf) · [Architecture](docs/architecture.md) · [Field mapping](docs/field-mapping.md) · [Validation and roadmap](docs/validation.md)

## Architecture

```mermaid
flowchart TD
 A[Student group request] --> B[Jira Service Management]
 B --> C[Jira Automation: mapping and validation]
 C --> D[PDF generation API]
 D --> E[Generated document URL]
 E --> F[Apps Script: download PDF]
 F --> G[Google Drive archive]
 E --> H[Slack notification]
```

This describes the intended enterprise integration. Exact production trigger, response schema and downstream configuration should be checked against the original implementation. The local demo substitutes a local renderer, local archive and notification preview for live services.

## Try the local demo

Requires Node.js 18+; no third-party dependencies, credentials or network access.

```sh
node src/demo.mjs
node --test test/workflow.test.mjs
```

The demo reads `examples/sample-issue.json`, maps ten fictional Jira-style fields, validates required values, creates a generic PDF, saves it to `output/archive/`, and writes a JSON payload and notification preview to `output/`. Run the test command to check mapping, missing values, invalid amounts and local PDF formatting. A pre-generated example is included under `examples/` for reviewers who do not want to run the demo.

## Repository guide

| Path | Purpose |
|---|---|
| `docs/case-study.pdf` | Detailed eight-page project write-up |
| `docs/architecture.md` | Workflow design, interfaces, and integration boundaries |
| `docs/field-mapping.md` | Ten-field data contract |
| `docs/validation.md` | Original evidence, local tests, future improvements |
| `src/workflow.mjs` | Recreated mapping, validation, and PDF renderer |
| `src/demo.mjs` | Offline demonstration entry point |
| `test/workflow.test.mjs` | Recreated local automated tests |
| `examples/` | Synthetic Jira-style input and generated outputs |
| `integrations/` | Illustrative integration payload and Apps Script snippet |

## Responsible AI extension (not implemented)

The original workflow is rule-based automation. An AI-assisted extension could classify incoming requests, identify missing documentation and retrieve approved policies. MCP could expose approved tools and data with scoped permissions. Keep financial calculations deterministic and require authorized human review for financial approvals. See [validation and roadmap](docs/validation.md).

## Publication and confidentiality

No university credentials, production URLs, real Jira issue identifiers, sponsor records or original financial templates are included. The example PDF is an unofficial, fictional demonstration. This portfolio material should be shared only after reviewing institutional confidentiality and intellectual property requirements. Do not connect the example scripts to real data without approval and a security review.
