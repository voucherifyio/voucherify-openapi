


--------------------

Older changes in [DEPRECATED.md](deprecated/DEPRECATED.md)

## 2026-12-18

Updated OAuth 2.0 documentation in authentication, integration, and security articles to remove deprecated endpoint references and point to OAuth Service Keys.

- Updated `authentication.mdx`: replaced the deprecated OAuth 2.0 endpoint details and use cases with a generic OAuth 2.0 overview referencing OAuth Service Keys in **Project settings** or **Team settings** and Voucherify Support.
- Updated `integration-overview.mdx`: updated the OAuth 2.0 bullet to mention OAuth Service Keys in **Project settings** or **Team settings** and Voucherify Support.
- Updated `security.mdx`: updated the OAuth 2.0 bullet to remove token-generation specifics and reference OAuth Service Keys in **Project settings** or **Team settings** and Voucherify Support.

Updated Workflows articles to describe Voucherify events and actions broadly rather than centering on Loyalty v2 and webhook callouts only.

- Updated `workflows.mdx`: broadened triggers and actions wording (renamed the **Webhook callout** building block to **Action**), removed the Loyalty v2-only note and **What's next for Workflows** section.
- Updated `build-workflows.mdx`: broadened the description, intro, prerequisite note for Loyalty v2 triggers, and activation check.

## 2026-12-17

Documented Loyalty hub earning-rule pending period overrides, earning limits, and aligned effect labels with the editor.

- Updated `create-earning-rules.mdx`: renamed the third effect type from **Incentive** to **Benefit**; merged effect **Expiration** and **Pending period** into one **Effect** step with tabs; documented override rules, wallet-type options, and conflicts with expiration overrides and multiple points effects; added **Earning limits** (global **No limit** / **Limited**, **Period unit**, **Max points per period**, cap vs reject behavior); added **Earning limits** to the summary checklist.
- Updated `loyalty-v2-earning-rules-overview.mdx`: documented effect-level `pending_points` override precedence and wallet-type rules; clarified earning limits (calendar period, no per-transaction limit, partial award vs rejection).
- Updated `create-point-wallets.mdx`: linked earning-rule pending period overrides from **Pending points**.

## 2026-12-16

Updated `loyalty-v2-programs-overview.mdx` to match verified Loyalty v2 program endpoints.

- Documented lifecycle: optional `ACTIVE` on create with required assignments, get without assignments, list omitting deleted programs, and partial update (`validity_hours` replaced as a whole, `metadata` merged; only `name`, `end_date`, and `metadata` when not `DRAFT`).
- Clarified activate (`DRAFT` or `INACTIVE` to `ACTIVE`, assigned card definitions must be `ACTIVE`, tier-structure rules differ on first activation vs reactivation) and deactivate (only from `ACTIVE`).
- Corrected delete: sets `status` to `DELETED` and removes assignments; deactivate and delete return `400` (`resource_in_use`) when a core `LOYALTY_POINTS` reward still references the program.
- Expanded assignment rules: batch only (no one-at-a-time card definition endpoints), assignment caps, strict vs non-strict (`409` `duplicate_found` always for earning rules), unassign blockers including benefits on card definitions, and stock replace-not-merge on reward assignment update.

Removed retired bulk API call limits from limit and project settings articles.

- Updated `limits.mdx`: API usage notifications no longer mention bulk API calls; `X-Rate-Limit-Type` lists `api_calls`, `api_calls_cycle`, and `webhook_calls` only.
- Updated `project-settings.mdx`: removed the **Bulk API calls per hour** chart from the API usage tab.
- Updated `integration-overview.mdx`: usage alerts no longer refer to bulk operations.

Restructured Loyalty v2 API reference overview articles for a shared layout and chunk-friendly headings.

- Updated `loyalty-v2-benefits-overview.mdx`, `loyalty-v2-card-definitions-overview.mdx`, `loyalty-v2-earning-rules-overview.mdx`, `loyalty-v2-members-overview.mdx`, `loyalty-v2-programs-overview.mdx`, `loyalty-v2-rewards-overview.mdx`, and `loyalty-v2-tier-structures-overview.mdx`: entity pattern with resource-qualified section titles (for example `Card definition lifecycle`, `Card definition activity`, `Assigning card definitions to a program`) and normalized **Related resources** link labels (`Programs: Overview`, `Exports: Overview`).
- Updated `loyalty-v2-examine-overview.mdx`, `loyalty-v2-reports-overview.mdx`, and `loyalty-v2-exports-overview.mdx`: capability pattern (`How … works`, endpoint catalogs as peer `##` sections without stacked headings under an empty parent).
- Renamed page titles to `Benefits: Overview`, `Rewards: Overview`, and `Exports: Overview`. Left `loyalty-v2-api-overview.mdx` as the API map hub.
- Updated `loyalty-v2-overview.mdx` to link **Reports: Overview**.

## 2026-12-14

Updated `loyalty-v2-tier-structures-overview.mdx` so the program batch assignment link targets `/api-reference/programs/batch-assign-unassign-tier-structures` (hyphenated slug).

## 2026-12-11

Updated `loyalty-v2-card-definitions-overview.mdx` to match verified Loyalty v2 card definition endpoints.

