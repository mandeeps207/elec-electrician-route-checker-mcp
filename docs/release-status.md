# Electrician Route Checker build review

**Historical release record.** The 2 December 2026 version 1.1.0 update and its remaining verification steps are tracked in [update-2711.md](update-2711.md). The user has now supplied the existing public listing URL recorded there. Earlier pending states below describe evidence available at those earlier dates.

Prepared for Elec Training Ltd on 17 November 2026 and updated during submission preparation. **Approval reported by the user on 25 November 2026; publication pending confirmation.** The approved portal version and its publication state have not yet been independently observed. The user has explicitly requested help publishing.

The four-tool MCP service is live on Vercel and passes local and public unauthenticated MCP protocol and guidance checks. The working GitHub repository is private. The final submission ZIP is deliberately withheld until approved terms and recording URLs are supplied and verified and the remaining release checks are complete.

## Requested status

| Item | Result |
| --- | --- |
| MCP production URL | https://elec-electrician-route-checker.vercel.app/mcp |
| GitHub repository | https://github.com/mandeeps207/elec-electrician-route-checker-mcp — private |
| Hosting platform | Vercel — mkwebtecindias-projects / elec-electrician-route-checker — production READY |
| Tool 1 get_electrician_route | PASS locally and on production through an unauthenticated MCP SDK client |
| Tool 2 explain_electrical_stage | PASS locally and on production; all seven topics additionally checked locally |
| Tool 3 check_nvq_progression | PASS locally and on production through an unauthenticated MCP SDK client |
| Tool 4 compare_electrician_routes | PASS locally and on production through an unauthenticated MCP SDK client |
| Website URL | https://elec.training/ |
| Support URL | https://elec.training/contact-us/ — proposed existing contact page |
| Privacy URL | https://elec.training/privacy-policy/ — selected and approved for use by the user on 19 November 2026; already set in package metadata |
| Terms URL | https://elec.training/customer-complaints-policy/ — user-selected and configured in draft metadata; accessible complaints procedure, suitability as service terms unresolved |
| Five positive tests | 5/5 PASS locally and on production at the mapped MCP tool-response layer; all five ChatGPT answer-content cases PASS; plugin activity observed for four; Level 3/no-site-experience activity evidence missing |
| Three negative tests | 3/3 PASS locally and on production at the mapped MCP tool-response layer; all three ChatGPT answers PASS with plugin activity observed; raw tool names and arguments not exposed in screenshots |
| Demo URL | Missing; portal explicitly requires a video walkthrough URL; recording checklist prepared using the eight tested ChatGPT cases |
| OpenAI automated scan | NOT RUN |
| Release state | User reports OpenAI approval on 25 November 2026; publication requested and not yet confirmed |

## Build contents

Runtime code, dependency lockfile, Vercel configuration, development instructions, exact tool schemas, MCP acceptance tests, eight exact review cases, official-logo source and padded icon assets, draft portable metadata, packaged skill instructions, release notes, privacy implementation note, support-page text and demo script are prepared.

The proposed listing subtitle is **Plan your UK electrician route** because the requested longer subtitle exceeds the current 30-character submission limit. The full requested wording is retained as the package description. The supported submission category is **Education & Research**; the initial Education value was rejected by the portal and corrected.

`plugin/plugin.json` is review metadata, not a submission-ready package. It includes the user-selected complaints-policy URL in the terms field and omits the unavailable demo URL. `plugin/mcp.json` contains the working stable production endpoint. The final submission ZIP will be generated after the remaining materials exist and release checks are complete. It will have `plugin.json`, `mcp.json`, `skills/` and `assets/` at its root, with no hooks, app references, credentials or placeholder URLs.

## Verification completed

Real MCP SDK initialization, discovery and tool calls pass. Tests cover all four tools, seven stage topics, the five positive cases, the three negative cases, main route branches, prior NVQ/AM2 awards, unknown or contradictory inputs, invalid arguments, refusal of extra personal fields, untrusted origins, allowed preflight, malformed JSON, oversized bodies and unsupported HTTP methods. Output schemas are enforced by the server. The service has no application storage or outbound tool execution.

The portable manifest and an in-memory local MCP configuration pass the official Agent Plugins JSON schemas. Listing-length, starter-prompt and review-count checks pass. Genuine logo PNG dimensions pass the square-icon checks. The package command fails closed when a required production value is missing. The locked dependency audit reports zero vulnerabilities.

Production deployment `dpl_BrnidUuXTVTh56oUVW3BdNVMpQae` is READY, targeting production. Its source runtime was deployed from commit `970348a`. The stable alias serves the information page with HTTP 200 and accepts unauthenticated MCP initialization, discovery and calls. A browser-style GET to `/mcp` correctly returns HTTP 405 because the stateless transport requires POST. The remote review run passed all eight cases through the public HTTPS alias without cookies, credentials or a protection bypass. The independent web-reader could not open this new URL, so validation from a second network/client remains pending.

