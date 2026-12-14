# Data contract

The original Jira issue responses exposed the following ten business fields. The `demo_*` identifiers are invented to avoid publishing internal configuration. In the real integration the corresponding Jira `customfield_*` identifiers would be discovered through authorized REST responses and configured in a mapping.

| Source field | Fictional source key | Normalized key |
|---|---|---|
| Sponsor Company | demo_company | company |
| Sponsor Contact Name | demo_contact | contactName |
| Sponsor Contact Email | demo_email | contactEmail |
| Sponsor Phone | demo_phone | phone |
| Sponsor Mailing Address | demo_address | address |
| Sponsorship Amount | demo_amount | amount |
| Activity Code | demo_activity | activityCode |
| Student Group Email | demo_group_email | groupEmail |
| Sponsor Level | demo_level | level |
| Student Group | demo_group | group |

The local demo normalizes text and single-selection objects (`value`), validates non-empty required fields, checks basic email formatting and accepts positive decimal amounts with at most two fractional digits. Amounts are represented as fixed two-decimal strings for output. The demo renderer uses generic text and does not recreate an official accounts-receivable form.

Production validation should use the actual financial rules, required-field list, currency and permitted values, with an approved template. Never assume this illustrative mapping is a verified production schema.