- Documented cross-field rules for negative balance, earned-points refund mode `REVOKE_BELOW_ZERO`, and refund method `REVOKE_FROM_PENDING`.
- Clarified lifecycle: optional `ACTIVE` on create, activation from `DRAFT`, and `400` (`invalid_state_transition`) from other statuses.
- Corrected update rules: while `ACTIVE`, only `name`, `metadata`, and `pay_with_points` are accepted (`400` `invalid_payload` for other properties), with partial updates and whole-object replacement for nested sections.
- Documented delete behavior (`400` `resource_in_use` while referenced), list omission of deleted card definitions, and `404` on get.
- Clarified program assignment only while the program is `DRAFT`, and delete blocked while a program, reward, earning rule, tier structure, or benefit still references the card definition.

## 2026-12-10

Updated `create-point-wallets.mdx` to match Loyalty v2 card definition behavior.

- Sliding and event-based pending points: at most 10 custom events (was 20); event-based pending points activate on the custom event or cancel after the cancellation period.
- Transaction earning limit: exceeding max points caps the earn instead of rejecting it in full.
- After **Save and activate**, only name, metadata, and pay with points remain editable while the point wallet is active.
- Point wallet lifecycle: activate drafts from the menu; removed deactivate wording.

## 2026-12-09

Added `webhook-payload-designer.mdx` snippet with shared **Default** / **Custom** payload designer rules, `{{}}` variable values, and **Send raw payload** placement.

- Updated `distribution-webhooks.mdx` to import the snippet and keep distribution-specific **Send raw payload** create/edit and legacy default behavior.
- Updated `build-workflows.mdx` with **Configure a webhook payload** for **Configure payload**, **Default**, **Custom**, and **Send raw payload**; clarified that canvas shortcuts stay off while a dialog is open.
- Updated `workflow-options-limits.mdx` for Workflows webhook callout payload configuration, variable paths from the trigger and earlier blocks, and **Send raw payload** on **Default** and **Custom**.
- Updated `workflows.mdx` to note custom webhook payloads and link to webhook callout options.
- Added the `v20261119_k` public release note to `changelog.mdx` (custom Workflows webhook payloads and IF multi-value operators).

## 2026-12-08

Updated `loyalty-v2-exports-overview.mdx` for the Loyalty exports API group.

- Restructured the overview around one program-scoped exports table for pending-point buckets, expiring-point buckets, and program-wide card, tier, order, reward, and benefit transactions.
- Added order transactions export (`loyalty_order_transactions`) with a link to the matching list endpoint.
- Added reward transactions export (`loyalty_reward_transactions`) with `PURCHASE`-only CSV scope, `REFUND` omission, and a link to the matching list endpoint.
- Added benefit transactions export (`loyalty_benefit_transactions`) with a link to the matching list endpoint.
- Documented the shared optional `parameters` body, export `status` starting at `SCHEDULED`, and tracking through Get Export, List Exports, and **Audit log** > **Exports** (including while the job is still running).
- Clarified server-applied `program_id` and `parameters.export_context.current_project_date` on every schedule response, and how `current_project_date` bounds bucket exports versus transaction exports.
- Documented `400` when `parameters.fields` includes an unsupported field and `404` when the program doesn't exist.
- Clarified that a successful schedule call records an `export.scheduled` activity on the export's **Activity** tab (no event page).
- Noted `card_definition_id` on point-bucket exports and on card, tier, order, and reward transaction exports when the program has more than one point wallet.

Updated `loyalty-v2-reports-overview.mdx`.

- Linked the program order, reward, and benefit transactions lists to the CSV export endpoints.
- Expanded the related-resources link to Loyalty exports to cover order, reward, and benefit transactions.

## 2026-12-07

Updated `loyalty-v2-exports-overview.mdx` for the Loyalty exports API group.

- Describes the shared export lifecycle (Get Export, List Exports, **Audit log** > **Exports**, and browser download) and when to use exports versus Reports.
- Added cards and a summary table for all four exports (`loyalty_pending_points`, `loyalty_expiring_points`, `loyalty_card_transactions`, `loyalty_tier_transactions`) with links to the matching program-wide list endpoints.
- Added a **Request and schedule response** section: optional `parameters` in the request; server-applied `program_id` and `export_context` on the schedule response; how `current_project_date` bounds bucket exports versus card- and tier-transaction jobs.
- Added per-export sections for pending-point buckets, expiring-point buckets, card transactions, and tier transactions.

Updated `loyalty-v2-reports-overview.mdx`.

- Linked expiring-point buckets, card transactions, and tier transactions program-wide lists to their CSV export endpoints.
- Expanded the related-resources link to Loyalty exports to cover all four export types.

## 2026-12-04

Added `loyalty-v2-exports-overview.mdx` for the Loyalty exports API group.

- Describes asynchronous CSV exports for program-scoped Loyalty v2 data, starting with pending point buckets.
- Links to export program pending point buckets, the matching list endpoint, and shared exports tracking.

Updated `loyalty-v2-api-overview.mdx`.

- Added Loyalty exports to the API map, resource connection notes, and a card linking to the exports overview.