The post-deployment Vercel error-log query returned no logs. This is not proof of comprehensive monitoring; confirm infrastructure logging and retention before submission.

These results verify the service, public client access from the development network and curated mappings, not ChatGPT’s actual tool selection, displayed answer quality, OpenAI’s scan, hosting retention or business identity. `docs/test-results.json` contains local response evidence and `docs/production-test-results.json` contains the public endpoint results.

Manual ChatGPT testing has since started using screenshots provided by the user. The first beginner response passes the expected content checks and expanded activity visibly shows plugin invocation. The raw tool name and arguments are not exposed in that screenshot. See `docs/chatgpt-test-results.md` for the evidence and remaining cases. The private test listing currently shows an individual developer name, Other category and no website/description; correct the listing and verified publisher identity before submission.

Following tool refresh and successful AM2 and placement-guarantee turns, the user confirmed that the availability popup is no longer appearing. It is not currently reproducing; its root cause was not established. No server fix is claimed.

Manual evaluation now covers all eight review prompts: five positive and three negative answers pass the visible content checks. Seven screenshots show plugin activity; the original Level 3/no-site-experience turn still lacks expanded activity evidence. Screenshots do not expose raw tool names or arguments, and the image attachments have not been saved locally. The demo recording, complete packaged-plugin evaluation and remaining submission gates are still outstanding.

## Access and evidence outstanding

The project owners are confirmed: GitHub `mandeeps207` and Vercel `mkwebtecindias-projects`. The connected Vercel API initially returned HTTP 403 for project creation. The CLI fallback succeeded after user device sign-in. The CLI identity, exact team and project were verified before deployment. Project ID: `prj_LqzZ1wZc1vZ0viV1TmFQm8orbHp1`. No credentials are committed or included in the review archive. The project is deployed manually; no automatic Git release integration has been enabled.

The available computer-use inventory returned no browsers or apps, and the in-app browser was unavailable. Genuine endpoint/ChatGPT screenshots and a recording could not be captured in this session. No screenshots or recordings have been fabricated. Required evidence still includes the production endpoint, ChatGPT tools, beginner result, Level 3/no-work result, metadata and final package structure.

The usual `/terms-and-conditions/`, `/terms-conditions/`, `/terms/` and `/terms-of-service/` pages returned HTTP 404 when checked. The contact and privacy pages exist, but the privacy page focuses on website/course use; confirm or extend the existing policy for the actual host’s operational data handling. No new legal policy has been published.

On 19 November 2026 the user instructed use of https://elec.training/privacy-policy/ as the privacy-policy URL. That URL is already configured in the portable metadata and package builder. This records the user's URL selection; no legal text was changed and it does not independently establish policy coverage. The latest user screenshot confirms the installed connection uses the stable production `/mcp` URL, authentication supported/used None, version 1.0.0 and review status DEVELOPMENT. Its developer is still shown as mandeep singh. Refresh tools and app-description editing controls are available in the shown settings page; no refresh outcome is yet observed.

The user subsequently selected https://elec.training/customer-complaints-policy/ for the terms-of-service field and requested publisher correction. The requested URL is saved in the draft manifest and package builder. The page is accessible, but contains complaints-handling procedures rather than general service-use terms, so substantive suitability remains unresolved. Package author and developerName are Elec Training Ltd, with Education, official website, support and privacy values prepared. The installed connection's displayed publisher has not been changed: there is no connected browser/editing capability, and OpenAI's displayed directory publisher depends on the selected verified identity. See `docs/publisher-details.md` for concrete values and the organisation identity step. A metadata draft ZIP is available for review/import and is not a final submission package.

## Completion sequence

1. Completed: confirm project ownership and restore hosting access.
2. Completed: deploy the service to the stable public production endpoint and verify unauthenticated MCP access. Retain this origin; complete domain verification during authorised portal setup.
3. Production review cases pass. Still verify from an independent network/client and confirm host retention settings without retaining input bodies.
4. Confirm the approved existing terms URL, policy coverage and support route. Review `docs/privacy-review.md`; approve changes to existing legal pages if needed.
5. Connect the production service in ChatGPT using an authenticated developer session. Run all eight prompts and the demo script, capture the requested screenshots, and host the genuine recording at an approved accessible URL.
6. Run the packaging command with the verified `MCP_ENDPOINT`, `TERMS_URL` and `DEMO_URL`. Inspect its ZIP structure and listing metadata.
7. Confirm the approved individual publishing identity's eligibility, submission permissions, eligible/global data residency, domain verification and available category. The client accepts mandeep singh as the displayed publisher; a company-name identity change is not required. After build/test approval, run the portal connection and automated scan; resolve findings before any public-review submission.
8. Return the complete production package and evidence to the publisher. Submit for public review only after explicit approval, as required by the brief.

