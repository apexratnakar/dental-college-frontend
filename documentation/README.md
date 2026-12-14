# CMS Documentation

| Document | File | Audience | Pages |
|---|---|---|---|
| Capabilities Document (CMS-CAP-001) | [CMS_Capabilities_Document.docx](CMS_Capabilities_Document.docx) | Management, module owners, end users, support | ~66 |
| High-Level Design (CMS-HLD-001) | [CMS_High_Level_Design.docx](CMS_High_Level_Design.docx) | Architects, tech leads, DevOps, security | ~22 |
| Low-Level Design (CMS-LLD-001) | [CMS_Low_Level_Design.docx](CMS_Low_Level_Design.docx) | Developers, QA, DevOps, support engineers | ~84 |

## Folders

- `screenshots/`: 120 screenshots of the running application (1440×900), captured with Playwright from a demo installation. `manifest.json` maps each file to its screen and route.
- `diagrams/`: 11 architecture diagrams (system context, logical architecture, deployment, module map, authentication sequence, RBAC, frontend components, backend request lifecycle, workflow lifecycles, ER diagrams).

## Notes

- The route matrix, permission catalogue, API endpoint catalogue (396 operations) and data dictionary (109 tables) in the LLD are generated from the source code and the live OpenAPI contract as of 14-Dec-2026.
- If you edit a document, refresh its table of contents in Word: right-click the table of contents and choose **Update Field**, then **Update entire table**.