Updated `loyalty-v2-reports-overview.mdx` for the Reports API group.
- Described program-wide cursor lists for pending and expiring point 
buckets and for card, tier, order, reward, and benefit 
transactions, with links to each list endpoint and notes on 
pagination, ordering, and member-scoped siblings.
- Linked pending point buckets to the CSV export endpoint and cross-linked `loyalty-v2-exports-overview.mdx` under related resources.
- Split aggregated daily and summary reports into a separate section; 
added rewards, reward spendings, and members metric families and 
the daily-tasks summary report.
- Clarified filters for aggregated reports versus program-wide lists 
and cross-links to Members and Rewards overviews.

## 2026-12-02

Updated `loyalty-v2-rewards-overview.mdx` with a note that distinguishes Loyalty v2 program rewards from v1 `/v1/rewards` (referral and legacy loyalty), including the `LOYALTY_POINTS` overlap with loyalty hub cards.

Updated Loyalty v2 reward docs links to `/api-reference/loyalty-rewards/*` after the Mintlify URL split from v1 Rewards.

- Updated `loyalty-v2-rewards-overview.mdx` and `rewards-activity-overview.mdx`.
- Updated Loyalty activity reward event pages: created, updated, deleted, activated, deactivated.

Updated `loyalty-v2-rewards-overview.mdx` against the verified Loyalty v2 rewards endpoints.

- Documented material (`PRODUCT` / `SKU`) and digital (`DISCOUNT_COUPONS`, `GIFT_VOUCHERS`, `LOYALTY_CARD_POINTS`) subtypes, including the source vs target card rule for loyalty card points.
- Added purchase limits, cost rules / tier rules, create defaults, activation dependency checks, soft-delete / `resource_in_use`, list statuses, and partial-update field rules (including `purchase_limits`).
- Omitted the move-back-to-draft transition, matching benefits and tier structure overviews.
- Pointed redeemability checks at Examine rewards.

## 2026-12-01

Cross-linked Loyalty activity overview pages with the matching Loyalty v2 list-activities API reference endpoints.

- Updated `programs-activity-overview.mdx`, `members-activity-overview.mdx`, `card-definitions-activity-overview.mdx`, `earning-rules-activity-overview.mdx`, `rewards-activity-overview.mdx`, `benefits-activity-overview.mdx`, and `tier-structures-activity-overview.mdx`. Each page links to the list-activities endpoint for that resource group.

Linked Loyalty v2 API overviews to list-activities endpoints where they were missing.

- Updated `loyalty-v2-rewards-overview.mdx`, `loyalty-v2-benefits-overview.mdx`, `loyalty-v2-earning-rules-overview.mdx`, and `loyalty-v2-tier-structures-overview.mdx` with links to list reward, benefit, earning rule, and tier structure activities.

## 2026-11-26

Updated `loyalty-v2-tier-structures-overview.mdx` against the tier structure endpoints and the public Tier structures API reference navigation.

- Default downgrade is `MULTI_LEVEL` (`NO_RETENTION` for expiration is unchanged).
- Documented list tiers and batch create, update, and remove tiers as the public tier-management path (not per-tier create or delete endpoints).
- Clarified `INHERIT` downgrade, `points_expiration` overrides while the structure is `DRAFT`, and batch behavior in `DRAFT` vs `ACTIVE`.
- Lifecycle: create as `DRAFT`, activate to `ACTIVE`; removed the move-back-to-draft transition; delete sets `DELETED`, `resource_in_use` when referenced, and unassign references before delete.

## 2026-11-25

Updated `create-account.mdx` with post-sign-up registration verification.

- Clarified that Voucherify verifies new registrations, the process can take up to 24 hours, and a confirmation email is sent after verification.
- Replaced the immediate verification-email wording. The support link for users who do not receive mail is unchanged.

## 2026-11-23

Documented Areas and Stores for product collections and related cross-project transfer behavior.

- Updated `changelog.mdx` with the `v20261110_k` public release notes: product collection assignments, restricted-user transfer rules for new collections, and campaign webhook payload notes.
- Updated `areas-and-stores.mdx` with product collection visibility and assignment behavior for restricted users.
- Updated `manage-areas-and-stores.mdx` with steps to assign product collections to areas and stores and to manage them as a restricted user.
- Updated `prepare/product-collections.mdx` with an **Access settings** step in the create flows.
- Updated `access-settings.mdx` so the snippet applies to campaigns and product collections.
- Updated `campaign-copy-between-projects.mdx` with restricted-user rules when a transfer creates product collections under Areas and stores for product collections.

## 2026-11-20

Updated `limits.mdx`. Removed the inline Business and Organization limit table and points readers to Voucherify Pricing for Business and Organization plans and to the Fair use policy for Business, Organization, and Enterprise plans. Clarified minute and hourly limits for webhooks and API blocking, including Enterprise accounts without plan auto-upgrade. Aligned rate-limit response header wording (`api_calls`, `bulk_api_calls`, `api_calls_cycle`, `webhook_calls`).