## Accepted displayed publisher

The user confirmed with the client that the displayed publisher may remain mandeep singh. The draft developerName is aligned with that name. Elec Training Ltd remains the package author and training provider. The official website and homepage are https://elec.training/. This supersedes earlier requests to change the displayed publisher to the company name. The final public listing's website link must still be checked after release; the latest supplied listing screenshot showed Website unavailable. No public directory listing or link has been verified, and acceptance of the publisher name does not authorise public submission.

## Portal upload validation

The user reached the OpenAI Platform plugin upload screen and attempted the metadata draft ZIP. The portal rejected it as Invalid plugin ZIP with an unsafe assets\\icon.png member path. Investigation found that Windows Compress-Archive had written forward slashes in the central ZIP directory but backslashes in local file headers. Earlier integrity checks examined the central names and missed this inconsistency. No accepted portal draft or successful scan is established by this failed upload.

Both draft and final archive creation now use a portable ZIP writer. A regression check compares every local and central header name, requires safe forward-slash paths and verifies file contents round-trip. Use npm run package:draft to regenerate the corrected draft. The demo remains pending and the selected complaints-policy URL's suitability as terms remains unresolved. Portal validation must be retried with the corrected archive before claiming upload success.

The subsequent user screenshot confirms the corrected ZIP was accepted: the portal shows an Electrician Route Checker draft with its imported subtitle and an MCP connection drawer. Domain status is not verified, no tool findings are available yet, and authentication is No Auth. This supersedes the prior failed-upload state; acceptance does not establish that all metadata/skill checks passed.

The user supplied the exact portal verification token for the stable production host. It is intentionally published as a plain-text file at `/.well-known/openai-apps-challenge`, with no JSON wrapper or additional tokens. The path was checked first and returned 404, so no existing challenge was overwritten. Public verification-token hosting is separate from API-key handling and does not create credentials. A successful public content check is required before asking the user to verify the domain in the portal; the portal's verification and scan results must still be observed separately.

The challenge is now live on production deployment `dpl_Foutr9HsuFZKjzov45skes2BqEJc`, deployed from commit `7cff9f9`. An unauthenticated HTTPS fetch to https://elec-electrician-route-checker.vercel.app/.well-known/openai-apps-challenge returned HTTP 200, text/plain with UTF-8, and exactly the 43 token bytes with no extra newline. All eight production MCP review cases passed again after deployment. The stable MCP origin has not changed. The user must now click Verify Domain in the portal and then connect/scan the MCP; domain verification is pending until that portal result is observed.

The latest Review information screenshot shows Countries and translations, Test cases and Negative test cases with completed check marks. Supporting content reports Demo recording URL is required, and its Video walkthrough URL input is editable. Release notes are already populated. The metadata panel visibly imports website https://elec.training/, Education, developer mandeep singh and the selected policy URLs; the skill row shows Checks passed. This is evidence of those displayed fields and skill checks, not confirmation of domain verification, an MCP tool-scan pass, public review approval or publication. A genuine recording link must be added and saved. See docs/demo-script.md for a concise walkthrough plan.

The subsequent screenshot reports MCP configuration Configured, Review status Needs attention, Publication Not published, and a blocking metadata finding Select a valid category. The initial category Education is not an accepted public-directory category title. OpenAI's submission-errors reference lists Education & Research; the source manifest and builder are corrected to that exact value, and local validation now checks the documented supported titles. The skill continues to show Checks passed. Configured is recorded as observed; it does not independently establish the tool-scan findings or a successful public review. The user reports uploading the video to YouTube, but its URL has not yet been supplied here. The corrected ZIP continues to omit demo_recording_url so a video URL already saved in the portal is preserved according to the documented scalar-field omission behaviour; recheck Review information after uploading the category fix.

## Approval and publishing follow-up

On 25 November 2026 the user reported approval and requested publication. This authorises publishing the approved Electrician Route Checker version. Browser control currently fails with an unavailable native pipe, so the portal approval and publish button cannot be inspected or operated from this session. The production MCP service was rechecked: all four tools were discoverable and all five positive and three negative mapped tool-response cases passed. No package, MCP origin or runtime change was made for publishing. Guide the user to select the approved package version at https://platform.openai.com/plugins, choose Publish plugin, and confirm publication. A Published status and public listing URL must still be observed before claiming completion or a verified public website link. Earlier missing-material rows are the last locally collected evidence, not a claim that OpenAI approved an incomplete submission.

## Reference documentation

- https://developers.openai.com/plugins/build/plugins
- https://developers.openai.com/plugins/build/mcp-server
- https://developers.openai.com/plugins/deploy/submission
- https://www.ecscard.org.uk/content/How-do-I-become-qualified-as-an-Electrician
- https://www.netservices.org.uk/faq/

The supplied project brief is the authority for provider-specific approved facts.
