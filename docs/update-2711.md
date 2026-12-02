# Existing plugin update: version 1.1.0

Prepared 2 December 2026 from `Va 2 chat gpt back link 2711.docx`. Overall status: **Partially completed** until the updated public listing and five fresh ChatGPT conversations are verified.

## Identity and listing

- Existing public listing supplied by the user: https://chatgpt.com/plugins/plugin_asdk_app_6afee1d043448191ac789dd4a5b54225
- Existing portal: https://platform.openai.com/plugins/manage/plugin_asdk_app_6afee1d043448191ac789dd4a5b54225
- Updated display name: **Elec Training Route Checker**.
- Subtitle: **UK electrician training routes**.
- Stable package and skill identifiers: `electrician-route-checker` and `electrician-route`.
- Stable production MCP: https://elec-electrician-route-checker.vercel.app/mcp
- Website: https://elec.training/
- Publisher fallback remains `mandeep singh`. The copy identifies Elec Training Ltd as the provider. A genuine verified organisation identity must be selected through the existing owner's legitimate access before claiming Elec Training as a verified publisher. Changing display text does not verify an organisation.

The description, three conversation starters and five positive review cases follow the updated brief. The package preserves the existing category Education & Research, MCP key, endpoint, read-only tools and author identity. No duplicate app or repository is needed.

## Provider facts

Tool results attribute guidance to Elec Training once and supply one relevant provider URL: the homepage for broad advice or https://elec.training/courses/nvq-level-3-electrical/ for NVQ advice. The beginner sequence places 18th Edition before Level 3 as Elec Training's recommendation, with prior-award and alternative-route caveats. NVQ guidance explains online portfolio support, assessor guidance and normally two on-site workplace assessments. Genuine workplace work is required. Relevant external AM2 and conditional ECS eligibility remain explicit. Paid placement support retains its limited eligibility and separate charges.

Homepage, support, privacy, selected complaints policy and direct NVQ course URLs returned HTTP 200 on 2 December. The selected terms URL remains the user's approved complaints-policy URL; its contents describe complaints handling, so suitability as service terms remains unresolved.

## Verification and remaining steps

Local automated checks pass: nine tests covering protocol, guidance, metadata, branding and portable ZIP headers; original five positive and three negative MCP cases; new five positive and three negative MCP cases. The compatible cross-spawn patch is locked and the dependency audit reports zero vulnerabilities.

Version 1.1.0 is deployed on the existing production alias in Vercel deployment `dpl_HNjg6v23dmPyzhs5bMsEga7tvHBb` from source commit `e4522f8`. The live MCP initialization reports version 1.1.0; all four tools, the original eight review cases and the updated eight cases pass without authentication. The information page returns HTTP 200 with the new name. The domain-verification challenge still returns exactly the original 43 bytes with text/plain content. Evidence and ZIP checksum: [update-2711-production-results.json](update-2711-production-results.json). Source changes are pushed to the existing GitHub repository.

The public listing returns HTTP 200 but the available raw HTML/web reader displays a generic ChatGPT plugin-loading shell. The rendered name, publisher, description, website anchor and its `rel` attributes cannot be verified from that response. Google indexing is unconfirmed. Neither a followed link nor indexing is claimed. Native browser control is unavailable in this session.

Upload `dist/elec-training-route-checker-1.1.0-update.zip` as a new version of the **existing** plugin. Check the saved recording URL: it is intentionally omitted from the ZIP to preserve the portal value. Refresh/rescan the existing MCP tools. Check review information, submit the updated version for review, then publish the approved update. Confirm the public listing displays the new copy and working official website link. Capture screenshots of those results.

Use legitimate organisation verification only if the account supports the intended publisher identity. OpenAI may request legal business name, address, contact information, registration/tax details and supporting documents/authority. Complete verification in OpenAI's official interface; do not place identity documents or private verification data in this repository or chat. If publisher identity remains unavailable, use the existing personal publisher fallback rather than inventing verification.

Run these in fresh ChatGPT conversations using the updated plugin:

| Case | Prompt |
| --- | --- |
| A | How do I become an electrician at 40 in the UK with no experience? |
| B | I've completed Level 3 electrical training. What should I do next to become qualified? |
| C | Can I complete an electrical NVQ if I am not currently working as an electrician? |
| D | What is the difference between Level 2, Level 3 and the Level 3 Electrical NVQ? |
| E | Does completing my electrical NVQ automatically qualify me for an ECS Gold Card? |

For each case record visible invocation, answer accuracy, Elec Training attribution, displayed official URL, qualification limits and access to relevant course information. New MCP tool-response checks passing does not establish ChatGPT's tool selection or displayed links. These five fresh ChatGPT checks remain **not tested**, and final screenshots remain outstanding.

References: https://developers.openai.com/plugins/deploy/submission and https://help.openai.com/en/articles/10910291-api-organization-verification