Updated `management-api.mdx` so the Management API base URL is `https://{region}.api.voucherify.io/management/v1/`.
Added `free-shipping.mdx`, a dashboard tutorial under **Discount campaigns**. It walks through one **Discount coupons** campaign that applies **Product discount** > **New price** to the built-in **Shipping** product and to a dynamic collection that excludes **Shipping** by name, including a 5% item price via `ORDER_ITEM_PRICE * 0.95`. The page covers Demo Shop validation and **Related topics** accordions for validation rules, dynamic formulas, cart promotions, and stacking rules. Listed the page in `docs.json`.

## 2026-11-18

Updated `loyalty-v2-benefits-overview.mdx` against the Benefits endpoints. Major change: Removed the move-to-draft transition.

Added explanation overview pages for each **Loyalty activity** group. Each page lists the events in that group and links to Workflows, Workflows webhooks, and the matching Loyalty v2 API overview.

- Added `programs-activity-overview.mdx`
- Added `card-definitions-activity-overview.mdx`
- Added `earning-rules-activity-overview.mdx`
- Added `rewards-activity-overview.mdx`
- Added `benefits-activity-overview.mdx`
- Added `tier-structures-activity-overview.mdx`
- Added `members-activity-overview.mdx`
- Added `cards-activity-overview.mdx`

Updated Loyalty v2 API overviews so **Related resources** links to the matching activity overview. `loyalty-v2-members-overview.mdx` also links to `cards-activity-overview.mdx`.

- Updated `loyalty-v2-programs-overview.mdx`
- Updated `loyalty-v2-card-definitions-overview.mdx`
- Updated `loyalty-v2-earning-rules-overview.mdx`
- Updated `loyalty-v2-rewards-overview.mdx`
- Updated `loyalty-v2-benefits-overview.mdx`
- Updated `loyalty-v2-tier-structures-overview.mdx`
- Updated `loyalty-v2-members-overview.mdx`

Clarified `loyalty-v2-examine-overview.mdx` for `POST /v2/loyalties/examine/rewards`. The response lists a reward only when it resolves to a points cost and the member holds the paying card. `UNAVAILABLE` reasons are only `insufficient_balance` (with `required`, `available`, `missing`) and `no_target_card`. Inactive, out-of-stock, no-matching-cost, and no-card rewards are omitted rather than returned as unavailable.

## 2026-11-17

Updated `loyalty-v2-members-overview.mdx` against the member and membership operations.

- The program must be `ACTIVE` and inside its validity window. A card is created for every assigned card definition. A batch returns before entries are checked, skips a failed entry, and skips entries past the loyalty members plan limit.
- Create defaults to `ACTIVE`. Metadata merges, `null` clears it, and the payload is checked against the `vl_member` schema. Delete sets `status` to `DELETED`. The customer can join again under a new member ID.
- Point adjustments, pending changes, and expirations are accepted as `PENDING`. A `0` adjustment creates no transaction. A pending bucket must still be pending and dated after the current project day.
- Reward purchase and pay with points default to `202` with a `PENDING` transaction. A dry run returns `200` and stores nothing. Refunding an `APPROVED` purchase gives the returned points a new expiration date.
- Tier history covers joins, leaves, upgrades, downgrades, expiration changes, and evaluation refreshes. `tier_progress` appears only on Get program membership when the card has a tier. `identification_type` is `customer_id` (default), `customer_source_id`, or `member_id`.

## 2026-11-16

Documented Loyalty hub points as a referral reward, separate from legacy loyalty points and from rewards that members buy in the Loyalty hub

- Updated `create-referral-campaign.mdx` so referees can receive **Loyalty Hub - Points on loyalty card** (search an existing loyalty-points reward, create one, edit it, and change it after the campaign is saved) and referrers can receive **Points on loyalty card (loyalty hub)**. The validation rule step includes that referee reward.
- Updated `referral-campaign-overview.mdx` so rewards can be legacy loyalty or Loyalty hub points. Referee Loyalty hub points are credited to the chosen point wallet and shown on the member card as **Referee earned**.
- Updated `create-rewards.mdx` with **Points on loyalty card (loyalty hub)**: **Loyalty program**, **Point wallet**, **Points**, and **If the customer is not a program member** (**Create member** or **Don't create member**). This reward is not used in a legacy loyalty campaign.

Updated `loyalty-v2-earning-rules-overview.mdx` so earnings inside one rule are alternatives, not a stack.

- The first earning that passes is applied, and later earnings are skipped, including ones that would also pass. An earning with no tier requirement and no conditions passes immediately. The winning earning runs all of its effects. Other earning rules on the program are evaluated separately.
- Documented earning limits, and that a points-effect expiration override must be `NO_EXPIRATION` or the same type as the card definition.
- Create accepts `DRAFT` or `ACTIVE`. After the rule leaves `DRAFT`, the trigger is locked. Earnings, including conditions and tier requirements, can still be replaced.
- Delete sets `status` to `DELETED` and returns that rule. List and activity calls do not return it.
- Removed the move-to-draft transition.

## 2026-11-13

Split the Voucherify Core MCP guide into an explanation, connection how-tos, and a tool reference. Documented the hosted remote server for Europe, the United States, and Asia, including Cursor setup, Claude Code and Codex sign-in, and the Codex `invalid_redirect_uri` callback failure. API calls from the hosted server stay in the same billing period.

- Updated `voucherify-core-mcp.mdx` as the explanation
- Added `connect-voucherify-core-mcp.mdx` for the hosted server
- Added `install-voucherify-core-mcp.mdx` for the local `uvx` package
- Added `voucherify-core-mcp-reference.mdx` with the read tools, prompt examples, and API usage warning

## 2026-11-10

Added the v20261101_l release note to `changelog.mdx`.

Documented Loyalty hub analytics and the daily tasks report.

- Updated `performance-analytics.mdx` with **Loyalty hub analytics and performance**. The program **Analytics** page lists card transactions, pending points, expiring points, and reward purchases, and those lists can be exported to CSV. **Performance** is a separate tab on the program, on each earning rule, and on each reward.
- Updated `loyalty-v2-reports-overview.mdx` so program reports include **Daily tasks**: a daily breakdown of finished nightly tasks, with no all-time summary.
## 2026-11-06

Clarified Loyalty v2 point-wallet **Return policy** versus reward purchase refunds: return policy settings can be saved but are not applied on order cancel or refund yet; reward refunds use the reward **Refundable** setting and a separate API path.

- Updated `create-point-wallets.mdx`
- Updated `loyalty-key-concepts.mdx`
- Updated `create-loyalty-rewards.mdx`
- Updated `loyalty-v2-take-to-production.mdx`
- Updated `loyalty-v2-card-definitions-overview.mdx`

Documented default transactional data retention and linked it from related guides.

- Added `transactional-data-retention.mdx` (redemptions and rollback records indefinitely; validations 30 days; order line items, order discounts, and voucher transactions 2 years; redemption rollback 3-month action window)
- Updated `orders.mdx`, `voucher-tracking.mdx`, `validations-and-redemptions.mdx`, `security-overview.mdx`, and `security-and-data-protection.mdx`

Verified and updated `listing.mdx` against list helpers: corrected redemption and publication shortcut query params, customer shortcuts and the email example, voucher `active` / `redemption_status` filter notes, common `order` / `updated_at` parameters, and the `starting_after_id` endpoint list.

## 2026-11-05

Documented the v20261019_o dashboard release and its SAML login hotfix in `changelog.mdx`.

Updated release guides for that version:

- Updated `discount-types-and-effects.mdx` and `create-validation-rules.mdx` for the discount **Conditions** step (**Add validation rule**, search, **Create new**, **Edit**, **Duplicate**) and for rules marked **Deprecated Rules**.
- Updated `campaign-maintenance.mdx` for the add vouchers wizard on discount, gift, loyalty, and referral campaigns.
- Updated `account-security.mdx` so signup and password reset require reCAPTCHA before submit.

Clarified loyalty v1 vs Loyalty Hub (v2) wording across guides, integrations, and top-level API reference pages so mentions of loyalty campaigns, cards, tiers, and related events name which system they apply to.

## 2026-11-03

Added a `diataxis` frontmatter field (`tutorial`, `how-to`, `reference`, or `explanation`) on documentation MDX pages so writers and agents can pick the page type without re-reading the body.

Documented the Workflows **IF** operator, including true and false paths, rules, and limits.

- Updated `workflows.mdx` so a workflow can branch on an **IF** block. **IF** is no longer listed as future work.
- Updated `build-workflows.mdx` with **Send an event only when it matches**, using **Points total** greater than 100.
- Updated `workflow-options-limits.mdx` with the **IF** operator, operators by field type, missing fields, brackets, the shared `exwfnod_` prefix, 5 rules per IF, 10 values per rule, and a shared cap of 5 actions and operators.
- Updated `workflows-webhooks.mdx` so an **IF** can keep a run from reaching the callout. The payload shape is unchanged.
- Updated `loyalty-v2-api-overview.mdx` with a link to Workflows for conditional logic.
- Added the v20261014_k release note to `changelog.mdx`.

## 2026-11-02

Documented Loyalty v2 performance pointers, list filters, custom-event metadata on earning rules, and the pending-points limit on **Override expiration**.

- Updated `create-loyalty-program.mdx` with designer member totals, the program **Performance** tab, member-card **Point Performance**, tier progress on the card, and a **Creation date** filter on card transactions.
- Updated `create-loyalty-rewards.mdx` with reward-card redemption counts, the reward **Performance** tab, and reward purchase filters.
- Updated `create-earning-rules.mdx` so proportional points can use a custom event metadata number, and **+** saves that property on the event schema. Clarified that effect expiration applies to the effect. **Override expiration** stays unavailable while the wallet has pending points.
- Updated `create-tier-structures.mdx` and `create-point-wallets.mdx` with the same pending-points limit. **Adjust points** can go below zero only when the wallet allows it.
- Updated `customer-segments.mdx` so Loyalty 2.0 filters are their own section.
- Added the v20261005_l release note to `changelog.mdx`.

## 2026-10-23

Add `hightouch.mdx` page with the Hightouch integration documentation.

## 2026-10-21

- Updated `loyalty-v2-members-overview.mdx` regarding Get customer memberships and differences for `identification_type`.

Clarified stackable validation session unlock behavior in the Dashboard and developer guide.

- Updated `locking-validation-session.mdx` for per-voucher API release, stackable session keys, idempotent `204` with no extra session-released activity, and Dashboard unlock paths.
- Updated `validations-and-redemptions.mdx` so **Redemptions** → **Sessions** unlocks every redeemable on the key, while a redeemable’s **Validations** → **Release session** unlocks only that code.

## 2026-10-19

Documented Sandbox visual cues, API Log Details Application ID, and production secret-key visibility.

- Updated `dashboard-quickstart.mdx` and `voucherify-account.mdx` with the Sandbox sidebar style, notification banner, and API call limit callout.
- Updated `audit-logs.mdx` and `api-quickstart.mdx` so log details show **Application ID** or **Client-side Application ID** for API-authenticated calls.
- Updated `api-quickstart.mdx` so production secret keys are visible only when generated or regenerated.

## 2026-10-15

Updated `customer-segments.mdx` so activity filters can use loyalty v2 points.

## 2026-10-13

Updated `loyalty-v2-reports-overview.mdx` so the tiers summary report no longer accepts `limit` and `order`. The report always returns at most 100 rows, ordered by `id` descending.

Updated Workflows articles with role permissions for opening, editing, publishing, and activating workflows.

- Updated `workflows.mdx` with who can use Workflows.
- Updated `build-workflows.mdx` so the guide requires **Read Workflows**, **Create and modify Workflows**, **Publish Workflows**, and **Activate and deactivate Workflows**.
- Updated `workflow-options-limits.mdx` with **Workflow access**, a required permission on save, publish, and status changes, and the **Create and modify Workflows** requirement for **Restore as draft**.

## 2026-10-12

Updated `loyalty-v2-reports-overview.mdx` so the earning-rule daily report link points at the list page.

## 2026-10-08

Updated Workflows articles for versions, unfinished drafts, publish confirmation, step IDs, overlapping triggers, and designer shortcuts.

- Updated `workflow-options-limits.mdx` with the **Versions** list, the limit of 100 published versions, save rules for an unfinished draft, confirmation before publish and status changes, and identifier prefixes and suffixes. Overlapping loyalty triggers are in an agent-only visibility block.
- Updated `build-workflows.mdx` with the save and publish steps, a restore-version procedure, confirmation for **Activate** and **Deactivate**, and a shortcut tip.
- Updated `workflows.mdx` to point at the versions list and to remove version control from **What's next**.
- Removed the `NEW` tag from `build-workflows.mdx`, `workflow-options-limits.mdx`, and `workflows.mdx`.

## 2026-10-05

Documented the Loyalty v2 limit of 10 effects per earning rule and moved the rollout marker to the Expansion phase.

- Updated `create-earning-rules.mdx` so each earning can contain up to 10 effects.
- Updated `loyalty-overview.mdx` with the same effect limit on program limits, and marked Expansion as the current rollout phase. The Expansion section lists those items as Features.

Documented password strength requirements:

- Updated `account-security.mdx` with the strong-password rules: at least 12 characters, one uppercase letter, one lowercase letter, and one number. The password must be hard to guess and must not contain an email, names, keyboard patterns, or common words.
- Updated `security.mdx` to state that passwords must be strong and are hashed using SHA256 with salt.

## 2026-10-02

Updated `errors.mdx` to add `403` Forbidden to the HTTP status code summary. Typical causes are missing permissions, no access to the resource's area or store, a project bound to another region, or a required integration key. Some `403` responses are HTML instead of JSON.

## 2026-09-28

Clarified when Voucherify creates each Loyalty v2 tier transaction, and which event is created instead when the member stays in the same tier or only drops one level.

- Updated `joined.mdx`, `upgraded.mdx`, `downgraded.mdx`, and `left.mdx` with the qualification, retention, `NO_DOWNGRADE`, `SINGLE_LEVEL`, and `NEXT_TRACKING_PERIOD` cases.
- Updated `expiration-changed.mdx` and `evaluation-refreshed.mdx`. The member stays in the same tier, so `transaction.tier_id`, `details.tier_from`, `details.tier_to`, and `details.start_at` are `null`. The current tier stays on the member's tier record.

## 2026-09-17

Updated CSV export articles to include products and SKUs:

- Updated `csv-export.mdx` to list products, SKUs, point expirations, and voucher transactions among exportable objects.
- Updated `audit-logs.mdx` related-features copy to match the expanded CSV export types.

## 2026-09-16

Fixed broken Loyalty v2 API overview links so they match the OpenAPI operation summaries:

- Updated `loyalty-v2-members-overview.mdx` (pending and expiring point bucket endpoints)
- Updated `loyalty-v2-rewards-overview.mdx` (refund reward purchase)
- Updated `loyalty-v2-tier-structures-overview.mdx` (batch assign/unassign tier structures)
- Updated `loyalty-v2-take-to-production.mdx` (refund reward purchase)

## 2026-09-14

Updated `customers.mdx` to distinguish Dashboard/API customer deletion from GDPR erasure:

- Clarified that deleting a customer through the Dashboard or API allows creating a new customer with the same `source_id`.
- Documented that Dashboard deletion does not remove all related data, including personal data, from Voucherify databases.
- Pointed GDPR right-to-be-forgotten to the [Delete Customer Permanently](/api-reference/customers/delete-customer-permanently) endpoint and [Delete people data](/manage/team-settings#delete-people-data) in Team settings.

## 2026-09-09

Updated `distribution-webhooks.mdx` with the **Send raw payload** behavior for default, custom, and legacy webhook configurations.

## 2026-09-07

Update `documentation/manage/security-and-data-protection.mdx` with a link to an executable Data Processing Agreement.

## 2026-09-03

Removed leftover “standalone” campaign wording from dashboard articles and aligned it with **generic**. API `STANDALONE` type is unchanged.

- Updated `dashboard-quickstart.mdx`
- Updated `approval-requests.mdx`
- Updated `key-concepts.mdx`
- Updated `import-codes.mdx`
- Updated `checking-eligibility.mdx`
- Updated `integration-processes.mdx`
- Updated `voucher-maintenance.mdx`
- Updated `create-discount-coupons.mdx`
- Updated `discount-code-import.mdx`
- Updated `gift-card-import.mdx`
- Updated `discount-promotion-overview.mdx`

Documented adding vouchers to an existing campaign, including voucher metadata when adding a single voucher:

- Updated `campaign-maintenance.mdx`
- Updated `voucher-maintenance.mdx`

## 2026-08-10

Published Loyalty v2 guides and Build articles:

- `loyalty-v2-overview.mdx`
- `loyalty-v2-integrate.mdx`
- `loyalty-v2-take-to-production.mdx`
- `loyalty-overview.mdx`
- `loyalty-key-concepts.mdx`
- `create-loyalty-program.mdx`
- `create-point-wallets.mdx`
- `create-tier-structures.mdx`
- `create-earning-rules.mdx`
- `create-benefits.mdx`
- `create-loyalty-rewards.mdx`

## 2026-07-30

- Remove `user-guide-migration.mdx` from navigation, but keeping the file for some time yet.

## 2026-07-16

Add info about caching to `checking-eligibility.mdx`.

## 2026-07-06

- Deleted `team-management.mdx` as it was outdated and duplicated fresh content.

## 2026-06-17

- Renamed `dynamic-formula-builder.mdx` to `dynamic-formula-reference.mdx`
- Added `create-dynamic-formulas.mdx`

## 2026-05-29

- Clarified code samples and a warning in `bloomreach-engagement.mdx`

## 2026-05-21

Added:
- `distributions-overview.mdx`
- `create-distribution.mdx`
- `promotion-tier-maintenance.mdx`

## 2026-05-04

Add `audit-logs.mdx` article.

## 2026-04-30

Add `voucher-tracking.mdx` and `voucher-maintenance.mdx` articles.

## 2026-04-22

Add `voucherify-docs-mcp.mdx` article.

## 2026-04-13

Fixed `user (string)` in `distribution-webhooks.mdx` and `project-settings-webhooks.mdx`.

## 2026-04-08

- Deleted `campaign-reporting.mdx`, because it was not needed and stale.
- Added `campaign-analytics.mdx` to `Analyze` section.

## 2026-04-01

Updated `voucherify-core-mcp` with info about estimate loyalty points.

## 2026-03-19

Published:
- `geofencing.mdx`
- `orchestrate-overview.mdx`

Updated `voucherify-user-guide.mdx`

## 2026-03-18

Published `campaign-maintenance.mdx`.

## 2026-03-11

Refreshed `braze-custom-attributes.mdx`.

## 2026-03-10

Published:
- `areas-and-stores-scenario.mdx`
- `areas-and-stores.mdx`
- `manage-areas-and-stores.mdx`

## 2026-03-09

Update descriptions in `validation-rules-reference` for new weekly redemption limits.

## 2026-03-05

Updated `send-data-from-braze.mdx`.

## 2026-03-03

Updated `stream-events-to-braze.mdx` in view of the new messaging.

## 2026-02-27

Changed navigation and content of Braze articles:
- `braze-overview`
- `stream-events-to-braze`
- `sync-braze-customers-with-voucherify`
- `braze-connected-content`
- `fetch-data-with-braze-connected-content`
- `braze-custom-attributes`
- `braze-promotion-codes`

## 2025-12-24

Add three articles under Orchestration:
- `code-publication`
- `manage-categories`
- `stacking-rules`

## 2025-12-23

Added info to `bloomreach-engagement.mdx` about API limits as per internal request.

## 2025-11-13

Add more info regarding `required` in responses to `introduction-api.mdx`.

## 2025-11-12

Hid `new-voucherify-documentation.mdx`.

## 2025-10-31

- Removed from `docs.json`:
  - `manage-stackable-discounts`,
  - `guides/discount-effects`,
  - `give-item-for-free-unit-discount`

## 2025-10-24

- Added `voucherify-core-mcp.mdx` article

## 2025-10-22

- Mintlify launch: A lot of changes to documentation in [PR 915](https://github.com/voucherifyio/voucherify-openapi/pull/915)

## 2025-08-27
- Added `custom-events-in-referral-programs.md` from the Support documentation.
- Moved content of `Distributions.md` from the Integration blueprint section to Development.

## 2025-08-26
- Moved part of the `introduction-to-webhook.md` file into new files:
  - `distribution-webhooks.md`
  - `project-settings-webhooks.md`

## 2025-08-01

- Changed content in the `integration-overview.md` to a new one.

## 2025-07-07

- Updated Key-concepts.md with object relation tables. Also, updated the article and added new content.

## 2025-06-25

Add info about the Brand new day to `Loyalty program.md`

## 2025-06-18

- Hid the following articles:
  - `Prepaid-Gift-Cards.md`
  - `Stacking-Promotion-Tiers.md`
  - `Free-Shipping-Discount.md`
  - `Product-Specific-Discounts.md`
- Updated `Import-Legacy-Codes.md`

## 2025-05-29

Small improvements to `Welcome-to-Voucherify.md`.

## 2025-04-14

Changes to:
- `Introduction.md`
- `Welcome-to-Voucherify.md`
- `project-setup-guide.md`

## 2025-03-06

Updated `introduction-to-webhook` with new webhooks.

## 2025-02-12

- Updated Authentication.md with OAuth 2.0
- Updated Security.md with OAuth 2.0

## 2024-11-12

Updated the following articles:
  - "Webhooks v2024-01-01" – new IP addresses.
  - "Fetching Data" – added two new list endpoints to the `starting_after_id` list
  - "Locking Validation Session" – update, explained the behaviour regarding the code redemption limit

## 2024-10-09

- Updated the distribution trigger names in `introduction-to-webhooks.md`
- Added info about template endpoints to `Management-API.md` 

## 2024-10-09

Removed "Advanced Filters for Qualifications" section from the Fetching Data article. The filters were for query and they didn't work – filters are passed only in the request body.

## 2024-09-26

Updated the Performance article with information about new latency; and other fixes.

## 2024-09-23

Updated the Webhooks v2024-01-01 article with a code example for webhook authentication.

## 2024-09-17

Updated the Introduction to Webhooks – IP Whitelisting with new addresses

## 2024-09-16

- Updated the Fetching Data article with a list of endpoints that use the `more_starting_after` and `starting_after_id` paging method plus other changes

## 2024-09-09

- Removed reference to Marketing Permissions and Consents
- Set up a redirect for the Messaging Automation article to Help Scout – [Getting Started with Distributions](https://support.voucherify.io/article/19-how-does-the-distribution-manager-work)

## 2024-08-13

- Added a redirect page to the Open Source Loyalty Accelerator for Omnichannel Retail blog post.
- Added a link to that article in the Modeling Voucherify Integration page

## 2024-07-24

- Updated the following article files with the information about API keys and integration keys:
  - `Authentication.md`
  - `project-setup-guide.md`

## 2024-07-17

- Added "Case 4 - Upselling (audience only)" to the "Qualification – Checking Eligibility" article

## 2024-06-24

- Added link to the Airship integration article in `Distributions.md`

## 2024-06-19

- Hid the Examples page in the Development section

## 2024-05-27

Removed references to giveaway campaigns in the documentation.

## 2024-05-23

- Updated the "Loyalty Program" article
- Hid the Webhook "Migration Guide" article
- Removed the reference to the "Migration Guide" from the "Webhooks v2024-01-01" article
- Added references to 5 new events in the "Webhooks v2024-01-01" article

## 2024-05-15

- Added info about the Management API to the following articles:
  - Metadata Mapping
  - Multi-Brand Management And Internationalization
  - Team Management
- Removed images showing the old UI
- Removed the info about `BASIC` and `ADVANCED` modes in qualifications/check eligibility

## 2024-05-14

- Updated the "Webhooks v2024-01-01" article in view of the newly added events.

## 2024-05-09

- "Management API" article – updated given the complete documentation

## 2024-04-19

- Added "Management API" article
- Added Project, User, and Stacking Rules endpoints

## 2024-04-05

`Introduction to webhooks` – moved content from [Webhook notifications](https://support.voucherify.io/article/68-webhooks-notifications) article to this article.

## 2024-03-29

- `Authentication.md` – added info about the secret keys which disappear after preset time
- `Free-Shipping-Discount.md` – fixed a typo and removed images, refreshed the style
- `migration-guide.md` – added more details about the event field, added more clarification information, added more links to other documentation

## 2024-03-20

- Changes to `introduction-to-webhooks.md`: removed "WIP" callout, added links to the manual message distribution
- Changes to `SDKs.md`: fixed a link to correct JS SDK repository
- Changed the order numbering for `LOYALTIES` markdown pages

## 2024-03-13

- Added links to Postman collections in the "Integration Processes" article.
- Changed "Fetching data" article with regard to paging the results with `starting_after_id`.

## 2024-02-22

- Fixed wrong links to recipes in the "Examples" page.
- Updated the "Webhooks v2024-01-01" page.

## 2024-02-20

Added a `Migration Guide` article for the webhook documentation.

## 2024-02-14

- Minor corrections in the "Integration overview" article.
- Changed the order of reference-docs for `Validation-Session.md` and `VALIDATIONS-Validation-Object.md`.

## 2024-02-08

Added info to `Stackable discounts API` about the 3 months limit for rollbacks.

## 2024-02-06

- Changes regarding Postman colections to:
  - Getting started
  - Development checklist
  - Examples
  - Integration processes
- "Fraud prevention mechanisms" – new article
