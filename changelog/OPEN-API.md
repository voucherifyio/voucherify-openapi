

--------------------

Older changes in [DEPRECATED.md](deprecated/DEPRECATED.md)

## 2026-12-28

Added optional `quantity_limit_formula` and `aggregated_quantity_limit_formula` on the `ApplicableTo` schema. The formulas calculate the maximum discounted units per order line item and combined across matched line items; `quantity_limit` and `aggregated_quantity_limit` remain the fallbacks when a formula cannot be calculated.

## 2026-12-18

Deprecated OAuth 2.0 endpoints: POST `/v1/oauth/token`, POST `/v1/oauth/introspect`, and POST `/v1/oauth/token/revoke`.

## 2026-12-17

Documented optional `pending_points` overrides on Loyalty v2 earning-rule `POINTS` and `POINTS_PROPORTIONAL` effects.

- Added optional `pending_points` on `EarningRuleEffectPoints` and `EarningRuleEffectPointsProportional`, and on the matching activity schemas `LoyaltyV2ActivityEarningRuleEffectPoints` and `LoyaltyV2ActivityEarningRuleEffectPointsProportional`. Omit the field or set it to `null` to inherit the card definition; on update, `null` clears a stored override. The field is absent on responses when the effect inherits.
- Added `EarningRuleEffectPendingPoints` (`IMMEDIATE`, `PERIOD_BASED`, `FIXED_DATES`; `EVENT_BASED` is not supported on effect overrides). Documented wallet-relative rules and `invalid_pending_points_override`.
- Documented that an effect cannot set both `pending_points` and `points_expiration`, that only one points effect per card definition may use a pending override within an earning, and stricter rules for `IMMEDIATE` wallets and active rules sharing one wallet.
- Renamed shared pending-period input schemas to `PeriodInput`, `PendingPointsPeriodBasedInput`, `PendingPointsFixedDatesInput`, and `CalendarDateInput` (replacing `CardDefinitionPeriodInput`, `CardDefinitionPendingPointsPeriodBasedInput`, `CardDefinitionPendingPointsFixedDatesInput`, and `CardDefinitionCalendarDateInput`). Updated `CardDefinitionPendingPointsInput` and related card-definition schemas to use them.
- Updated POST `/v2/loyalties/earning-rules`, PUT `/v2/loyalties/earning-rules/{earningRuleId}`, and POST `/v2/loyalties/earning-rules/{earningRuleId}/activate` descriptions for pending override behavior and activation validation (`invalid_pending_points_override`).

## 2026-12-16

Verified and updated DELETE `/v2/loyalties/programs/{programId}`.

- Clarified soft-delete (`status` `DELETED`), removal of card definition, earning rule, reward, and tier structure assignments, and linked unassign activities. Returns `400` (`resource_in_use`) when a `LOYALTY_POINTS` reward (`v1/rewards`) still references the program.
- Renamed the `200` response wrapper to `LoyaltiesProgramsDeleteResponseBody` (replacing `V2LoyaltiesProgramsDeleteResponseBody`). Added `200` example for a deleted program.
- Added `400` (`resource_in_use`) with `related_object_ids` and `related_object_type` when a loyalty-points reward blocks delete.
- Expanded `404` description and added `not_found` examples for a missing program and a path id that does not match `lprg_[a-f0-9]+`.
- Removed undocumented `409`.


Removed `bulk_api_calls` from the public Management API contract.

- Removed `bulk_api_calls` from `api_usage_notifications` on `ManagementProjectBaseWithConfig`, `ManagementProjectsCreateRequestBody`, and `ManagementProjectsUpdateRequestBody`, and from `limits` on `ManagementProject`. Dropped matching fields from examples on POST `/management/v1/projects`, GET `/management/v1/projects`, GET `/management/v1/projects/{projectId}`, and PUT `/management/v1/projects/{projectId}`.

Verified and updated GET `/v2/loyalties/programs`.

- Renamed the `200` response wrapper to `LoyaltiesProgramsListResponseBody` (replacing `V2LoyaltiesProgramsListResponseBody`).
- Clarified the `400` description for query validation and cursor errors (`invalid_query_params`, `invalid_or_expired_cursor`, `cursor_and_query_mismatch`). Added `400` examples for cursor format (`^lcrsprg_[a-f0-9]+$`), limit bounds, unsupported `order` values (including `name` and `-name`), and conflicting order fields.
- Removed undocumented `404` and `409` responses.
- Added a `200` **List of programs** example.
- Clarified filter condition wording on `LoyaltiesProgramsListRequestQuery` nested schemas (`id`, `name`, `status`, `created_at`).

Verified and updated GET `/v2/loyalties/programs/{programId}/activities`.

- Clarified cursor-paginated listing of program activities (lifecycle, assignment, and program-reward updates), `filters` fields (`junction`, `id`, `type`, `created_at`), `order` (default `-created_at`), and `404` when the program does not exist or is deleted. A successful call records no activity.
- Renamed the `200` response wrapper to `LoyaltiesProgramsActivitiesListResponseBody` (replacing `V2LoyaltiesProgramsActivitiesListResponseBody`). Added `ProgramActivityData` for `ProgramActivity.data`, including per-type snapshot rules and `if`/`then` requirements for assignment activity types.
- Clarified the `400` description for query validation and cursor errors (`invalid_query_params`, `invalid_or_expired_cursor`, `cursor_and_query_mismatch`). Added `400` examples for cursor format (`^lcrsapr_[a-f0-9]+$`), limit bounds, unsupported or conflicting `order` values, an expired cursor, and a cursor that does not match the query.
- Expanded the `404` description and added `not_found` examples for a missing program and a path id that does not match `lprg_[a-f0-9]+`.
- Removed undocumented `409`.
- Clarified filter condition wording on `LoyaltiesProgramsActivitiesListRequestQueryId` and `LoyaltiesProgramsActivitiesListRequestQueryType` (id patterns stay on condition schemas; conditions and cardinality on the nested filter objects).
- Removed redundant `filters` property descriptions on `LoyaltiesProgramsActivitiesListRequestQuery` and `LoyaltiesBenefitsActivitiesListRequestQuery` so nested filter schemas are the source for Mintlify.

Clarified `cursor` parameter descriptions on Loyalty v2 cursor list endpoints. Removed redundant `Format \`…\`` prose where the parameter schema already defines the pattern.

Updated list (`GET`) operation descriptions across Loyalty v2 under `/v2/loyalties`.

- Applied a shared template on cursor-paginated lists and report lists: opener, inclusion and status rules, `filters` / `order` / `junction` wording, error paragraphs, links to related export or member-scoped list endpoints, and `A successful call records no activity.`
- Catalog lists (`GET /v2/loyalties/programs`, `rewards`, `benefits`, `earning-rules`, `card-definitions`, `tier-structures`) document filter fields and default order in prose.
- Program-scoped transaction and point-bucket lists document inclusion rules (for example dry-run `PAY_WITH_POINTS` rows not stored, `REFUND` transactions omitted on reward transaction lists) and link to the matching asynchronous export endpoint without repeating export polling steps.
- Member-scoped list endpoints use `Returns` consistently (replacing `Lists` openers) and shorter query-error text where cursor validation is defined on parameters.
- Activity list endpoints align filter and order wording; trimmed long cursor-validation paragraphs on nested member and card activity lists.

Updated membership read endpoints for cross-navigation.

- `GET /v2/loyalties/programs/{programId}/members/{memberId}`, `GET /v2/loyalties/programs/{programId}/memberships/{customerId}`, and `GET /v2/loyalties/memberships/{customerId}` link to each other for when to use `tier_progress`, `programId` + `memberId`, or all programs for a customer.

## 2026-12-15

Extended `ErrorResponse` with optional `related_object_ids`, `related_object_type`, and `related_object_total` for relation and resource-in-use errors across Loyalty v2.

Verified and updated POST `/v2/loyalties/programs/{programId}/activate`.

- Removed the in-progress badge. Clarified `DRAFT` and `INACTIVE` to `ACTIVE` transitions, no request body, assignment validation (at least one active card definition and earning rule), and tier-structure rules: on `DRAFT` activation assigned tier structures must be `ACTIVE`; on `INACTIVE` reactivation they must not be `DRAFT` (`INACTIVE` tier structures are allowed). Linked activity `vl.program.activated`.
- Renamed operation response wrapper to `LoyaltiesProgramsActivateResponseBody` (`Program` via `allOf`). Added `200` example for an activated program.
- Corrected `400` description to invalid state transition (`invalid_state_transition`) only. Added `400` example when the program is already `ACTIVE`.
- Added `404` (`not_found`) examples for a missing program and a path id that does not match `lprg_[a-f0-9]+`.
- Removed undocumented `409`.
- Added `423` examples for `missing_active_card_definition`, `connected_non_active_card_definition`, `missing_active_earning_rule`, `connected_non_active_tier_structure`, and `connected_draft_tier_structure` (including `related_object_ids` and `related_object_type` where applicable).

Verified and updated POST `/v2/loyalties/programs/{programId}/deactivate`.

- Removed the in-progress badge. Clarified that only an `ACTIVE` program can move to `INACTIVE`, no request body, invalid transitions from `DRAFT` or `INACTIVE` (`invalid_state_transition`), and `resource_in_use` when a core `LOYALTY_POINTS` reward still references the program. Linked activity `vl.program.deactivated`.
- Renamed operation response wrapper to `LoyaltiesProgramsDeactivateResponseBody` (`Program` via `allOf`). Added `200` example for a deactivated program.
- Corrected `400` description to invalid state transition or program referenced by a loyalty-points reward. Added `400` example for `resource_in_use` (including `related_object_ids` and `related_object_type`).
- Added `404` (`not_found`) examples for a missing program and a path id that does not match `lprg_[a-f0-9]+`.
- Removed undocumented `409`.

Verified and updated POST `/v2/loyalties/programs/{programId}/card-definitions/batch`.

- Clarified assign and unassign in one batch (`unassign` before `assign`), at least one operation required, duplicate ids and cross-list overlap rejected, and a maximum of 10 card definition assignments per program. The program must be `DRAFT` (`423` `non_draft_program` otherwise). Documented `options.strict` (default `true`): fails the whole batch on a missing card definition, an already assigned card definition, or a missing unassign target; non-strict mode skips those items. Removed incorrect strict-mode wording about inactive card definitions on this endpoint.
- Renamed operation wrappers to `LoyaltiesProgramsCardDefinitionsBatchRequestBody` and `LoyaltiesProgramsCardDefinitionsBatchResponseBody` (`ProgramCardDefinitionBatchRequest` and `ProgramCardDefinitionBatchResponse` via `allOf`). Added `200` example for assigned and unassigned rows.
- Set `required` on `ProgramCardDefinitionAssignment` (`card_type`, `card_definition_id`, `created_at`, `object`). Clarified `object` is always `program_card_definition`.
- Corrected `400` description to request-body validation only. Added `400` examples for an empty batch, duplicate ids, overlapping assign/unassign, and invalid `lcdef_` pattern.
- Added `403` (`card_definition_assignments_limit_exceeded`) when the batch would exceed 10 assignments on the program.
- Expanded `404` description and examples for a missing program, a path id that does not match `lprg_[a-f0-9]+`, and strict-mode missing card definitions or assignments.
- Clarified `409` (`duplicate_found`) for an already assigned card definition in strict mode.
- Expanded `423` description and examples for `non_draft_program` and unassign blocked by an earning rule, reward, tier structure, or benefit on the program (`connected_card_definition_*`, with `related_object_ids` and `related_object_type` where applicable).

Verified and updated POST `/v2/loyalties/programs/{programId}/earning-rules/batch`.

- Removed the in-progress badge. Clarified assign and unassign in one batch (`unassign` before `assign`), duplicate ids within a list and cross-list overlap rejected, and limits: at most 10 items per `assign` or `unassign` list and at most 100 earning rule assignments on the program. When the program is `ACTIVE`, the batch must leave at least one active earning rule assigned. Documented `options.strict` (default `true`): fails the whole batch on a missing earning rule or missing unassign target; non-strict mode skips those items. An already assigned earning rule still returns `409` (`duplicate_found`) in strict and non-strict mode. Card definitions used by effects (or benefits those effects grant) and tier structures referenced in `tier_rules` must already be assigned to the program (`423` `resource_locked` or `missing_active_earning_rule` when the active-program rule would be violated).
- Renamed operation wrappers to `LoyaltiesProgramsEarningRulesBatchRequestBody` and `LoyaltiesProgramsEarningRulesBatchResponseBody` (`ProgramEarningRuleBatchRequest` and `ProgramEarningRuleBatchResponse` via `allOf`). Added `200` request and response examples for assign and unassign rows.
- Clarified `ProgramEarningRuleBatchRequest` uniqueness rules and `ProgramEarningRuleAssignment` `created_at` as the assignment creation time. On `ProgramEarningRuleBatchResponse`, clarified that omitted operation lists return `null` keys.
- Corrected `400` description to request-body validation only. Added `400` examples for invalid `lern_` pattern, duplicate ids, and overlapping assign/unassign.
- Added `403` (`earning_rule_assignments_limit_exceeded`) when the batch would exceed 100 assignments on the program.
- Expanded `404` description and examples for a missing program, a path id that does not match `lprg_[a-f0-9]+`, and strict-mode missing earning rules or assignments.
- Clarified `409` (`duplicate_found`) for an already assigned earning rule in strict mode.
- Expanded `423` description and examples for unassigned card definitions, unassigned tier structures, and `missing_active_earning_rule` on an `ACTIVE` program.

Verified and updated POST `/v2/loyalties/programs/{programId}/tier-structures/batch`.

- Clarified assign and unassign in one batch (`unassign` before `assign`), duplicate ids within a list and cross-list overlap rejected, and a maximum of one tier structure assignment per program (phase 1). Unassign is only allowed while the program is `DRAFT` (`423` `non_draft_program` otherwise). Documented `options.strict` (default `true`): fails the whole batch on a missing tier structure or missing unassign target; on an `ACTIVE` program it also rejects a non-`ACTIVE` tier structure; non-strict mode skips missing tier structures and, on an `ACTIVE` program, non-`ACTIVE` tier structures. Assign still requires the tier structure’s card definition to be assigned to the program (`423` `missing_card_definition_assignment`). Linked activities for tier structure and program assignment and unassignment.
- Renamed operation wrappers to `LoyaltiesProgramsTierStructuresBatchRequestBody` and `LoyaltiesProgramsTierStructuresBatchResponseBody` (`ProgramTierStructureBatchRequest` and `ProgramTierStructureBatchResponse` via `allOf`). Added `200` request and response examples for assign and unassign rows.
- Clarified `ProgramTierStructureAssignment` `object` is always `program_tier_structure`. On `ProgramTierStructureBatchResponse`, clarified that omitted operation lists return `null` keys.
- Corrected `400` description to request-body validation only. Added `400` examples for duplicate ids, overlapping assign/unassign, and invalid `lts_` pattern.
- Documented `403` (`tier_structure_assignments_limit_exceeded`) when the batch would exceed one assignment on the program.
- Expanded `404` description and examples for a missing program, a path id that does not match `lprg_[a-f0-9]+`, and strict-mode missing tier structures or assignments.
- Clarified `409` (`duplicate_found`) for an already assigned tier structure when the duplicate path applies.
- Expanded `423` description and examples for `non_draft_program`, `non_active_tier_structure` (strict assign on an `ACTIVE` program), `missing_card_definition_assignment`, and unassign blocked by an earning rule or reward on the program (`connected_tier_structure_*`, with `related_object_ids` and `related_object_type` where applicable).

Verified and updated POST `/v2/loyalties/programs/{programId}/rewards/batch`.

- Removed the in-progress badge. Clarified assign and unassign in one batch (`unassign` before `assign`), `DRAFT`/`ACTIVE`/`INACTIVE` rewards allowed, duplicate ids within a list and cross-list overlap rejected, and limits: at most 10 items per `assign` or `unassign` list and at most 100 reward assignments on the program. Documented `options.strict` (default `true`): fails the whole batch on a missing reward, missing unassign target, or already assigned reward; non-strict mode skips those items. Card definitions used in the reward's spending costs must already be assigned to the program (`400` `invalid_payload`). Tier structures referenced in `tier_rules` must already be assigned to the program (`423` `missing_tier_structure_assignment`). Linked activities for reward and program assignment and unassignment.
- Renamed operation wrappers to `LoyaltiesProgramsRewardsBatchRequestBody` and `LoyaltiesProgramsRewardsBatchResponseBody` (`ProgramRewardBatchRequest` and `ProgramRewardBatchResponse` via `allOf`). Clarified `ProgramRewardBatchOptions.strict` and that omitted operation lists return `null` keys on `ProgramRewardBatchResponse`. Added `200` request and response examples for assign and unassign rows with stock.
- Corrected `400` description to request-body validation only. Added `400` examples for invalid `lrew_` pattern, duplicate ids, overlapping assign/unassign, and unassigned spending card definitions.
- Added `403` (`reward_assignments_limit_exceeded`) when the batch would exceed 100 assignments on the program.
- Expanded `404` description and examples for a missing program, a path id that does not match `lprg_[a-f0-9]+`, and strict-mode missing rewards or assignments.
- Clarified `409` (`duplicate_found`) for an already assigned reward in strict mode.
- Added `423` (`missing_tier_structure_assignment`) when the reward's tier structure is not assigned to the program.

Verified and updated PUT `/v2/loyalties/programs/{programId}/rewards/{rewardId}`.

- Removed the in-progress badge. Clarified that `stock` is the only property, replaces the stored stock as a whole (not merged), and does not change `redeemed`. Linked activity `vl.program.reward.updated`.
- Renamed operation wrappers to `LoyaltiesProgramsRewardsUpdateRequestBody` and `LoyaltiesProgramsRewardsUpdateResponseBody` (`ProgramRewardAssignmentUpdateRequest` and `ProgramRewardAssignment` via `allOf`). Added request and `200` response examples for `LIMITED` and `UNLIMITED` stock.
- Clarified `ProgramRewardAssignmentStock` `type`: `UNLIMITED` omits `limited`; `LIMITED` uses `limited.quantity` for remaining available units.
- Corrected `400` description to request-body validation only (`invalid_payload`). Added `400` example when `LIMITED` stock omits `limited`.
- Expanded `404` description and examples for a missing program, a missing or unassigned reward, and path ids that do not match `lprg_[a-f0-9]+` or `lrew_[a-f0-9]+`.
- Removed undocumented `409`.

Clarified `RewardDigitalLoyaltyCardPointsRequest` `card_definition_id`: the target card definition must belong to a card definition assigned to the program where the reward is used.

## 2026-12-14

Verified and updated GET `/v2/loyalties/programs/{programId}`.

- Removed the in-progress badge. Clarified that the response is the program only (no assigned card definitions, tier structures, rewards, or earning rules); link to the list assignment endpoints. Documented `404` when the program does not exist, and that a successful call records no activity.
- Renamed the operation response wrapper to `LoyaltiesProgramsGetResponseBody` (`Program` via `allOf`). Kept the `200` example for a draft program.
- Added `404` (`not_found`) examples for a missing program and a path id that does not match `lprg_[a-f0-9]+`. Removed undocumented `400` and `409`.

Verified and updated PUT `/v2/loyalties/programs/{programId}`.

- Removed the in-progress badge. Clarified partial update rules (`validity_hours` and nested objects replace as a whole; `metadata` merges), `null` handling, and that when `status` is not `DRAFT` only `name`, `end_date`, and `metadata` may change. Added a note that assign/unassign for card definitions, tier structures, rewards, and earning rules is not supported on this endpoint; use the program batch assignment endpoints instead.
- Renamed operation wrappers to `LoyaltiesProgramsUpdateRequestBody` and `LoyaltiesProgramsUpdateResponseBody` (`ProgramUpdateRequest` and `Program` via `allOf`). Added `200` request and response examples for a draft program update.
- Corrected `400` description to request-body validation and restricted updates on non-draft programs. Added `400` examples for an empty body (`invalid_payload`), restricted property on a non-draft program, `start_date` not before `end_date`, overlapping `validity_hours.daily` windows (`invalid_hours`), and `metadata_validation_failed` when required `vl_program` metadata would be cleared.
- Added `404` (`not_found`) examples for a missing program and a path id that does not match `lprg_[a-f0-9]+`. Removed undocumented `409`.

Set stable Mintlify page URLs for program batch assignment endpoints (summary slugs dropped `/` from `assign/unassign`).

- POST `/v2/loyalties/programs/{programId}/card-definitions/batch`, POST `/v2/loyalties/programs/{programId}/earning-rules/batch`, POST `/v2/loyalties/programs/{programId}/tier-structures/batch`, and POST `/v2/loyalties/programs/{programId}/rewards/batch` now use `x-mint.href` under `/api-reference/programs/batch-assign-unassign-*`.

Verified and updated GET `/v2/loyalties/programs/{programId}/card-definitions`.

- Removed the in-progress badge. Clarified cursor-paginated listing of card definitions assigned to the program (`card_type`, `card_definition_id`, `created_at`, `object` `program_card_definition`), `404` when the program does not exist, and that a successful call records no activity.
- Renamed operation response wrapper to `LoyaltiesProgramsCardDefinitionsListResponseBody` (`ProgramCardDefinitionAssignmentListResponse` via `allOf`). Added `200` example for a paginated assignment list with cursor prefix `lcrscdefa_`.
- Corrected `400` description to query validation and cursor errors only. Query validation runs before the program lookup; cursor checks run after the program is found. The cursor stays valid when only `limit` changes. Added `400` examples for invalid cursor format (`^lcrscdefa_[a-f0-9]+$`), expired cursor, cursor/query mismatch, out-of-range `limit`, unsupported `order`, and conflicting sort directions.
- Added `404` (`not_found`) examples for a missing program and a path id that does not match `lprg_[a-f0-9]+`. Removed undocumented `409`.
- Clarified `ProgramCardDefinitionAssignment` `card_type` as `INDIVIDUAL` only. On `ProgramListCursor`, clarified list cursor shape without a per-endpoint prefix on `next` (query parameters still document each list’s cursor pattern).

Verified and updated POST `/v2/loyalties/programs`.

- Clarified create payload (`ProgramCreateRequest`): required `name`, optional `status` (`DRAFT` or `ACTIVE`, default `DRAFT`), optional assignment arrays (`card_definitions`, `earning_rules`, `rewards`, `tier_structures`), and activity links for program creation and resource assignment.
- When `status` is `ACTIVE`, at least one active card definition and one active earning rule must be assignable in the same request; otherwise the call returns `423` (`missing_active_card_definition`, `missing_active_earning_rule`).
- Renamed operation wrappers to `LoyaltiesProgramsCreateRequestBody` and `LoyaltiesProgramsCreateResponseBody` (`ProgramCreateRequest` and `ProgramCreateResponse` via `allOf`). Added `200` examples for a minimal program and a program with assignments.
- On `ProgramCreateResponse`, assignment arrays are always arrays (empty `[]` when omitted), not `null`. Reused shared item schemas `ProgramCardDefinitionAssignmentItem`, `ProgramEarningRuleAssignmentItem`, `ProgramRewardAssignmentItem`, and `ProgramTierStructureAssignmentItem`. Removed `ProgramCreateAssignedCardDefinition`, `ProgramCreateAssignedEarningRule`, `ProgramCreateAssignedReward`, and `ProgramCreateAssignedTierStructure`.
- Consolidated id-only program assignment items: dropped `ProgramCardDefinitionAssignItem`, `ProgramCardDefinitionUnassignItem`, `ProgramEarningRuleAssignItem`, `ProgramEarningRuleUnassignItem`, `ProgramTierStructureAssignItem`, and `ProgramTierStructureUnassignItem`. Batch assign and unassign arrays, plus create request and response, now reference the shared `*AssignmentItem` schemas with `additionalProperties: false`. Renamed `ProgramRewardAssignItem` to `ProgramRewardAssignmentItem` (create, batch assign, and create response).
- Corrected `400` description to request-body validation only (no query parameters). Added `400` examples for `invalid_payload` and `invalid_hours` (overlapping `validity_hours.daily` windows).
- Added `403` (`tier_structure_assignments_limit_exceeded`) when more than one `DRAFT` or `ACTIVE` tier structure is assigned at creation. Removed undocumented `409`.
- Added `423` examples for `missing_active_card_definition`, `non_active_card_definition`, `missing_active_earning_rule`, `non_active_tier_structure`, `missing_card_definition_assignment`, `missing_tier_structure_assignment`, and `resource_locked` (earning rule referencing an unassigned card definition or tier structure). Kept `404` (`not_found`) for a missing related resource id.

## 2026-12-11

Verified and updated GET `/v2/loyalties/card-definitions`.

- Removed the in-progress badge. Clarified cursor-paginated listing of `ACTIVE` and `DRAFT` card definitions (`DELETED` rows are excluded), `filters` fields (`id`, `name`, `type`, `status`, `created_at`, `updated_at`), and that a successful call records no activity.
- Documented cursor expiration and `400` (`invalid_or_expired_cursor`, `cursor_and_query_mismatch`) when continuing pagination after filters or order change.
- Renamed operation response wrapper to `LoyaltiesCardDefinitionsListResponseBody` (`CardDefinitionListResponse` via `allOf`). Added `200` example for a paginated list.
- Corrected `400` description to invalid query parameters or cursor errors (not request-body validation). Added `400` examples for invalid cursor format, expired cursor, cursor/query mismatch, out-of-range `limit`, unsupported `order`, and conflicting sort directions.
- Removed undocumented `404` and `409` from responses.
- Clarified list filter schemas `LoyaltiesCardDefinitionsListRequestQuery` and nested id, name, type, status, and date filters (`CardDefinitionDateFilter`).

Verified and updated GET `/v2/loyalties/card-definitions/{cardDefinitionId}`.

- Removed the in-progress badge. Clarified that a successful call records no activity.
- Renamed operation response wrapper to `LoyaltiesCardDefinitionsGetResponseBody` (`CardDefinition` via `allOf`). Added `200` example for a single card definition.
- Added `404` (`not_found`) examples for a missing or soft-deleted card definition and a path id that does not match the `lcdef_` pattern.
- Removed undocumented `400` and `409` from responses.

Verified and updated GET `/v2/loyalties/card-definitions/{cardDefinitionId}/activities`.

- Removed the in-progress badge. Clarified cursor-paginated listing of card definition activities (creation, updates, state transitions, and program assignments), `filters` fields (`junction`, `id`, `type`, `created_at`), `404` when the card definition does not exist, and that a successful call records no activity.
- Renamed operation response wrapper to `LoyaltiesCardDefinitionsActivitiesListResponseBody` (`CardDefinitionActivityListResponse` via `allOf`). Added `200` example for a paginated list including assigned and unassigned activities.
- Clarified list filter schemas `LoyaltiesCardDefinitionsActivitiesListRequestQuery` and nested id, type, and `CardDefinitionDateFilter` on `created_at`. Documented `CardDefinitionActivity` payload shapes (`card_definition` snapshot; `program` and `program_card_definition` on assign/unassign types).
- Corrected `400` description to invalid query parameters (not request-body validation). Added `400` examples for invalid cursor format (`^lcrsacd_[a-f0-9]+$`), expired cursor, cursor/query mismatch, out-of-range `limit`, unsupported `order`, and conflicting sort directions.
- Added a second `404` (`not_found`) example when the path id does not match the `lcdef_` pattern.

Replaced shared `ActivitySource`, `ActivitySourceUser`, and `ActivitySourceApiKey` with `EventSource` on Loyalty v2 recorded activities (`CardDefinitionActivity`, `ProgramActivity`, `BenefitActivity`, `EarningRuleActivityResponse`, `RewardActivity`, `TierStructureActivity`, `RecordedActivityBase`, and member or card activity entries). Removed the `ActivitySource` schemas.

Updated `EventSource` so `api_key` matches runtime payloads across events and recorded activities: added optional `client_app_id` (for `CLIENT_API`) and dropped the `api_key` `required` list so `name` and `app_id` are optional when only one identifier is present.

Verified and updated POST `/v2/loyalties/card-definitions/{cardDefinitionId}/activate`, PUT `/v2/loyalties/card-definitions/{cardDefinitionId}`, and related card-definition schemas.

- Verified and updated POST `/v2/loyalties/card-definitions/{cardDefinitionId}/activate`.
  - Removed the in-progress badge. Clarified `DRAFT` to `ACTIVE` transition, no request body, and activity `vl.card_definition.activated`.
  - Renamed operation response wrapper to `LoyaltiesCardDefinitionsActivateResponseBody` (`CardDefinition` via `allOf`). Added `200` example for an activated card definition.
  - Corrected `400` description to invalid state transition (`invalid_state_transition`) when status is not `DRAFT`. Added `404` (`not_found`) examples for a missing card definition and a path id that does not match the `lcdef_` pattern.
- Verified and updated PUT `/v2/loyalties/card-definitions/{cardDefinitionId}`.
  - Removed the in-progress badge. Clarified partial update, whole-object replacement vs merged `metadata`, `null` handling, and that empty nested objects reset fields to defaults.
  - When `status` is `ACTIVE`, only `name`, `metadata`, and `pay_with_points` can be updated; other properties return `400` (`invalid_payload`). `DRAFT` accepts all updatable properties. Linked status changes to the Activate card definition endpoint.
  - Renamed operation wrappers to `LoyaltiesCardDefinitionsUpdateRequestBody` and `LoyaltiesCardDefinitionsUpdateResponseBody` (`CardDefinition` via `allOf`). Added request and response examples for updating an active card definition.
  - Corrected `400` description to request-body validation only (no query parameters). Added `400` examples for an empty body, a restricted property on an active card definition, and `metadata_validation_failed` when the project metadata schema rejects undefined keys. Added `404` (`not_found`) for a missing or deleted card definition. Removed undocumented `409`.
- On `CardDefinitionUpdateRequest`, dropped redundant per-property descriptions that duplicate nested input schemas.
- Clarified `CardDefinitionEarningLimitsInput`, `CardDefinitionSpendingLimitsInput`, and `CardDefinitionEarningLimitsGlobalLimitInput` (added `title` values `BALANCE` and `TIME` on limit variants). Fixed period maximum wording on pending-points and rolling-expiration period schemas.
- Clarified numeric `exchange_ratio.formula` on card-definition pay-with-points input as points per one currency unit.

Verified and updated DELETE `/v2/loyalties/card-definitions/{cardDefinitionId}`.

- Removed the in-progress badge. Clarified soft-delete (`status` `DELETED`), `400` (`resource_in_use`) when a program, reward, earning rule, tier structure, or benefit still references the card definition, and activity `vl.card_definition.deleted`.
- Renamed operation response wrapper to `LoyaltiesCardDefinitionsDeleteResponseBody` (`CardDefinition` via `allOf`).
- Corrected `400` description to resource in use (not request-body validation). Added `400` (`resource_in_use`) example with `related_object_ids` and `related_object_type`.
- Added `404` (`not_found`) examples for a missing or soft-deleted card definition and a path id that does not match the `lcdef_` pattern.
- Removed undocumented `409` from responses.

## 2026-12-10

Verified and updated Loyalty v2 card definition (point wallet) operations and schemas.

- Verified and updated POST `/v2/loyalties/card-definitions`.
  - Clarified that `name` and `type` are required, `status` is `DRAFT` or `ACTIVE` and defaults to `DRAFT`, and other sections use each field's default when omitted or `null`.
  - Documented cross-field rules for `balance_settings.allow_negative`, earned-points refund mode `REVOKE_BELOW_ZERO`, and earned-points refund method `REVOKE_FROM_PENDING`.
  - Removed undocumented `409` from responses. Added `404` when a custom event schema id in `pending_points.event_based.event_types` or `points_expiration.sliding_expiration.custom_activity_types` does not exist.
  - Added `400` (`invalid_payload`) examples for an empty body, sliding expiration with no activity enabled, duplicate custom event ids, duplicate transaction earning-limit types, and an invalid `pay_with_points.exchange_ratio.formula`.
  - Renamed operation wrappers to `LoyaltiesCardDefinitionsCreateRequestBody` and `LoyaltiesCardDefinitionsCreateResponseBody` (`CardDefinition` via `allOf`).
- Updated shared card-definition request schemas used on create and update.
  - Reused `CardDefinitionPeriodInput` for pending-point and sliding-expiration periods and event-based `cancel_period`. Added `CardDefinitionTimeBasedPeriodInput` and `CardDefinitionTimeBasedPointsInput` for time-based earning and spending limits.
  - On `CardDefinitionPointsExpirationSlidingExpirationInput`, required at least one of `earning_activity`, `spending_activity`, or `custom_activity` to be `true`. Set `uniqueItems` on `custom_activity_types` and `CardDefinitionPendingPointsEventBasedInput.event_types`.
  - On `CardDefinitionEarningLimitsTransactionsInput`, rejected two limits with the same `type` when `type` is `LIMITED`.
  - Clarified that duplicate characters in `code_config.charset` are removed and the first occurrence is kept.
- Documented `CardDefinition` and nested policy objects for create responses: always-present sections, branch omission rules, `NO_LIMIT` / `NONE` with empty `limits` or `methods`, and stored-only refund notes.
- Normalized card-definition operation summaries to sentence case (for example, Create card definition, List card definitions).

Clarified POST `/v2/loyalties/rewards` required fields, default `validity_hours`, activity link, and `423` when an `ACTIVE` reward's related resources are not active.

## 2026-12-08

Documented POST `/v2/loyalties/programs/{programId}/benefits/transactions/export`.

- Added `LoyaltiesProgramsBenefitsTransactionsExportCreateRequestBody` and `LoyaltiesProgramsBenefitsTransactionsExportCreateResponseBody` (`ExportLoyaltyBenefitTransactionsScheduled` with `exported_object` `loyalty_benefit_transactions`).
- Added `ExportLoyaltyBenefitTransactionsParameters`, `ExportLoyaltyBenefitTransactionsFields`, `ExportLoyaltyBenefitTransactionsOrder`, and response-only `ExportLoyaltyBenefitTransactionsResponseParameters` (server-applied `program_id`, `export_context.current_project_date`, and optional request `fields`, `order`, and filters on `benefit_id` and `created_at`).
- Documented asynchronous CSV export of benefit fulfillments (`FULFILLMENT`) for every member in the program. Optional `parameters.fields` and `order`; order defaults to `-id` when `order` is omitted.
- Clarified that `parameters.export_context.current_project_date` is stored on the scheduled export but does not filter which benefit transactions are included in the CSV.
- Distinguished the endpoint from GET `/v2/loyalties/programs/{programId}/benefits/transactions` (cursor-paginated JSON list).
- Added `200`, `400` (`invalid_payload`, `invalid_export_fields`), `404` (`not_found`), and `500` response examples.

Updated GET `/v2/loyalties/programs/{programId}/benefits/transactions` description to link to the benefit transactions CSV export.

Documented POST `/v2/loyalties/programs/{programId}/rewards/transactions/export`.

- Added `LoyaltiesProgramsRewardsTransactionsExportCreateRequestBody` and `LoyaltiesProgramsRewardsTransactionsExportCreateResponseBody` (`ExportLoyaltyRewardTransactionsScheduled` with `exported_object` `loyalty_reward_transactions`).
- Added `ExportLoyaltyRewardTransactionsParameters`, `ExportLoyaltyRewardTransactionsFields`, `ExportLoyaltyRewardTransactionsOrder`, and response-only `ExportLoyaltyRewardTransactionsResponseParameters` (server-applied `program_id`, `export_context.current_project_date`, and optional request `fields`, `order`, and filters on `id`, `reward_id`, `card_definition_id`, and `created_at`).
- Documented asynchronous CSV export of stored `PURCHASE` reward transactions for every member in the program. Purchases rejected before persistence don't appear. `REFUND` rows aren't included; a refunded purchase stays `PURCHASE` with `status` `REFUNDED`. Optional `parameters.fields` and `order`; order defaults to `-id` when `order` is omitted.
- Clarified that `parameters.export_context.current_project_date` is stored on the scheduled export but does not filter which reward transactions are included in the CSV.
- Distinguished the endpoint from GET `/v2/loyalties/programs/{programId}/rewards/transactions` (cursor-paginated JSON list).
- Added `200`, `400` (`invalid_payload`, `invalid_export_fields`), `404` (`not_found`), and `500` response examples.

Documented POST `/v2/loyalties/programs/{programId}/orders/transactions/export`.

- Added `LoyaltiesProgramsOrdersTransactionsExportCreateRequestBody` and `LoyaltiesProgramsOrdersTransactionsExportCreateResponseBody` (`ExportLoyaltyOrderTransactionsScheduled` with `exported_object` `loyalty_order_transactions`).
- Added `ExportLoyaltyOrderTransactionsParameters`, `ExportLoyaltyOrderTransactionsFields`, `ExportLoyaltyOrderTransactionsOrder`, and response-only `ExportLoyaltyOrderTransactionsResponseParameters` (server-applied `program_id`, `export_context.current_project_date`, and optional request `fields`, `order`, and filters on `id`, `card_definition_id`, and `created_at`).
- Documented asynchronous CSV export of stored `PAY_WITH_POINTS` order transactions for every member in the program. Dry-run (`SIMULATED`) results aren't stored and don't appear in the CSV. Optional `parameters.fields` and `order`; order defaults to `-id` when `order` is omitted.
- Clarified that `parameters.export_context.current_project_date` is stored on the scheduled export but does not filter which order transactions are included in the CSV.
- Distinguished the endpoint from GET `/v2/loyalties/programs/{programId}/orders/transactions` (cursor-paginated JSON list).
- Added `200`, `400` (`invalid_payload`, `invalid_export_fields`), `404` (`not_found`), and `500` response examples.

Clarified loyalty activity, Workflows loyalty-transaction events, and export audit activity on Loyalty v2 operation descriptions.

- Distinguished operations that record no **loyalty activity** (`vl.*` in the program Activity tab) from operations that dispatch **Loyalty transaction** Workflows events, with links to the matching loyalty-transaction reference pages.
- Updated POST `/v2/loyalties/programs/{programId}/members` and POST `/v2/loyalties/programs/{programId}/members/batch` to link the tier `JOINED` loyalty-transaction event when a new card qualifies for a tier on enrollment.
- Updated DELETE `/v2/loyalties/programs/{programId}/members/{memberId}` to link the tier `LEFT` loyalty-transaction event for the transaction recorded when a tiered card assignment is removed.
- Updated POST `/v2/loyalties/programs/{programId}/members/{memberId}/cards/{cardId}/points`, POST pending-point activate and cancel, POST expiring-point expire, POST `/v2/loyalties/programs/{programId}/members/{memberId}/rewards/purchases`, POST `/v2/loyalties/programs/{programId}/members/{memberId}/orders/payments`, and POST `/v2/loyalties/programs/{programId}/rewards/purchases/{rewardTransactionId}/refund` with links to the card, reward, and order transaction events they dispatch, and to applicable tier transaction types when balance changes move the member between tiers. `DRY_RUN` reward purchases and order payments record no Workflows event.
- Updated POST `/v2/loyalties/programs/{programId}/pending-points/export`, POST `/v2/loyalties/programs/{programId}/expiring-points/export`, POST `/v2/loyalties/programs/{programId}/cards/transactions/export`, POST `/v2/loyalties/programs/{programId}/tiers/transactions/export`, POST `/v2/loyalties/programs/{programId}/orders/transactions/export`, and POST `/v2/loyalties/programs/{programId}/rewards/transactions/export` to state that a successful schedule call records an `export.scheduled` activity on the export's Activity tab (not a Loyalty activity or Workflows event page).

Renamed `ExportLoyaltyPendingPointsProgramIdFilter` to `ExportLoyaltyProgramIdFilter` for shared use on Loyalty v2 analytics export response filters.

Updated `exported_object` on Loyalty v2 scheduled export schemas (`ExportLoyaltyPendingPointsScheduled`, `ExportLoyaltyExpiringPointsScheduled`, `ExportLoyaltyCardTransactionsScheduled`, `ExportLoyaltyTierTransactionsScheduled`, `ExportLoyaltyOrderTransactionsScheduled`, `ExportLoyaltyRewardTransactionsScheduled`) to use `const` instead of a single-value `enum` and `default`.

Updated GET `/v2/loyalties/programs/{programId}/rewards/transactions` description to link to the reward transactions CSV export.

## 2026-12-07

Documented POST `/v2/loyalties/programs/{programId}/tiers/transactions/export`.

- Added `LoyaltiesProgramsTiersTransactionsExportCreateRequestBody` and `LoyaltiesProgramsTiersTransactionsExportCreateResponseBody` (`ExportLoyaltyTierTransactionsScheduled` with `exported_object` `loyalty_tier_transactions`).
- Added `ExportLoyaltyTierTransactionsParameters`, `ExportLoyaltyTierTransactionsFields`, `ExportLoyaltyTierTransactionsOrder`, and response-only `ExportLoyaltyTierTransactionsResponseParameters` (server-applied `program_id`, `export_context.current_project_date`, and optional request `fields`, `order`, and filters on `card_id`, `card_definition_id`, and `created_at`).
- Documented asynchronous CSV export of tier transactions for every member in the program (joins, leaves, upgrades, downgrades, expiration changes, and evaluation refreshes). Optional `parameters.fields` and `order`; default CSV columns apply at generation time when `fields` is omitted. Order defaults to `-id` when `order` is omitted.
- Clarified that `parameters.export_context.current_project_date` is stored on the scheduled export but does not filter which tier transactions are included in the CSV.
- Distinguished the endpoint from GET `/v2/loyalties/programs/{programId}/tiers/transactions` (cursor-paginated JSON list).
- Added `200`, `400` (`invalid_payload`, `invalid_export_fields`), `404` (`not_found`), and `500` response examples.

Documented POST `/v2/loyalties/programs/{programId}/cards/transactions/export`.

- Added `LoyaltiesProgramsCardsTransactionsExportCreateRequestBody` and `LoyaltiesProgramsCardsTransactionsExportCreateResponseBody` (`ExportLoyaltyCardTransactionsScheduled` with `exported_object` `loyalty_card_transactions`).
- Added `ExportLoyaltyCardTransactionsParameters`, `ExportLoyaltyCardTransactionsFields`, `ExportLoyaltyCardTransactionsOrder`, and response-only `ExportLoyaltyCardTransactionsResponseParameters` (server-applied `program_id`, `export_context.current_project_date`, and optional request `fields`, `order`, and filters on `id`, `card_definition_id`, and `created_at`).
- Documented asynchronous CSV export of card transactions for every member in the program. Optional `parameters.fields` and `order`; default CSV columns apply at generation time when `fields` is omitted. Order defaults to `-id` when `order` is omitted.
- Clarified that `parameters.export_context.current_project_date` is stored on the scheduled export but does not filter which transactions are included in the CSV.
- Distinguished the endpoint from GET `/v2/loyalties/programs/{programId}/cards/transactions` (cursor-paginated JSON list).
- Added `200`, `400` (`invalid_payload`, `invalid_export_fields`), `404` (`not_found`), and `500` response examples.

Documented POST `/v2/loyalties/programs/{programId}/expiring-points/export`.

- Added `LoyaltiesProgramsExpiringPointsExportCreateRequestBody` and `LoyaltiesProgramsExpiringPointsExportCreateResponseBody` (`ExportLoyaltyExpiringPointsScheduled` with `exported_object` `loyalty_expiring_points`).
- Added `ExportLoyaltyExpiringPointsParameters`, `ExportLoyaltyExpiringPointsFields`, `ExportLoyaltyExpiringPointsOrder`, and response-only `ExportLoyaltyExpiringPointsResponseParameters` (server-applied `program_id`, `export_context.current_project_date`, and optional request `fields`, `order`, and filters on `card_definition_id` and `expiration_date`).
- Documented asynchronous CSV export of `ACTIVE` expiration buckets for every member in the program, starting on the current project day. Optional `parameters.fields` and `order`; default CSV columns apply at generation time when `fields` is omitted.
- Distinguished the endpoint from GET `/v2/loyalties/programs/{programId}/expiring-points` (cursor-paginated JSON list).
- Added `200`, `400` (`invalid_payload`, `invalid_export_fields`), `404` (`not_found`), and `500` response examples.

Clarified `current_project_date` on `ExportLoyaltyPendingPointsExportContext`, `ExportLoyaltyExpiringPointsExportContext` (bucket window aligned with the matching list API), and on `ExportLoyaltyCardTransactionsExportContext` and `ExportLoyaltyTierTransactionsExportContext` (schedule-time project date; no effect on CSV row selection).

Updated GET `/v2/loyalties/programs/{programId}/expiring-points` description to link to the expiring-point buckets CSV export.

Updated GET `/v2/loyalties/programs/{programId}/cards/transactions` description to link to the card transactions CSV export.

Updated GET `/v2/loyalties/programs/{programId}/tiers/transactions` description to link to the tier transactions CSV export.

Clarified on POST `/v2/loyalties/programs/{programId}/pending-points/export` that omitted `parameters.fields` aren't returned on the scheduled export response.

Updated POST `/v1/campaigns/{campaignId}/transactions/export` and POST `/v1/loyalties/{campaignId}/transactions/export` descriptions to mention **Audit log** > **Exports**. Restored the legacy-loyalty warning block on POST `/v1/loyalties/{campaignId}/transactions/export`.

## 2026-12-04

Documented POST `/v2/loyalties/programs/{programId}/pending-points/export`.

- Added `LoyaltiesProgramsPendingPointsExportCreateRequestBody` and `LoyaltiesProgramsPendingPointsExportCreateResponseBody` (`ExportLoyaltyPendingPointsScheduled` with `exported_object` `loyalty_pending_points`).
- Added `ExportLoyaltyPendingPointsParameters`, `ExportLoyaltyPendingPointsFields`, `ExportLoyaltyPendingPointsOrder`, and response-only `ExportLoyaltyPendingPointsResponseParameters` (server-applied `program_id`, `export_context.current_project_date`, and optional request `fields`, `order`, and `card_definition_id` filters).
- Documented asynchronous CSV export of `PENDING` pending-point buckets for every member in the program, starting from the next project day. Optional `parameters.fields` and `order`; default CSV columns apply at generation time when `fields` is omitted.
- Distinguished the endpoint from GET `/v2/loyalties/programs/{programId}/pending-points` (cursor-paginated JSON list).
- Added `200`, `400` (`invalid_payload`, `invalid_export_fields`), `404` (`not_found`, including program id pattern mismatch), and `500` response examples.

Updated export object schemas for scheduled and completed exports.

- Documented `key_id` (application ID that scheduled the export) on `ExportScheduledBase`, `ExportBase`, `CampaignsTransactionsExport`, `VoucherTransactionsExport`, and `LoyaltiesPointsExpirationExportCreateResponseBody`.
- Clarified `channel` on scheduled export schemas as `API` or `WEBSITE` and expanded descriptions on POST `/v1/exports`, GET `/v1/exports`, GET `/v1/exports/{exportId}`, and POST `/v1/campaigns/{campaignId}/transactions/export`.

Updated GET `/v2/loyalties/programs/{programId}/pending-points` description to link to the pending-point buckets CSV export.

Documented GET `/v2/loyalties/programs/{programId}/orders/transactions`.

- Added `LoyaltiesProgramsOrdersTransactionsListRequestQuery` and `LoyaltiesProgramsOrdersTransactionsListResponseBody` (reuses `MemberOrderPaymentListResponse`; cursor `lcrsotx_[a-f0-9]+`, items are `order_transaction`).
- Documented program-wide stored `PAY_WITH_POINTS` order transactions for all members. Dry-run (`SIMULATED`) results are not persisted and are not listed. Optional filters on `id`, `card_definition_id`, and `created_at`, and ordering by `id` or `-id` (default `-id`).
- Distinguished the endpoint from GET `.../members/{memberId}/orders/payments`, which scopes the list to one member.
- Added `200`, `400`, `404`, and `500` response examples.

Documented GET `/v2/loyalties/programs/{programId}/rewards/transactions`.

- Added `LoyaltiesProgramsRewardsTransactionsListRequestQuery` and `LoyaltiesProgramsRewardsTransactionsListResponseBody` (reuses `MemberRewardPurchaseListResponse`; cursor `lcrstrx_[a-f0-9]+`, items are `reward_transaction` with type `PURCHASE`).
- Documented program-wide stored reward purchase transactions for all members. Purchases rejected before persistence do not appear; optional filters on `id`, `reward_id`, `card_definition_id`, and `created_at`, and ordering by `id` or `-id` (default `-id`).
- Clarified that `REFUND` rows are omitted and a refunded purchase stays listed as `type` `PURCHASE` with `status` `REFUNDED`. Same wording on GET `.../members/{memberId}/rewards/purchases`.
- Distinguished the endpoint from GET `.../members/{memberId}/rewards/purchases`, which scopes the list to one member.
- Added `200`, `400`, `404`, and `500` response examples.

Documented GET `/v2/loyalties/programs/{programId}/benefits/transactions`.

- Added `LoyaltiesProgramsBenefitsTransactionsListRequestQuery` and `LoyaltiesProgramsBenefitsTransactionsListResponseBody` (reuses `MemberBenefitTransactionListResponse`; cursor `lcrsbtx_[a-f0-9]+`, items are `benefit_transaction` with type `FULFILLMENT`).
- Documented program-wide benefit fulfillment transactions for all members, with optional filters on `benefit_id` and `created_at`, and ordering by `id` or `-id` (default `-id`).
- Distinguished the endpoint from GET `.../members/{memberId}/benefits/transactions`, which scopes the list to one member.
- Added `200`, `400`, `404`, and `500` response examples.

Updated Loyalty v2 transaction schemas with ID `pattern` values where the platform uses fixed formats.

- Applied patterns on member and program transaction list responses and related request or result models, including `TierTransaction`, `OrderPaymentTransaction`, `RewardPurchaseTransaction`, `BenefitTransaction`, shared `MemberTransactionBase` / `MemberCardTransactionBase`, nested references in `CardTransactionDetails`, and `TierTransactionOrigin` array items (`lctx_…`, `seg_…`).
- Documented pay-with-points payment IDs as `ordpay_[a-f0-9]+` on `OrderPaymentPaymentDetails`.
- Left `event_id`, `source_id`, and published voucher IDs without a single pattern where multiple ID formats apply.

## 2026-12-03

Documented Loyalty Hub `LOYALTY_POINTS` grant fields on customer reward webhook schemas.

- Added `LoyaltyPointsGrant` and `loyalty_points` on `SimpleRedemptionRewardResult` (`program`, `member`, `card`, `points`). Present on `customer.rewarded` and reward-redemption completed events; omitted on created and pending.
- Updated `EventCustomerRewarded` and `EventCustomerRewardedData` `balance` descriptions for loyalty hub cards. Documented `balance.amount` as an integer in the smallest currency unit.
- Corrected `EventCustomerRewardRedemptions` and `EventCustomerRewardRedemptionsBase` `balance` to an object with `amount` and `points`, and documented `source` as `{ id, type }`.

Documented GET `/v2/loyalties/programs/{programId}/expiring-points`.

- Added `LoyaltiesProgramsExpiringPointsListRequestQuery` and `LoyaltiesProgramsExpiringPointsListResponseBody`. Cursor pagination uses `lcrspeb_[a-f0-9]+`.
- Documented program-wide `ACTIVE` expiration buckets from the current project day onward, with optional `card_definition_id` and `expiration_date` filters and ordering by `expiration_date`.
- Linked bucket `id` values to POST `.../expiring-points/{bucketId}/expire` (requires `memberId` and `cardId` from each row). Distinguished the endpoint from the card-scoped expiring-points list.
- Added `200`, `400`, `404`, and `500` responses with examples (`invalid_query_params`, `invalid_or_expired_cursor`, `cursor_and_query_mismatch`, and program `not_found`).
- Clarified `CardBucketBase` id field descriptions and `CardPointsBucket.status` (list endpoints return only `ACTIVE` buckets). Expanded `expiration_date` filter wording on `LoyaltiesProgramsExpiringPointsListRequestQuery`.

Documented GET `/v2/loyalties/programs/{programId}/cards/transactions`.

- Added `LoyaltiesProgramsCardsTransactionsListRequestQuery` and `LoyaltiesProgramsCardsTransactionsListResponseBody` (cursor `lcrsctx_[a-f0-9]+`, items are `card_transaction`).
- Documented program-wide card transactions with optional filters on `id`, `card_definition_id`, and `created_at`, and ordering by `id` or `-id` (default `-id`).
- Distinguished the endpoint from GET `.../members/{memberId}/cards/{cardId}/transactions`, which scopes the list to one card.
- Added `200`, `400`, `404`, and `500` response examples.

Documented GET `/v2/loyalties/programs/{programId}/tiers/transactions`.

- Added `LoyaltiesProgramsTiersTransactionsListRequestQuery` and `LoyaltiesProgramsTiersTransactionsListResponseBody` (reuses `MemberTierTransactionListResponse`; cursor `lcrsttx_[a-f0-9]+`).
- Documented program-wide tier transactions (joins, leaves, upgrades, downgrades, expiration changes, evaluation refreshes) with optional filters on `card_id`, `card_definition_id`, and `created_at`, and ordering by `id` or `-id` (default `-id`).
- Distinguished the endpoint from GET `.../members/{memberId}/tiers/transactions`, which scopes the list to one member.
- Added `200`, `400`, `404`, and `500` response examples.

Updated `CardTransactionDetails.metadata` on card transaction responses.

- Documented known keys by transaction family (earning, event-based pending activation, referral) and set `additionalProperties` to `true`.
- Added optional property definitions and ID patterns where the platform uses fixed formats (`lern_`, `lernei_`, `lprg_`, `lmbr_`, `rew_`, `rewa_`, `camp_`). Left `event_id` without a pattern because source events use multiple ID formats.

Updated `CardTransactionDetails.reason` to cover manual adjustment text, Voucherify-generated messages, and program name plus earning rule wording.

## 2026-12-02

Documented GET `/v2/loyalties/programs/{programId}/reports/daily-tasks/summary`.

- Added the all-time daily-tasks summary report: one `program_daily_tasks_summary_report` row with `points_expirations`, `points_activations`, `points_cancellations`, and `tier_recalculations`, or an empty `data` array.
- Documented that `start_date`, `end_date`, `resolution`, `limit`, `order`, and `filters` are not query parameters.
- Added `200`, `404`, and `500` responses with examples. Distinguishes the endpoint from GET `.../reports/daily-tasks/daily`.
Verified and updated GET `/v2/loyalties/programs/{programId}/pending-points`.

- Clarified `CardPendingPointsBucket.status`: list endpoints always return `PENDING` (enum values unchanged).
- Expanded `400` examples for cursor format (`^lcrscppb_[a-f0-9]+$`), limit bounds, unsupported `order` values, and conflicting order fields.
- Added a `404` `not_found` example for a path id that does not match `lprg_[a-f0-9]+`.

Pinned Loyalty v2 reward operation docs URLs under `/api-reference/loyalty-rewards/*` with `x-mint.href`, so they no longer share Mintlify path slugs with v1 `/v1/rewards`.

- List, create, get, update, delete, activate, deactivate, draft, and list activities now use `/api-reference/loyalty-rewards/...`.
- Renamed the DELETE summary to **Delete reward** (was **Delete a reward**).
- Added Mintlify redirects from the previous `/api-reference/rewards/*-v2`, `*-a-reward`, and shared activate/deactivate/activities slugs to the new paths. v1 `/api-reference/rewards/*` URLs are unchanged.

Verified and updated DELETE `/v2/loyalties/rewards/{rewardId}`.

- Removed the documentation-in-progress badge.
- Clarified soft-delete: sets `status` to `DELETED` and returns the reward; GET and list omit deleted rewards; a second DELETE returns `404`.
- Renamed the `200` response wrapper to `LoyaltiesRewardsDeleteResponseBody` (replacing `V2LoyaltiesRewardsDeleteResponseBody`).
- Added a `200` **Deleted reward** example.
- Clarified the `400` description for `resource_in_use` when the reward is still assigned to a program. Added a `400` example.
- Clarified the `404` description for a missing, already deleted, or malformed reward id. Added `not_found` examples for an unknown reward and a path id that does not match `lrew_[a-f0-9]+`.

## 2026-12-01

Linked Loyalty v2 list-activities endpoints to the matching Loyalty activity event overviews and to Workflows.

- Updated GET `/v2/loyalties/programs/{programId}/activities`, GET `/v2/loyalties/programs/{programId}/members/{memberId}/activities`, GET `/v2/loyalties/programs/{programId}/members/{memberId}/cards/{cardId}/activities`, GET `/v2/loyalties/card-definitions/{cardDefinitionId}/activities`, GET `/v2/loyalties/earning-rules/{earningRuleId}/activities`, GET `/v2/loyalties/benefits/{benefitId}/activities`, and GET `/v2/loyalties/rewards/{rewardId}/activities`. Each operation description adds a note that the listed activities match the corresponding activity overview page and can be delivered as webhooks through Workflows. On GET `/v2/loyalties/rewards/{rewardId}/activities`, removed the documentation-in-progress badge.

Documented the `program` and `program_reward` snapshots in `RewardActivityData` (GET `/v2/loyalties/rewards/{rewardId}/activities`). They were untyped objects and now reuse the `Program` and `ProgramRewardAssignment` schemas. Descriptions name `vl.reward.assigned` and `vl.reward.unassigned` as the activities that include them.

Verified and updated GET `/v2/loyalties/rewards/{rewardId}/activities`.

- Renamed the `200` response wrapper to `LoyaltiesRewardsActivitiesListResponseBody` (replacing `V2LoyaltiesRewardsActivitiesListResponseBody`).
- Clarified the `400` description. It no longer mentions a request body or the resource state. Added `400` examples for `invalid_query_params`, `invalid_or_expired_cursor`, and `cursor_and_query_mismatch`.
- Clarified the `404` description. It now covers a deleted reward, whose activities are not listed. Added `not_found` examples for an unknown reward and a malformed reward id.
- Added `purchase_limits` to the `200` example reward, which the response always includes.

Clarified which `status` values appear on Loyalty v2 cursor list endpoints. Soft-deleted records are omitted from each list; the operation description now states the statuses that can be returned.

- Updated GET `/v2/loyalties/programs` to document `ACTIVE`, `INACTIVE`, and `DRAFT` programs; `DELETED` programs are not returned.
- Updated GET `/v2/loyalties/programs/{programId}/members` to document `ACTIVE` and `INACTIVE` members; `DELETED` members are not returned.
- Updated GET `/v2/loyalties/card-definitions` to document `ACTIVE` and `DRAFT` card definitions; `DELETED` card definitions are not returned.
- Updated GET `/v2/loyalties/earning-rules` to document `ACTIVE`, `INACTIVE`, and `DRAFT` earning rules; `DELETED` earning rules are not returned.
- Updated GET `/v2/loyalties/tier-structures` to document `ACTIVE`, `INACTIVE`, and `DRAFT` tier structures; `DELETED` tier structures are not returned.
- Updated GET `/v2/loyalties/benefits` to document `ACTIVE` and `DRAFT` benefits; `DELETED` benefits are not returned.

Verified and updated GET `/v2/loyalties/rewards`.

- Documented that the list returns `ACTIVE`, `INACTIVE`, and `DRAFT` rewards and excludes `DELETED` rewards.
- Removed the documentation-in-progress badge.
- Removed the unreachable `404` response.
- Clarified the `400` description for query validation and cursor errors (`invalid_query_params`, `invalid_or_expired_cursor`, `cursor_and_query_mismatch`). Added `400` examples for cursor format (`^lcrsrew_[a-f0-9]+$`), limit bounds, unsupported `order` values, and conflicting order fields.
- Added a `200` **Reward list** example.
- Clarified filter condition wording on `LoyaltiesRewardsListRequestQuery` nested schemas (`id`, `name`, `type`, `created_at`).

Verified and updated POST `/v2/loyalties/rewards/{rewardId}/activate`.

- Documented allowed transitions: activation from `DRAFT` or `INACTIVE` to `ACTIVE`; other statuses return `400` (`invalid_state_transition`).
- Clarified the operation description: `423` responses use keys `non_active_card_definition`, `non_active_tier_structure`, and `non_active_campaign` (not only the generic `resource_locked` key).
- Clarified the `400` description for invalid state transitions (no request body on this endpoint).
- Clarified the `404` description for a missing or deleted reward. Added a `not_found` example for a path id that does not match `lrew_[a-f0-9]+`.
- Clarified the `423` description for linked card definitions, tier structures in tier rules, and digital reward campaigns. Added `423` examples for `non_active_card_definition` and `non_active_tier_structure`.

Verified and updated POST `/v2/loyalties/rewards/{rewardId}/deactivate`.

- Removed the documentation-in-progress badge.
- Documented allowed transitions: deactivation from `ACTIVE` to `INACTIVE`; other statuses return `400` (`invalid_state_transition`).
- Clarified the `400` description for invalid state transitions (no request body on this endpoint). Retained `400` examples for `DRAFT` and `INACTIVE` source states.
- Clarified the `404` description for a missing or deleted reward. Added `not_found` examples for an unknown reward and for a path id that does not match `lrew_[a-f0-9]+`.
- Renamed the `200` response schema to `LoyaltiesRewardsDeactivateResponseBody` (replacing `V2LoyaltiesRewardsDeactivateResponseBody`).

Clarified partial-update semantics on Loyalty v2 PUT endpoints.

- Updated operation descriptions on PUT `/v2/loyalties/benefits/{benefitId}`, `/v2/loyalties/card-definitions/{cardDefinitionId}`, `/v2/loyalties/earning-rules/{earningRuleId}`, `/v2/loyalties/programs/{programId}`, `/v2/loyalties/programs/{programId}/members/{memberId}`, `/v2/loyalties/programs/{programId}/rewards/{rewardId}`, `/v2/loyalties/rewards/{rewardId}`, and `/v2/loyalties/tier-structures/{tierStructureId}/tiers/{tierId}` so each documents which properties are omitted vs replaced vs merged, how `null` is treated, and status-based field restrictions where they apply.

Verified and updated PUT `/v2/loyalties/rewards/{rewardId}`.

- Renamed the operation summary to **Update reward** and pinned the docs URL with `x-mint.href` `/api-reference/rewards/update-reward-v2` (v1 **Update Reward** keeps `/api-reference/rewards/update-reward`).
- Clarified that the body must include at least one property the update applies; an empty body or one with only ignored `null` values for `validity_hours`, `refunds`, `material`, or `digital` fails with `400` (`invalid_payload`, `At least one property is required`).
- Documented partial-update rules for `type`, `material`, `digital`, `validity_hours`, `purchase_limits`, `costs`, and shallow-merged `metadata`, plus `null` handling for each field. Noted that `metadata: null` clears metadata but fails with `400` when the project metadata schema for rewards requires properties.
- Documented that this endpoint cannot change `status` (use activate, deactivate, or move to draft); sending `status` fails with `400`.
- Tightened `RewardUpdateRequest` description wording for `MATERIAL`/`DIGITAL` and non-`DRAFT` updatable fields.
- Removed the unreachable `409` response.
- Clarified the `400` description for validation, an empty body, and disallowed updates. Added `400` examples for `At least one property is required`, non-`DRAFT` restricted fields, and `invalid_campaign_type` for a mismatched digital campaign type.
- Clarified the `404` description for a missing or deleted reward and for referenced card definitions, tier structures, tiers, campaigns, products, or SKUs. Added `not_found` examples for an unknown reward, a path id that does not match `lrew_[a-f0-9]+`, and unknown card definition ids (list format without `resource_id`/`resource_type`).
- Added a Mintlify redirect from `/api-reference/rewards/update-a-reward` to `/api-reference/rewards/update-reward-v2` in `docs.json`.

## 2026-11-27

Verified and updated PUT `/v2/loyalties/tier-structures/{tierStructureId}`.

- Removed the documentation-in-progress badge.
- Clarified merge semantics: the body must include at least one effective field; `metadata: null` clears metadata to `{}`; object `metadata` is shallow-merged; `null` on `expiration`, `downgrade`, or a tracking block is treated as omitted and does not clear that section.
- Renamed the request and response wrappers to `LoyaltiesTierStructuresUpdateRequestBody` and `LoyaltiesTierStructuresUpdateResponseBody` (replacing `V2LoyaltiesTierStructuresUpdateRequestBody` and `V2LoyaltiesTierStructuresUpdateResponseBody`).
- Updated `TierStructureUpdateRequest` field descriptions to match handler behavior and status-based restrictions on non-`DRAFT` tier structures.
- Added request examples for a draft full update and an active `name`/`metadata`-only update. Added a `200` example for an updated active tier structure.
- Removed the unreachable `409` response.
- Clarified the `400` description for `invalid_payload`, non-`DRAFT` restricted fields, and `metadata_validation_failed`. Added a `400` example for an empty body (`At least one property is required`) and retained `invalid_payload` examples for `ACTIVE` and `INACTIVE` updates.
- Clarified the `404` description and added `not_found` examples for an unknown tier structure, a path id that does not match `lts_[a-f0-9]+`, an unknown `card_definition_id`, and unknown `custom_activity_types` ids.

Updated `TierStructureExpirationSlidingExpirationUpsert` for tier structure writes.

- Clarified `custom_activity_types`: non-empty strings (conventionally `ms_…`); removed the OpenAPI-only `pattern` on items so the spec matches AJV validation before lookup.

## 2026-11-26

Verified and updated POST `/v2/loyalties/rewards`.

- Renamed the operation summary to **Create reward** and pinned the docs URL with `x-mint.href` `/api-reference/rewards/create-reward-v2` (v1 **Create Reward** keeps `/api-reference/rewards/create-reward`).
- Added operation wrappers `LoyaltiesRewardsCreateRequestBody` and `LoyaltiesRewardsCreateResponseBody` (replacing `V2LoyaltiesRewardsCreateRequestBody` and `V2LoyaltiesRewardsCreateResponseBody`).
- Documented create validation on `RewardCreateRequest` with `if`/`then` for `MATERIAL` vs `DIGITAL`, and tightened nested reward cost, material, digital, validity, refund, and purchase-limit schemas.
- Replaced `patternProperties` on `RewardCostRulesRequest`, `RewardCostRuleConditionsRequest`, and related activity mirrors with named operator properties so Mintlify can render condition fields.
- Documented that `LOYALTY_CARD_POINTS` `card_definition_id` must differ from every spending `card_definition_id` in `costs`.
- Made `end_time` optional on `RewardValidityDailyHoursRequest` and on `LoyaltyV2ActivityRewardValidityDailyHoursResponse` (`days_of_week` and `start_time` remain required).
- Removed the unreachable `409` response. Added `423` for `non_active_card_definition`, `non_active_campaign`, and `non_active_tier_structure` when `status` is `ACTIVE`. Added `400` and `404` examples for reachable validation and not-found keys.
- Added a Mintlify redirect from `/api-reference/rewards/create-a-reward` to `/api-reference/rewards/create-reward-v2` in `docs.json`.

Updated GET `/v2/loyalties/rewards`.

- Renamed the operation summary to **List rewards** and pinned the docs URL with `x-mint.href` `/api-reference/rewards/list-rewards-v2`.

Verified and updated DELETE `/v2/loyalties/tier-structures/{tierStructureId}`.

- Removed the documentation-in-progress badge.
- Clarified soft-delete: removes tiers and sets the tier structure `status` to `DELETED`.
- Renamed the `200` response schema to `LoyaltiesTierStructuresDeleteResponseBody` (replacing `V2LoyaltiesTierStructuresDeleteResponseBody`).
- Added a `200` example for a deleted `POINT_BALANCE` tier structure.
- Removed the unreachable `409` response.
- Clarified the `400` description for `resource_in_use` when a program, earning rule, or reward still references the tier structure (checks run in that order). Added examples for `related_object_type` `program`, `earning_rule`, and `reward`.
- Clarified in the operation description that program, earning rule, and reward references must be removed before delete succeeds.
- Clarified the `404` description and added `not_found` examples for an unknown tier structure and a path id that does not match `lts_[a-f0-9]+`.

Clarified on GET `/v2/loyalties/tier-structures/{tierStructureId}` that the `404` description uses `ID` for the path identifier pattern.

## 2026-11-25

Verified and updated GET `/v2/loyalties/tier-structures`.

- Removed the documentation-in-progress badge.
- Clarified that the list does not include nested tiers; linked [List tiers](/api-reference/tier-structures/list-tiers).
- Renamed the `200` response schema to `LoyaltiesTierStructuresListResponseBody` (replacing `V2LoyaltiesTierStructuresListResponseBody`).
- Added a `200` example listing tier structures with `POINT_BALANCE` and `POINT_EARNED` types.
- Removed the unreachable `404` and `409` responses.
- Clarified the `400` description for query validation or an invalid, expired, or mismatched cursor. Added examples for `invalid_query_params` (cursor pattern `^lcrsts_[a-f0-9]+$`, `limit` bounds, unsupported or conflicting `order`), `invalid_or_expired_cursor`, and `cursor_and_query_mismatch`.
- Clarified on the list `filters.status` field and on `LoyaltiesTierStructuresListRequestQueryStatus` that filtering by `DELETED` returns no results.

Verified and updated GET `/v2/loyalties/tier-structures/{tierStructureId}/tiers`.

- Removed the documentation-in-progress badge.
- Clarified cursor pagination: format `lcrst_[a-f0-9]+`, and a cursor works only with the same tier structure, order, and filters as the request that returned it.
- Renamed the `200` response schema to `LoyaltiesTierStructuresTiersListResponseBody` (replacing `V2LoyaltiesTierStructuresTiersListResponseBody`).
- Added a `200` example listing two tiers with `points_expiration`.
- Clarified the `400` description for query validation or an invalid, expired, or mismatched cursor. Added examples for `invalid_query_params` (cursor pattern, `limit` bounds, unsupported or conflicting `order`), `invalid_or_expired_cursor`, and `cursor_and_query_mismatch`.
- Clarified the `404` description and added examples for an unknown tier structure (`not_found`, `resource_type` `tier_structure`) and a path id that does not match `lts_[a-f0-9]+`.

Verified and updated GET `/v2/loyalties/tier-structures/{tierStructureId}/activities`.

- Removed the documentation-in-progress badge. Linked loyalty activity events and Workflows in the operation description.
- Clarified cursor pagination: format `lcrsats_[a-f0-9]+`, and a cursor works only with the same tier structure, order, and filters as the request that returned it.
- Renamed the `200` response schema to `LoyaltiesTierStructuresActivitiesListResponseBody` (replacing `V2LoyaltiesTierStructuresActivitiesListResponseBody`).
- Added a `200` example listing tier structure activation and deactivation activities with `USER_PORTAL` and `API` sources.
- Clarified the `400` description for query validation or an invalid, expired, or mismatched cursor. Added examples for `invalid_query_params` (cursor pattern, `limit` bounds, unsupported or conflicting `order`), `invalid_or_expired_cursor`, and `cursor_and_query_mismatch`.
- Clarified the `404` description and added examples for an unknown tier structure (`not_found`, `resource_type` `tier_structure`) and a path id that does not match `lts_[a-f0-9]+`.

Updated shared tier response and loyalty activity schemas.

- Added required `points_expiration` on `Tier` and on `LoyaltyV2ActivityTier` (tier create, update, delete, and list events), using new response schemas `TierPointsExpiration` and nested `TierPointsExpirationRollingExpiration`, `TierPointsExpirationCalendarExpiration`, and `TierPointsExpirationSlidingExpiration`. Documented `if`/`then` rules matching tier write validation: nested objects follow `type`; rolling and sliding period maxima; calendar `day` limits by `month`; sliding `custom_activity_types` when `custom_activity` is `true`; rounding `value` for `END_OF_PARTICULAR_MONTH`.
- Merged `LoyaltyV2ActivityTierQualificationRules` into `TierQualificationRules` (same shape for API and events). Documented `POINTS` vs `POINTS_AND_SEGMENT` on the response schema.
- Replaced per-resource activity source schemas (`ProgramActivitySource`, `CardDefinitionActivitySource`, `EarningRuleActivitySource`, `TierStructureActivitySource`, `BenefitActivitySource`, `RewardActivitySource`, and their nested user or API key types) with shared `ActivitySource`, `ActivitySourceUser`, and `ActivitySourceApiKey` on program, card definition, earning rule, tier structure, benefit, reward, and card activities.
- On `TierStructureActivityData`, typed `program` as `LoyaltyV2Program` and `program_tier_structure` as `LoyaltyV2ActivityProgramTierStructure` for assignment and unassignment activities.

Removed DELETE `/v2/loyalties/tier-structures/{tierStructureId}/tiers/{tierId}` from `docs.json` as it is handled by POST `/v2/loyalties/tier-structures/{tierStructureId}/tiers/batch`.

Skipped verification of PUT `/v2/loyalties/tier-structures/{tierStructureId}/tiers/{tierId}` as it is handled by POST `/v2/loyalties/tier-structures/{tierStructureId}/tiers/batch`.

## 2026-11-24

Verified and updated POST `/v2/loyalties/tier-structures/{tierStructureId}/activate`.

- Removed the documentation-in-progress badge.
- Clarified the description: activation accepts only `DRAFT` or `INACTIVE`; `400` `invalid_state_transition` applies when the tier structure is already `ACTIVE`; `403` `tier_structure_assignments_limit_exceeded` when a program assigned to this tier structure already has another `DRAFT` or `ACTIVE` tier structure assigned.
- Renamed the success response schema to `LoyaltiesTierStructuresActivateResponseBody`.
- Added a `200` example for a `POINT_BALANCE` tier structure.
- Corrected the `400` description to invalid state transition. Added an example for activation from `ACTIVE`.
- Clarified the `403` description and added a `tier_structure_assignments_limit_exceeded` example.
- Added a `404` `not_found` example for an unknown tier structure id.

Updated `docs.json` navigation for Loyalty v2 draft endpoints and drafted activity events.

- Removed POST `/v2/loyalties/card-definitions/{cardDefinitionId}/draft`, POST `/v2/loyalties/tier-structures/{tierStructureId}/draft`, and POST `/v2/loyalties/rewards/{rewardId}/draft` from the API reference nav.
- Removed loyalty activity nav entries for drafted events on card definitions, earning rules, rewards, benefits, and tier structures.
- Updated the five `drafted.mdx` loyalty activity event pages (benefits, card definitions, earning rules, rewards, tier structures) under `documentation/api-reference/loyalty-activity/`. The intros no longer link to the draft REST endpoints; the copy states that resources were moved to draft in the dashboard.

## 2026-11-23

Documented Areas and Stores for product collections in the Product Collections API.

- Generalized `AccessSettings` and its `assign` / `unassign` field descriptions so the same schema covers campaigns, product collections, and other resource types when the feature is enabled for that type.
- Added `AccessSettingsProductCollectionAssignmentsList` and `AreaStoreProductCollectionAssignment`.
- Updated `ProductCollectionsItem` with `access_settings_assignments` and `readonly`. Create and update request bodies accept `access_settings` via `AccessSettings`.
- Removed `name` from the `required` array on `ProductCollectionsUpdateStaticRequestBody` so a static update can send `access_settings` only.
- Clarified on `ProductCollectionsList` that the list response does not include `access_settings_assignments` when the feature is enabled.
- Verified and updated GET `/v1/product-collections`.
  - Added a restricted-user visibility note in the operation description.
- Verified and updated POST `/v1/product-collections`.
  - Documented `access_settings.assign` when Areas and Stores is enabled for product collections, including restricted-user rules in a callout.
  - Added `400` with examples for validation errors, missing static products, and `invalid_payload` when a restricted user creates a collection without a remaining area or store assignment (`The product collection should contain at least one access settings assignment`).
- Verified and updated GET `/v1/product-collections/{productCollectionId}`.
  - Added restricted-user access rules in the description.
  - Added `403` `forbidden` when the collection is not accessible in the caller's context. Added a `200` example with `access_settings_assignments`.
- Verified and updated PUT `/v1/product-collections/{productCollectionId}`.
  - Documented updatable fields and `access_settings` for static and auto-update collections, with restricted-user read-only rules in a callout.
  - Added `403` `forbidden`. Extended `400` with a `resource_protected` example when the collection is read-only for the caller.
- Verified and updated DELETE `/v1/product-collections/{productCollectionId}`.
  - Documented that area and store assignments are deleted with the collection, with restricted-user rules in a callout.
  - Added `403` `forbidden`. Extended `400` with `resource_protected` for read-only collections.
- Verified and updated GET `/v1/product-collections/{productCollectionId}/products`.
  - Added `403` `forbidden` for restricted users without access to the collection.

## 2026-11-19

Verified and updated POST `/v2/loyalties/tier-structures` (Create tier structure).

- Corrected defaults in the description: omitted `expiration` is `NO_RETENTION`, omitted `downgrade` is `MULTI_LEVEL`, omitted `status` is `DRAFT`.
- Renamed the request schema to `LoyaltiesTierStructuresCreateRequestBody`. Added request and `200` examples for a minimal `POINT_BALANCE` create.
- Removed the `409` response; this operation does not return a conflict.
- Corrected the `400` description to body validation (`invalid_payload`) and optional `metadata_validation_failed` for the `vl_tier_structure` metadata schema. Added examples.
- Clarified `404`: missing `card_definition_id` or an unknown `custom_activity_types` custom event schema id. Added examples; the multi-schema case has no `resource_id`.
- Documented create request rules on shared tier-structure schemas: period `value` caps of 90 for `DAY`, 12 for `MONTH`, and 5 for `YEAR` on fixed-duration, sliding, and downgrade grace periods; sliding `period` is required and cannot be `null`; at least one of `earning_activity`, `spending_activity`, and `custom_activity` must be `true` (omitted flags default to `false`); `custom_activity_types` are custom event schema ids (`ms_…`); calendar `calendar_dates` must be unique; recurring calendar expiry is at the start of that day in the project timezone (`TierStructureExpirationCalendarDateUpsert`).

Verified and updated GET `/v2/loyalties/tier-structures/{tierStructureId}`.

- Renamed the response schema to `LoyaltiesTierStructuresGetResponseBody`.
- Removed the `400` and `409` responses; this operation has no body or query and does not return a conflict.
- Clarified `404`: the tier structure does not exist, is deleted, or the id does not match `lts_[a-f0-9]+`. Added examples for an unknown id and a pattern mismatch.
- Added a `200` example for a `POINT_BALANCE` tier structure with `point_earned` set to `null`.
- On shared schema `TierStructure`, documented that `point_balance` is `null` when `type` is `POINT_EARNED` and `point_earned` is `null` when `type` is `POINT_BALANCE` wherever `TierStructure` is returned.

Documented POST `/v2/loyalties/tier-structures/{tierStructureId}/tiers/batch`.

- Added request body `LoyaltiesTierStructuresTiersBatchRequestBody` (`TierBatchRequest`): optional `create`, `update`, and `remove` arrays, each up to 100 items, with at least one non-empty. `remove` is a unique list of tier ids. Create and update item schemas are `TierBatchCreateItem` and `TierBatchUpdateItem` (`id` required on update).
- Documented processing order (remove, then update, then create), `204` with no body on success, and tier structure `DRAFT` rules: full batch in `DRAFT`; outside `DRAFT`, `create` and `remove` are rejected and `update` accepts only `name` and `metadata`.
- Added tier-level `points_expiration` on batch create and update via `TierPointsExpirationUpsert` and nested upsert schemas. Overrides are allowed only while the tier structure is `DRAFT`; `INHERIT` follows the structure. Omit `points_expiration`, or send `null`, to store `INHERIT` on create or to keep the current value on update. Rolling period maxima are 90 for `DAY`, 12 for `MONTH`, and 5 for `YEAR`; sliding maxima are 90, 12, and 1; calendar `expiration_dates` allow 1–20 dates; sliding expiration requires at least one activity flag.
- Clarified post-batch rules: tier names must be unique in the structure; qualification point ranges must not overlap; a tier referenced by an earning rule or a reward cannot be removed.
- Added `400` examples for `invalid_payload`, `overlapping_tier`, and `resource_in_use` (`related_object_type` `earning_rule` or `reward`). Added `403` `tiers_per_tier_structure_limit_exceeded`. Added `404` examples for unknown `tier_structure`, a path id that does not match `lts_[a-f0-9]+`, unknown `tier`, and unknown `segment`.
- Added request examples for tier create-only and combined create, update, and remove. Linked tier structure tier activities in the operation description. Listed the endpoint in `docs.json`.

## 2026-11-18

Removed POST `/v2/loyalties/tier-structures/{tierStructureId}/tiers` from `docs.json`. It's going to be superseded by POST `/v2/loyalties/tier-structures/{tierStructureId}/tiers/batch` (to be documented).

Removed POST `/v2/loyalties/benefits/{benefitId}/draft` from `docs.json`. It's not to be shown for the time being.

Verified and updated DELETE `/v2/loyalties/benefits/{benefitId}`. Removed the documentation-in-progress badge.

- Corrected the `400` description. This operation has no body or query. The cause is a benefit that an earning rule uses (`resource_in_use`). Documented that `related_object_ids` ends with `"…"` when more earning rules reference the benefit.
- Clarified `404`: the benefit does not exist, is deleted, or the id does not match `lben_[a-f0-9]+`. Added a `Malformed benefit ID` example.
- Added a `200` example and a `400` `resource_in_use` example.
- Renamed the response schema to `LoyaltiesBenefitsDeleteResponseBody`.

## 2026-11-17

Verified and updated PUT `/v2/loyalties/benefits/{benefitId}`.

- Clarified that the body must include at least one of `name`, `type`, `points`, `points_proportional`, `material`, `digital`, or `stock`, and that this operation does not change `status`. In `DRAFT`, any of these fields may be sent. In `ACTIVE`, only `name`, `stock`, `points`, `points_proportional`, and `digital` are accepted.
- Documented immutable fields on an `ACTIVE` benefit: `points.card_definition_id`, `points_proportional.calculation_type`, `points_proportional.card_definition_id`, `digital.type`, and `digital.gift_vouchers.campaign_id`. `digital` cannot be sent for an `ACTIVE` `DISCOUNT_COUPONS` benefit. `type` and `material` are not accepted when the benefit is `ACTIVE`.
- Clarified that a `POINTS` or `POINTS_PROPORTIONAL` benefit requires an `ACTIVE` card definition on both `DRAFT` and `ACTIVE` updates (`423` `non_active_card_definition`), not only when the benefit is `ACTIVE`. An `ACTIVE` digital benefit cannot use a `DRAFT` campaign (`423` `non_active_campaign`).
- Corrected the `400` description (body validation and status rules, not query parameters). Added `400` examples for an empty body, an immutable property on an `ACTIVE` benefit, the `ACTIVE` allow-list violation, and `invalid_campaign_type`.
- Added `403` `forbidden` when a material product or SKU exists but is not accessible in the caller's context.
- Fixed `404` examples so they sit under `application/json`. Added `not_found` examples for product, SKU, and campaign. Clarified that a deleted benefit is not found.
- Removed the `409` response. Benefit names are not required to be unique within the project.
- Added request and `200` examples for updating an `ACTIVE` points benefit. Renamed the request schema to `LoyaltiesBenefitsUpdateRequestBody`.

Verified and updated POST `/v2/loyalties/benefits/{benefitId}/activate`. Removed the documentation-in-progress badge.

- Clarified that related-resource checks run before the status change. A `POINTS` benefit requires `points.card_definition_id` to be `ACTIVE` (`423` `non_active_card_definition`). A digital benefit cannot reference a `DRAFT` campaign (`423` `non_active_campaign`). A benefit that is not `DRAFT` returns `400` `invalid_state_transition` when those checks pass.
- Removed `non_existing_card_definition` and `resource_locked` from the description. A missing card definition is not a response of this operation. The card-definition check applies to `POINTS` and `points.card_definition_id`.
- Corrected the `400` description. This operation has no body and no query. The cause is a benefit that is not `DRAFT`.
- Clarified `404`: the benefit does not exist, is deleted, or the id does not match `lben_[a-f0-9]+`.
- Added a `200` example, a `400` `invalid_state_transition` example, `404` examples for an unknown id and a pattern mismatch, and `423` examples for `non_active_card_definition` and `non_active_campaign`.
- Renamed the response schema to `LoyaltiesBenefitsActivateResponseBody`.

Verified and updated GET `/v2/loyalties/benefits/{benefitId}/activities`. Removed the documentation-in-progress badge.

- Clarified that the cursor matches the filters, the order, and the benefit of the previous response. A cursor from another benefit, or a page whose filters or order changed, returns `400` `cursor_and_query_mismatch`.
- Corrected the `400` description. This operation has no body. The causes are query validation and cursor errors.
- Added `400` examples for a limit above 100 or below 1, an unsupported `order`, `created_at` together with `-created_at`, a cursor that does not match `^lcrsaben_[a-f0-9]+$`, `invalid_or_expired_cursor`, and `cursor_and_query_mismatch`.
- Clarified `404`: the benefit does not exist, is deleted, or the id does not match `lben_[a-f0-9]+`. Added examples for an unknown id and a pattern mismatch.
- Added a `200` example. Renamed the response schema to `LoyaltiesBenefitsActivitiesListResponseBody`.

Verified and updated GET `/v2/loyalties/benefits`.

- Corrected the `400` description. The list has no resource state, so the causes are query validation and cursor errors.
- Added `400` examples for a limit above 100 or below 1, an unsupported `order`, `created_at` together with `-created_at`, a cursor that does not match `^lcrsben_[a-f0-9]+$`, `invalid_or_expired_cursor`, and `cursor_and_query_mismatch`.

## 2026-11-16

Verified and updated GET `/v2/loyalties/earning-rules`.

- Clarified that rules with status `DELETED` are excluded from the list.
- Documented `order` allowed values (`-created_at`, `created_at`, `name`, `-name`), cursor expiry, and `400` errors `invalid_or_expired_cursor` and `cursor_and_query_mismatch` when filters or order change between pages.
- Named filterable fields on `filters`: `id`, `name`, `status`, and `created_at`. Tightened name and status filter descriptions on `LoyaltiesEarningRulesListRequestQuery`.
- Corrected the `400` description for query and cursor validation. Removed `404` and `409` responses.
- Added `400` examples for invalid cursor pattern (`^lcrsern_[a-f0-9]+$`), limit above 100 or below 1, unsupported or conflicting `order`, expired cursor, and cursor/query mismatch.
- Added `DELETED` to the `EarningRuleResponse.status` enum. The description notes that only the delete operation returns it. The enum is shared with other earning-rule responses.

Verified and updated DELETE `/v2/loyalties/earning-rules/{earningRuleId}`.

- Added `DELETED` to `EarningRuleResponse.status` so the `200` example validates.
- Added a `404` `not_found` example with `resource_id` and `resource_type`. Removed the `409` response, which the endpoint never returns.
- Replaced the `400` boilerplate description with the `resource_in_use` cause. Documented that `related_object_ids` ends with `"…"` when more programs reference the rule.
- Renamed the response schema to `LoyaltiesEarningRulesDeleteResponseBody`, because the formula name was free.

Verified and updated POST `/v2/loyalties/benefits`. Removed the documentation-in-progress badge.

- Clarified that exactly one of `points`, `points_proportional`, `material`, or `digital` is required, matching `type`. Omitted `status` creates the benefit as `DRAFT`. Omitted `stock`, or `stock: null`, stores unlimited stock.
- Clarified `card_definition_id`. The card definition must exist. It must be `ACTIVE` when creating with `status: ACTIVE`, or when an update sends the points object. A `DRAFT` create accepts a card definition that is not `ACTIVE`.
- Documented `400` `invalid_campaign_type` when a digital benefit's campaign type does not match `DISCOUNT_COUPONS` or `GIFT_VOUCHERS`, and `423` `non_active_campaign` when an `ACTIVE` create references a draft campaign.
- Corrected the inactive card definition error to `423` `non_active_card_definition`. Removed the `409` response. The name is not rejected as a duplicate.
- Added `403` `forbidden` when the product on a `SKU` material benefit is not accessible in the caller's context.
- Added request and `200` examples, plus `400`, `403`, `404`, and `423` examples. `404` covers a missing product, card definition, SKU, or campaign.
- Renamed the request schema to `LoyaltiesBenefitsCreateRequestBody`.
- Removed "unique within the project" from `Benefit.name`. Clarified `LoyaltyV2ActivityBenefitStockLimited.quantity`: on create it is the starting quantity, and each purchase decreases it by one.

## 2026-11-13

Documented `LOYALTY_POINTS` rewards that credit a `v2/loyalties` (loyalty hub) card from a referral tier.

- Added `LOYALTY_POINTS` on POST `/v1/rewards` and PUT `/v1/rewards/{rewardId}` (`parameters.loyalty_points`: `points`, `program_id`, `card_definition_id`, `on_missing_member`).
- Documented that a `LOYALTY_POINTS` reward can only be assigned to a referral tier: POST `/v1/rewards/{rewardId}/assignments` with `related_object_type` `referral_tier` (and `400` `invalid_related_to` when assigned to a campaign). Clarified the same restriction on POST `/v1/loyalties/{campaignId}/rewards`.
- Added `referrer_points_earned` and `referee_points_earned` on `CardDailyReportEntry` (GET `/v2/loyalties/programs/{programId}/members/{memberId}/cards/{cardId}/reports/daily`).
- Added `REFERRER_POINTS_EARNED` and `REFEREE_POINTS_EARNED` on `CardTransaction.type`.
- Added `referrer_earned` and `referee_earned` on `CardLifetimeBucketPoints` (member and card responses).

## 2026-11-12

Removed `updated_at` and `-updated_at` from the `order` enum on GET `/v1/validation-rules` (`ParameterOrderListValidationRules`). Sorting by `-updated_at` does not work as intended (lists validation rules without `updated_at` field first). This may be fixed in the future.

## 2026-11-10

Added GET `/v2/loyalties/programs/{programId}/reports/daily-tasks/daily`.

- Returns counts of nightly tasks the job has already finished: `points_expirations`, `points_activations`, `points_cancellations`, and `tier_recalculations`.
- Omits periods with no finished tasks. Pending points and scheduled activation or expiration dates are not included, and tasks finished before the report existed are not backfilled.
- `tier_recalculations` counts cards the nightly job recalculated that produced at least one tier transaction.
- Requires `start_date`, `end_date`, and `resolution` (`day`, `week`, `month`, `quarter`), with the same range caps as the other daily reports.
- Added `ProgramDailyTasksDailyReport` and `LoyaltiesProgramsReportsDailyTasksDailyListResponseBody`.
## 2026-11-09

- Verified and updated GET `/v2/loyalties/earning-rules/{earningRuleId}/activities`. Removed the documentation-in-progress badge.
  - Replaced the open `data` object with `EarningRuleActivityData`. Every activity includes an `earning_rule` snapshot. `vl.earning_rule.assigned` and `vl.earning_rule.unassigned` also include `program` and `program_earning_rule`. Other activity types omit those two fields. `status` is `DELETED` on `vl.earning_rule.deleted`.
  - Clarified that a deleted earning rule returns `404`, so its activities are not listed. `404` also covers an unknown id and an id that does not match `lern_[a-f0-9]+`.
  - Added `200`, `400`, and `404` examples. `200` covers an activated and updated rule, and an assigned rule. `400` covers limit, order, and cursor errors (`invalid_query_params`, `invalid_or_expired_cursor`, `cursor_and_query_mismatch`, `invalid_cursor`).
  - Renamed the list response schema to `LoyaltiesEarningRulesActivitiesListResponseBody`.
- Clarified `EarningRuleDateFilterConditions`. `$is`, `$more_than`, and `$less_than` count whole days before the current day. Used by GET `/v2/loyalties/earning-rules` and GET `/v2/loyalties/earning-rules/{earningRuleId}/activities`.
- Added a `200` example to POST `/v2/loyalties/earning-rules/{earningRuleId}/draft`.
- Removed the POST `/v2/loyalties/earning-rules/{earningRuleId}/draft` from `docs.json`.

## 2026-11-05

- Verified and updated POST `/v2/loyalties/earning-rules/{earningRuleId}/deactivate`. Removed the documentation-in-progress badge.
  - Corrected the `400` description. It is an invalid state transition (`invalid_state_transition`) when the earning rule is not `ACTIVE`, not request-body or query validation.
  - Added `200`, `400`, and `404` examples. `400` covers `DRAFT` and `INACTIVE`. `404` covers a missing or deleted earning rule and an id that does not match `lern_[a-f0-9]+`.
- Verified and updated POST `/v2/loyalties/earning-rules/{earningRuleId}/activate`.
  - Clarified that effect and tier rule checks run before the status check. A rule that is already `ACTIVE` can return `423`, `404`, or `400` before `invalid_state_transition`.
  - Corrected the `400` description. It is an invalid state transition (`invalid_state_transition`) or a stored effect or tier rule check (`invalid_points_expiration_override`, `invalid_benefit_calculation_type`, `invalid_tier_structure_relation`), not request-body or query validation.
  - Documented `423` `resource_locked` when an effect card definition or tier structure is not assigned to the earning rule's program, alongside `non_active_benefit`, `non_active_card_definition`, and `non_active_tier_structure`.
  - Added `400`, `404`, and `423` examples. `404` covers a missing or deleted earning rule, an id that does not match `lern_[a-f0-9]+`, a missing benefit, card definition, tier, or tier structure, and a missing segment on a `customer.segment.entered` rule.
- Verified and updated PUT `/v2/loyalties/earning-rules/{earningRuleId}`. Removed the documentation-in-progress badge.
  - Replaced `409` with `423`. On an `ACTIVE` rule, the earnings that will be stored are checked for a non-active benefit (`non_active_benefit`), card definition (`non_active_card_definition`), or tier structure (`non_active_tier_structure`), and for an effect card definition or tier structure that is not assigned to the earning rule's program (`resource_locked`). `DRAFT` and `INACTIVE` do not return these errors. The check includes stored earnings when the request omits `earnings`.
  - Clarified that each field is optional and the body must include at least one field. `status` is rejected with `400`. `ACTIVE` and `INACTIVE` rules can change `name`, `earnings`, `error`, `validity_hours`, `start_date`, `end_date`, `trigger_limits`, `earning_limits`, and `metadata`. A `DRAFT` rule can also change `trigger`.
  - Clarified that `earnings` replaces the list. An item `id` that matches a stored `lernei_` id replaces that item. An omitted `id`, or an `id` that is not on this rule, creates an item. Items left out of the array are removed.
  - Clarified `EarningRuleEarningUpdate`. `effects` is required. Omitted `name` and `rules` are not kept. Omitted or `null` `tier_rules` uses `{ "type": "NO_REQUIREMENTS" }`.
  - Clarified shared request fields on update. An omitted `start_date` or `end_date` keeps the stored value. A calendar date is stored as midnight UTC. Omit `error` or set it to `null` to keep the stored error. Omit `metadata` to keep stored keys, set `null` to clear them, or send an object to merge those keys.
  - Added `200`, `400`, `404`, and `423` examples. `400` covers an empty body, a field the status does not allow, `start_date` not before `end_date`, invalid validity hours, rules, tier relation, benefit calculation type, points expiration override, and metadata. `404` covers a missing or deleted earning rule, an id that does not match `lern_[a-f0-9]+`, and a missing benefit, card definition, tier, or tier structure.
- Documented the Loyalty activity recorded by each `/v2/loyalties` operation. A successful write names the `vl.*` activity and links its page. Reads, lists, reports, and point and purchase calls record no activity.

## 2026-10-22

- Verified and updated POST `/v2/loyalties/earning-rules`. Removed the documentation-in-progress badge.
  - Added optional `earning_limits`. Omit the field or set it to `null` to store no global limit. The response always returns `earning_limits`.
  - Clarified that omitted or `null` `validity_hours` and `trigger_limits` use the any-time and no-limit defaults. Responses always return those objects.
  - Documented that an `ACTIVE` rule with trigger `customer.segment.entered` activates a passive segment.
  - Replaced `409` with `423` when `status` is `ACTIVE` and an effect or tier rule points at a non-active benefit (`non_active_benefit`), card definition (`non_active_card_definition`), or tier structure (`non_active_tier_structure`).
  - Added `200`, `400`, `404`, and `423` examples. `400` is request-body validation. `404` is a missing custom event schema, segment, card definition, benefit, tier, or tier structure.
  - Limited each earning to 1–10 effects on `EarningRuleEarningBase`, also used by PUT `/v2/loyalties/earning-rules/{earningRuleId}`.
  - Clarified on shared request fields that `start_date` must be earlier than `end_date` when both are set, `metadata` `null` is stored as an empty object, and omitted or `null` `tier_rules` use `{ "type": "NO_REQUIREMENTS" }`.
  - Clarified that effect `points_expiration.type` must be `NO_EXPIRATION` or match the card definition.

## 2026-10-21

Verified GET `/v2/loyalties/memberships/{customerId}`.
- Clarified the difference for different `identification_type`.

Updated DELETE `/v1/vouchers/{code}/sessions/{sessionKey}`.

- Clarified that the call unlocks only the voucher in the path when several redeemables share the same session key.
- Documented that a session-released event is created only for that voucher and only when a lock was removed.
- Clarified that a repeat call still returns `204` without a new session-released event when no lock remains for that voucher.
- Updated the Dashboard note: redeemable **Validations** → **Release session** matches this endpoint; **Redemptions** → **Sessions** unlocks every redeemable still holding the key.

## 2026-10-15

- Added a `filters` query parameter to GET `/v1/customers`. Filters use advanced field conditions (`deepObject`).
- Documented `loyalty_memberships` on customer responses (`CustomerLoyaltyMembership` and related member, card, and tier schemas).
  - Lists only existing `ACTIVE` memberships. `null` when none are stored.
  - Absent or `null` for `v1/orders`, `v1/publications`, and related events.
  - Member `status` on that nested shape is always `ACTIVE`.

## 2026-10-14

Shared copied Loyalty v2 schemas. Repeated fields now live on one schema, and each operation keeps its own description. Documented request and response fields stay in place.

- Kept distinct activity id patterns on card and member schemas instead of forcing a shared activity id shape.
- Unified Loyalty v2 operation descriptions after the schema share.

- Pointed duplicate objects at a shared body with `allOf`. `Card` and `CardSimple` use `CardBase`. Pending and expiring point buckets use `CardBucketBase`. `Membership` and `MembershipWithoutTierProgress` use `MembershipBase`. Reward-purchase and order-payment transactions use `MemberCardTransactionBase`. `BenefitTransaction` uses `MemberTransactionBase`. Earning-rule create and update requests use `EarningRuleRequestBase`. `Tier` and `TierStructure` use `TierMetadataBase`.
- Pointed spending, rewards-spendings, and points-earnings report `card_definition_id` filters at `ReportCardDefinitionIdFilterConditions`. Removed `SpendingReportFilterCardDefinitionIdConditions` and `PointsEarningsReportFilterCardDefinitionIdConditions`. The shared description says "card definition IDs".
- Pointed earning-rules and points-earnings report `earning_rule_id` filters at `EarningRuleIdFilterConditions`. Removed `EarningRulesReportFilterEarningRuleIdConditions` and `PointsEarningsReportFilterEarningRuleIdConditions`.
- Pointed pending-points, expiring-points, and card-transactions list queries at `CardDefinitionIdFilterConditions`. Pending-points and expiring-points queries use it through `CardPointsListQuery`.
- Pointed pending fixed-date and calendar expiration date inputs at `CardDefinitionCalendarDateInput`.
- Fixed `LoyaltiesProgramsMembersTiersTransactionsListRequestQueryCardDefinitionId` so the description says "card definition IDs".

## 2026-10-13

- Documented GET `/v2/loyalties/programs/{programId}/reports/members/daily`. Summary: "List program members daily reports".
  - Required `date`, `members_joined`, `members_deactivated`, `members_deleted`, `cards`, and `object` on each row. Required `data` and `object` on the response.
  - `members_deactivated` decreases by 1 when a member is activated again. `cards` decreases by 1 when a card is unassigned.
  - `date` is the start of the truncated period (`week` starts on Monday). Periods without recorded activity are omitted.
  - Documented `start_date` and `end_date` as inclusive, with `start_date` before `end_date`. The range limit is 90 days, 12 weeks, 12 months, or 4 quarters.
  - Pointed the 200 body at `LoyaltiesProgramsReportsMembersDailyListResponseBody`.
  - Added `400` examples for invalid query parameters, a date range past the resolution limit, and `start_date` not before `end_date`.
  - Added `404` examples for a missing program, including an id that does not match the pattern.
- Documented GET `/v2/loyalties/programs/{programId}/reports/members/summary`. Summary: "List program members summary reports".
  - Required `id`, `members_joined`, `members_deactivated`, `members_deleted`, `cards`, and `object` on each row. `id` uses the `lpmrs_` prefix. One row when activity was recorded.
  - The counters follow the same rules as the members daily report.
  - `limit` and `order` are not query parameters.
  - Pointed the 200 body at `LoyaltiesProgramsReportsMembersSummaryListResponseBody`.
  - Added a `400` example for `limit`, which is not a query parameter, and `404` examples for a missing program, including an id that does not match the pattern.
- Documented GET `/v2/loyalties/programs/{programId}/reports/rewards/daily`. Summary: "List program rewards daily reports".
  - Required `date`, `reward_id`, `success_count`, `failures_count`, `failures_breakdown`, and `object` on each row. Required `data` and `object` on the response.
  - `failures_breakdown` is always an empty object. `success_count` counts approved purchases. `failures_count` counts failed attempts.
  - `date` is the start of the truncated period (`week` starts on Monday). Periods without recorded purchases are omitted.
  - Documented `start_date` and `end_date` as inclusive, with `start_date` before `end_date`. The range limit is 90 days, 12 weeks, 12 months, or 4 quarters.
  - Pointed the 200 body at `LoyaltiesProgramsReportsRewardsDailyListResponseBody`.
  - Added `400` examples for invalid query parameters, a date range past the resolution limit, and `start_date` not before `end_date`.
  - Added `404` examples for a missing program, including an id that does not match the pattern.
- Documented GET `/v2/loyalties/programs/{programId}/reports/rewards/summary`. Summary: "List program rewards summary reports".
  - Required `id`, `reward_id`, `success_count`, `failures_count`, `failures_breakdown`, and `object` on each row. `id` uses the `lprrs_` prefix. One row per reward with a recorded purchase attempt.
  - `failures_breakdown` counts failed attempts by reason, including `COOLDOWN`, `FREQUENCY`, and processor rejection reasons. Empty when no failures were recorded.
  - Returns at most 100 rows, ordered by `id` descending. `limit` and `order` are not query parameters.
  - Pointed the 200 body at `LoyaltiesProgramsReportsRewardsSummaryListResponseBody`.
  - Added a `400` example for an invalid `reward_id`, and `404` examples for a missing program, including an id that does not match the pattern.
- Documented GET `/v2/loyalties/programs/{programId}/reports/rewards/spendings/daily`. Summary: "List program rewards spendings daily reports".
  - Required `date`, `reward_id`, `cost_id`, `spending_id`, `card_definition_id`, `success_count`, `points`, and `object` on each row.
  - Counts only approved point spends. A row covers one reward, cost, spending, card definition, and period. Periods without an approved point spend are omitted.
  - `success_count` counts those spends. `points` totals the points spent.
  - Same inclusive date range and resolution limits as the rewards daily report.
  - Pointed the 200 body at `LoyaltiesProgramsReportsRewardsSpendingsDailyListResponseBody`.
  - Added the same `400` and `404` examples as the rewards daily report.
- Documented GET `/v2/loyalties/programs/{programId}/reports/rewards/spendings/summary`. Summary: "List program rewards spendings summary reports".
  - Required `id`, `reward_id`, `cost_id`, `spending_id`, `card_definition_id`, `success_count`, `points`, and `object` on each row. `id` uses the `lprss_` prefix.
  - Counts only approved point spends. One row per reward, cost, spending, and card definition.
  - Returns at most 100 rows, ordered by `id` descending. `limit` and `order` are not query parameters.
  - Pointed the 200 body at `LoyaltiesProgramsReportsRewardsSpendingsSummaryListResponseBody`.
  - Added a `400` example for an invalid `reward_id`, and `404` examples for a missing program, including an id that does not match the pattern.
- Verified and updated GET `/v2/loyalties/programs/{programId}/reports/tiers/daily`.
  - Removed the documentation-in-progress badge.
  - Renamed the operation to `listProgramTiersDailyReports` (**List program tiers daily reports**).
  - Pointed the 200 body at `V2LoyaltiesProgramsReportsTiersDailyListResponseBody`.
  - Required `date`, `tier_structure_id`, `tier_id`, `joins`, `upgrades`, `downgrades`, `lefts`, `prolongs`, and `object` on each row. `data` and `object` are required on the result.
  - `date` is the start of the period on the project-local calendar. For `week` it is Monday, for `month` the first day, and for `quarter` the quarter start. Periods without recorded movement are omitted.
  - `start_date` must be before `end_date`. Both dates are inclusive.
  - `prolongs` counts expiration-date changes for members who stayed on the tier.
  - Corrected `400` to query validation or `start_date` not before `end_date`. Added examples for missing or invalid query parameters, range limits for `day`, `week`, `month`, and `quarter`, and `invalid_payload`.
  - `404` is a missing program. Added examples for an unknown program and an id that does not match the pattern.
- Verified and updated GET `/v2/loyalties/programs/{programId}/reports/tiers/summary`.
  - Removed the documentation-in-progress badge.
  - Renamed the operation to `listProgramTiersSummaryReports` (**List program tiers summary reports**).
  - Pointed the 200 body at `V2LoyaltiesProgramsReportsTiersSummaryListResponseBody`.
  - Required `id`, `tier_structure_id`, `tier_id`, `joins`, `upgrades`, `downgrades`, `lefts`, `prolongs`, and `object` on each row. `data` and `object` are required on the result.
  - Returns at most 100 rows, ordered by `id` descending. `limit` and `order` are not query parameters.
  - `prolongs` counts expiration-date changes for members who stayed on the tier.
  - `filters.junction` is `AND` or `OR` and defaults to `AND`.
  - Added `400` examples for an invalid `tier_structure_id` or `tier_id`, and `404` examples for a missing program and an id that does not match the pattern.
- Verified and updated GET `/v2/loyalties/programs/{programId}/reports/earning-rules/daily`. Renamed the summary to "List program earning-rules daily reports".
  - Removed the documentation-in-progress badge.
  - Required `date`, `earning_rule_id`, `success_count`, `failures_count`, `failures_breakdown`, and `object` on each row. Required `data` and `object` on the response.
  - `failures_breakdown` is always an empty object, even when `failures_count` is above zero. Periods without activity are omitted.
  - `date` is the start of the truncated period (`week` starts on Monday). `start_date` and `end_date` are inclusive, with `start_date` before `end_date`. The range limit is 90 days, 12 weeks, 12 months, or 4 quarters.
  - Pointed the 200 body at `V2LoyaltiesProgramsReportsEarningRulesDailyListResponseBody`.
  - Added `400` examples for invalid query parameters, a date range past the resolution limit, and `start_date` not before `end_date` (`invalid_payload`).
  - Added `404` examples for a missing program, including an id that does not match the pattern.
- Verified and updated GET `/v2/loyalties/programs/{programId}/reports/earning-rules/summary`. Renamed the summary to "List program earning-rules summary reports".
  - Removed the documentation-in-progress badge.
  - Required `id`, `earning_rule_id`, `success_count`, `failures_count`, `failures_breakdown`, and `object` on each row. `id` uses the `lpers_` prefix. Required `data` and `object` on the response.
  - `EarningRulesReportFailuresBreakdown` counts `COOLDOWN` and `FREQUENCY`. Either key may be absent. A present key is `0` when that reason has no failures. The object is empty when no failure counts are stored yet.
  - Returns at most 100 rows, ordered by `id` descending. `limit` and `order` are not query parameters. A filter that matches no rows returns an empty `data` array.
  - Pointed the 200 body at `V2LoyaltiesProgramsReportsEarningRulesSummaryListResponseBody`.
  - Added a `400` example for an invalid `earning_rule_id`, and `404` examples for a missing program, including an id that does not match the pattern.

## 2026-10-12

- Verified and updated GET `/v2/loyalties/earning-rules/{earningRuleId}`.
  - Added `earning_limits` on `EarningRuleResponse`. The response requires the stored fields, including `earning_limits`.
  - Pointed the 200 body at `V2LoyaltiesEarningRulesGetResponseBody`.
  - Removed `400` and `409`. A missing earning rule returns `404`.
- Verified and updated GET `/v2/loyalties/programs/{programId}/tier-structures`.
  - Required `tier_structure_id`, `created_at`, and `object` on each row.
  - Pointed the 200 body at `V2LoyaltiesProgramsTierStructuresListResponseBody`.
  - Removed `409`. Added `400` examples for cursor, limit, and order errors, and `404` examples for a missing program and an id that does not match the pattern.
- Verified and updated GET `/v2/loyalties/programs/{programId}/rewards`.
  - Required `reward_id`, `stock`, `redeemed`, `created_at`, `updated_at`, and `object` on each row.
  - `stock.limited` is present for limited stock and omitted for unlimited stock.
  - Pointed the 200 body at `LoyaltiesProgramsRewardsListResponseBody`.
  - Removed `409`. Added the same `400` and `404` examples as the tier-structure list.
- Verified and updated GET `/v2/loyalties/benefits/{benefitId}`.
  - Required `stock` and `updated_at`.
  - Clarified fields that requests may omit or set to `null` and that responses omit, including `BenefitStock.limited` when `type` is `UNLIMITED`.
  - Pointed the 200 body at `V2LoyaltiesBenefitsGetResponseBody`.
  - Removed `400` and `409`. Added a `404` example for a missing benefit.
- Verified and updated GET `/v2/loyalties/rewards/{rewardId}`.
  - Required `start_date`, `end_date`, and `updated_at` on `RewardResponse`.
  - Added optional `name` on `RewardCostResponse` and required `tier_rules`.
  - `fixed_cooldown` is present when `type` is `FIXED_COOLDOWN` and omitted when `type` is `NO_COOLDOWN`.
  - Pointed the 200 body at `V2LoyaltiesRewardsGetResponseBody`.
  - Removed `400` and `409`. Added `404` examples for a missing reward and an id that does not match the pattern.
- Unified the request and response schemas for a material product, a material SKU, discount coupons, and refunds: `LoyaltyV2ActivityRewardMaterialProduct`, `LoyaltyV2ActivityRewardMaterialSKU`, `LoyaltyV2ActivityRewardDigitalDiscountCoupons`, and `LoyaltyV2ActivityRewardRefunds`.
- Removed `custom_activity`, `custom_activity_types`, and `spending_activity` from `EarningRuleEffectPointsExpirationSlidingExpiration`.
- Updated GET `/v2/loyalties/programs/{programId}/members/{memberId}/cards/{cardId}/reports/daily`.
  - Added a `400` example for an invalid `end_date`.
  - Added `404` examples when the program, member, or card id does not match the id pattern.
- Verified and updated GET `/v2/loyalties/programs/{programId}/members/{memberId}/earning-rules/{earningRuleId}/reports/daily`.
  - Removed the documentation-in-progress badge.
  - Required `date`, `count`, and `object` on each row. `count` is the number of successful earning-rule triggers. A trigger rejected by its limit check is not included.
  - Documented `start_date` and `end_date` as inclusive.
  - Pointed the 200 body at `V2LoyaltiesProgramsMembersEarningRulesReportsDailyListResponseBody`.
  - Added `400` examples for invalid query parameters and for `start_date` not before `end_date`.
  - Added `404` examples for a missing program, member, or earning rule, including ids that do not match the pattern. A missing or unassigned earning rule uses `resource_type` `earning_rule`.
  - Renamed the summary to "List member earning-rule daily reports".
- Verified and updated GET `/v2/loyalties/programs/{programId}/reports/points-earnings/daily`. Renamed the summary to "List program points-earnings daily reports".
  - Removed the documentation-in-progress badge.
  - Required `date`, `earning_rule_id`, `earning_item_id`, `card_definition_id`, `success_count`, `points`, `pending_points`, and `object` on each row. Required `data` and `object` on the response.
  - `points` sums points credited immediately. `pending_points` sums pending points added. Activating or canceling pending points does not change these totals. `success_count` counts operations that credited points or added pending points.
  - `date` is the start of the truncated period (`week` starts on Monday). Periods without activity are omitted. `earning_item_id` uses the `lernei_` prefix.
  - Documented `start_date` and `end_date` as inclusive, with `start_date` before `end_date`. The range limit is 90 days, 12 weeks, 12 months, or 4 quarters.
  - `filters` may be omitted or set to `null`. `junction` is `AND` or `OR` and defaults to `AND`.
  - Pointed the 200 body at `V2LoyaltiesProgramsReportsPointsEarningsDailyListResponseBody`.
  - Added `400` examples for invalid query parameters, a date range past the resolution limit, and `start_date` not before `end_date`.
  - Added `404` examples for a missing program, including an id that does not match the pattern.
- Verified and updated GET `/v2/loyalties/programs/{programId}/reports/points-earnings/summary`. Renamed the summary to "List program points-earnings summary reports".
  - Removed the documentation-in-progress badge.
  - Required `id`, `earning_rule_id`, `earning_item_id`, `card_definition_id`, `success_count`, `points`, `pending_points`, and `object` on each row. `id` uses the `lppes_` prefix. Required `data` and `object` on the response.
  - `points` and `pending_points` follow the same rules as the daily report.
  - Returns at most 100 rows, ordered by `id` descending. `limit` and `order` are not query parameters. A filter that matches no rows returns an empty `data` array.
  - `filters` may be omitted or set to `null`.
  - Pointed the 200 body at `V2LoyaltiesProgramsReportsPointsEarningsSummaryListResponseBody`.
  - Added a `400` example for an invalid `earning_rule_id`, and `404` examples for a missing program, including an id that does not match the pattern.

## 2026-10-08

- Marked unused validation rule names as deprecated in the `name` list on `ValidationRuleRules`, `ValidationRuleRules01`, `ValidationRuleRules02`, `ValidationRuleRules03`, `WebhookValidationRuleRules`, `WebhookValidationRuleRules01`, `WebhookValidationRuleRules02`, and `WebhookValidationRuleRules03`.
  - `order.items.metadata_any` and `order.items.metadata_each`.
  - `product.id`, `product.price`, `product.quantity`, `product.discount_applicable`, `product.metadata`, `product.metadata.aggregated_quantity`, `product.metadata.aggregated_amount`, `product.metadata.discount_applicable`, and `product.metadata.match_all`.
  - `sku.id`, `sku.price`, `sku.quantity`, and `sku.discount_applicable`.
- Clarified `total` on `CustomerRedeemablesList` and `RedeemableHoldersList` as the number of results returned on this page.

## 2026-10-07

- Published `reference/OpenAPI.json` as OpenAPI 3.1.0. Nullable fields use a `null` type (`type` array, or `anyOf` of a schema and `null`) instead of `nullable: true`.
- Moved webhook operations from `reference/OpenAPIWebhooks.json` into `reference/OpenAPI.json` and removed the separate file. Webhook payload schemas that match API objects now reference those shared schemas.
- Documented `parameters` on `SimpleReferralTier`: `event_type`, `segment.id`, `custom_event.id`, and `distribution.id`.

## 2026-09-28

- Corrected the Loyalty tier transaction webhook examples for events that keep the member in the same tier. The current tier stays on the member's tier record and is not copied onto the transaction.
  - `EXPIRATION_CHANGED`: `transaction.tier_id`, `details.tier_to`, and `details.start_at` are `null`.
  - `EVALUATION_REFRESHED`: `transaction.tier_id` and `details.tier_to` are `null`. `details.start_at` was already `null`.

## 2026-09-23

- Documented Workflows webhook callouts. `data.trigger` is always the Loyalty transaction or Loyalty activity that started the workflow. `source.id` is the workflow definition ID, and `source.workflow` identifies the run.

## 2026-09-18

Removed PUT `/v2/loyalties/tier-structures/{tierStructureId}/tiers/{tierId}` from `docs.json`. This endpoint may be removed, so it has to be hidden from the public documentation.

## 2026-09-17

Documented product and SKU CSV exports.

- Updated POST `/v1/exports`.
  - Added `product` and `sku` as `exported_object` types, with `ExportProductBase` / `ExportSkuBase` request schemas, field and filter enums, and create examples.
  - Added `ExportProductScheduled` / `ExportSkuScheduled` to the 200 body.
  - Updated the default-fields table, Products and SKUs field tables, and the `400` `invalid_payload` example to include `voucher_transactions`, `product`, and `sku`.
- Updated GET `/v1/exports` to list `product` and `sku` among exported object types and include them in the list example.
- Updated GET `/v1/exports/{exportId}` with `ExportProduct` / `ExportSku` on the 200 body and get examples.

## 2026-09-14

- Documented the Error Message Library on validation-rule `error`.
  - Added `ValidationRuleError` with `mode` (`MESSAGES`, `LIBRARY`), per-language `messages`, `library.key`, and the legacy `message` field.
  - Added `ValidationRuleErrorLibrary`.
  - Pointed `error` on `ValidationRuleBase`, rule maps, and unsupported bundle rules at `ValidationRuleError`. The API resolves the object to `{ message }` at validation or redemption time using `options.language`.
- Added `options.language` to POST `/v1/validations` (`ValidationsValidateRequestBody`) and POST `/v1/redemptions` (`RedemptionsRedeemRequestBody`). Falls back to the library default language; omits the custom error when no message can be resolved.
- Clarified resolved `error.message` on `Error`, `e_error`, and `e_error_expanded`.
- Updated DELETE `/v1/customers/{customerId}`.
  - Clarified that the customer is permanently deleted and that a new customer with the same `source_id` can be created.
  - Documented that this method does not remove all related data, including personal data, from Voucherify databases.
  - Pointed GDPR right-to-be-forgotten to POST `/v1/customers/{customerId}/permanent-deletion` and [Delete people data](/manage/team-settings#delete-people-data) in Team settings.
- Updated POST `/v1/customers/{customerId}/permanent-deletion`.
  - Replaced “consumer data” with “customer data”.
  - Clarified that the method makes the customer profile forgotten by Voucherify as per the GDPR.


## 2026-09-09

- Documented the remaining Loyalty v2 transaction events available to Workflows webhook callouts:
  - Order: `PAY_WITH_POINTS`.
  - Tier: `UPGRADED`, `DOWNGRADED`, `JOINED`, `LEFT`, `EXPIRATION_CHANGED`, and `EVALUATION_REFRESHED`.
  - Reward: `PURCHASE` and `REFUND`.
  - Benefit: `FULFILLMENT`.
- Documented Loyalty v2 program activity events available to Workflows webhook callouts:
  - `vl.program.created`, `vl.program.updated`, `vl.program.deleted`, `vl.program.activated`, and `vl.program.deactivated`.
  - `vl.program.card_definition.assigned` and `vl.program.card_definition.unassigned`.
  - `vl.program.earning_rule.assigned` and `vl.program.earning_rule.unassigned`.
  - `vl.program.reward.assigned`, `vl.program.reward.unassigned`, and `vl.program.reward.updated`.
  - `vl.program.tier_structure.assigned` and `vl.program.tier_structure.unassigned`.
- Documented Loyalty v2 card definition activity events available to Workflows webhook callouts:
  - `vl.card_definition.created`, `vl.card_definition.updated`, `vl.card_definition.deleted`, `vl.card_definition.activated`, and `vl.card_definition.drafted`.
  - `vl.card_definition.assigned` and `vl.card_definition.unassigned`.
- Documented Loyalty v2 earning rule activity events available to Workflows webhook callouts:
  - `vl.earning_rule.created`, `vl.earning_rule.updated`, `vl.earning_rule.deleted`, `vl.earning_rule.activated`, `vl.earning_rule.deactivated`, and `vl.earning_rule.drafted`.
  - `vl.earning_rule.assigned` and `vl.earning_rule.unassigned`.
- Documented Loyalty v2 benefit activity events available to Workflows webhook callouts:
  - `vl.benefit.created`, `vl.benefit.updated`, `vl.benefit.deleted`, `vl.benefit.activated`, and `vl.benefit.drafted`.
- Documented Loyalty v2 tier structure activity events available to Workflows webhook callouts:
  - `vl.tier_structure.created`, `vl.tier_structure.updated`, `vl.tier_structure.deleted`, `vl.tier_structure.activated`, `vl.tier_structure.deactivated`, and `vl.tier_structure.drafted`.
  - `vl.tier_structure.assigned` and `vl.tier_structure.unassigned`.
  - `vl.tier_structure.tier.created`, `vl.tier_structure.tier.updated`, and `vl.tier_structure.tier.deleted`.
- Documented Loyalty v2 card activity events available to Workflows webhook callouts:
  - `vl.card.created`, `vl.card.assigned`, and `vl.card.unassigned`.
  - `vl.card.code_generation.succeeded` and `vl.card.code_generation.failed`.
- Removed POST `/v2/loyalties/tier-structures/{tierStructureId}/deactivate` from `docs.json`. This endpoint may be removed, so it has to be hidden from the public documentation.

## 2026-09-08

- Documented the remaining Loyalty v2 card transaction events available to Workflows webhook callouts.

## 2026-09-07

- Documented the remaining Loyalty v2 member activity events available to Workflows webhook callouts:
  - `vl.member.updated`, `vl.member.deleted`, `vl.member.activated`, and `vl.member.deactivated`.
  - `vl.member.card.assigned` and `vl.member.card.unassigned`.

## 2026-09-03

Add warning to DELETE `/v1/product-collections/{productCollectionId}`.

## 2026-09-02

- Verified and updated POST `/v2/loyalties/programs/{programId}/members/{memberId}/activate`.
  - Clarified that the 200 body is the member without cards and that `status` is always `ACTIVE`.
  - Corrected the `400` description to invalid state transition (`invalid_state_transition`) instead of a validation error.
  - Rewrote `programId` / `memberId` parameter descriptions and shared `Member` field descriptions (verb-first, required vs format, status enum).
- Verified and updated POST `/v2/loyalties/programs/{programId}/members/{memberId}/deactivate`.
  - Pointed the 200 body at `LoyaltiesProgramsMembersDeactivateResponseBody` and constrained success `status` to `INACTIVE`.
  - Clarified that the 200 body is the member without cards.
  - Documented `400` (`invalid_state_transition`) when the member cannot be deactivated from its current status.
  - Rewrote `programId` / `memberId` parameter descriptions (identifier format, not implied required-validation).
- Verified and updated DELETE `/v2/loyalties/programs/{programId}/members/{memberId}`.
  - Added `LoyaltiesProgramsMembersDeleteResponseBody` schema (`Member` via `allOf`).
  - Clarified soft-delete: sets `status` to `DELETED`, unassigns the member's loyalty cards in the program, and returns the member without a `cards` array.
  - Documented the `vl.member.deleted` activity and `404` when the program or member does not exist, including when the member is already deleted.
  - Added a 200 example. Removed unused `400` and `409` responses.
- Verified and updated POST `/v2/loyalties/programs/{programId}/rewards/purchases/{rewardTransactionId}/refund`.
  - Renamed `RewardPurchaseRefundRequest` / `RewardPurchaseRefundResponse` to `LoyaltiesProgramsRewardsPurchasesRefundRequestBody` / `LoyaltiesProgramsRewardsPurchasesRefundResponseBody`.
  - Documented `202` (refund accepted before card balance changes), `POINTS_RETURNED` on the source card, new expiration for returned points, and `POINTS_PURCHASE_REVERSED` for `LOYALTY_CARD_POINTS` rewards.
  - Documented optional `policies.refund` (`DEFAULT`, `ALLOW`) and `policies.stock` (`DEFAULT`, `WRITE_OFF`), including `400` validation examples.
  - Replaced `409` with `423` lock cases (`non_active_program`, `program_outside_validity_window`, `non_purchase_reward_transaction`, `non_approved_reward_transaction`, `reward_refund_policy_does_not_allow_refunds`). Clarified `404` for a missing program or reward transaction.

## 2026-09-01

- Verified and updated GET `/v2/loyalties/programs/{programId}/members`.
  - Corrected `DateFilter` `$is`, `$more_than`, and `$less_than` to non-negative integer strings (`pattern: ^[0-9]+$`) instead of date-time or unconstrained strings.
  - Marked `expires_at` as required on `ListCursor`.
- Verified and updated POST `/v2/loyalties/programs/{programId}/members/{memberId}/cards/{cardId}/expiring-points/{bucketId}/expire`.
  - Added `LoyaltiesProgramsMembersCardsExpiringPointsExpireResponseBody` schema.
  - Documented `423` lock cases (inactive program or member, program outside its validity window, points expiration not enabled, bucket not `ACTIVE`, or bucket expiration date in the past).
  - Clarified `CardTransaction` `type` and `details` for `ADMIN_POINTS_EXPIRATION` (manually expired point bucket).
- Verified and updated GET `/v2/loyalties/programs/{programId}/members/{memberId}/benefits/transactions`.
  - Added `LoyaltiesProgramsMembersBenefitsTransactionsListResponseBody`, `LoyaltiesProgramsMembersBenefitsTransactionsListRequestQuery`, `LoyaltiesProgramsMembersBenefitsTransactionsListRequestQueryBenefitId`, and `BenefitTransactionDetailsMetadata` schemas.
  - Expanded `BenefitTransactionDetails` (fulfillment `result` for `MATERIAL` and `DIGITAL`) and `BenefitTransactionRejection` (trigger-limit cooldown and frequency details).
- Renamed Loyalty v2 list query-parameter schemas from `*Filters` / `*Filter*` to `*RequestQuery*` (path + action + request query).

## 2026-08-28

Verified and updated GET `/v2/loyalties/programs/{programId}/members/{memberId}/cards/{cardId}/expiring-points`.

## 2026-08-26

Typed `exchange_ratio` as `number` (was `integer` on redemption/reward nested `coin` objects, and `string` on create/update Pay with Points reward request bodies). The API returns fractional values such as `0.01`.

## 2026-08-10

Published Loyalty v2 API reference overview pages:

- `loyalty-v2-api-overview.mdx`
- `loyalty-v2-members-overview.mdx`
- `loyalty-v2-examine-overview.mdx`
- `loyalty-v2-reports-overview.mdx`
- `loyalty-v2-card-definitions-overview.mdx`
- `loyalty-v2-programs-overview.mdx`
- `loyalty-v2-earning-rules-overview.mdx`
- `loyalty-v2-tier-structures-overview.mdx`
- `loyalty-v2-benefits-overview.mdx`
- `loyalty-v2-rewards-overview.mdx`
- `introduction-to-legacy-loyalty.mdx`

## 2026-07-21

Deprecated all `v1/loyalties` methods

## 2026-07-17

Changed ReadMe callouts to Mintlify ones in the `OpenAPI.json` file.

## 2026-07-16

Add info about caching to `v1/qualifications` and `/client/v1/qualifications`.

## 2026-06-03

Deleted `cockpits` object from the `ManagementProjectsBrandingCreateRequestBody`, `ManagementProjectsBranding`, `ManagementProjectsBrandingUpdateRequestBody`

## 2026-05-28

- Add `STANDALONE` to `type` in the `CampaignsCreateBase` schema.
- Removed remaining links to `support.voucherify.io`.
- Fixed missing `conditions` in `ParameterFiltersListMemberTransactions` `ExportCampaignTransactionsFilters`, and `ExportCampaignTransactionsFilters` schemas.

## 2026-04-30

- Added GET `/v1/segments` endpoint documentation with the `SegmentsListResponseBody` schema
- Updated the `Segment` schema to include the `updated_at` field.

## 2026-04-13

- Update the `DiscountUnitVouchersEffectTypes` schema with `ADD_SAME_ITEMS` effect.
- Updated `EventPublicationSucceededData` schema in `OpenAPIWebhooks.json` regarding the `user` field.

## 2026-04-02

Update the `ApplicableTo` schema with settings for campaign budget limits.

## 2026-04-01

Update the `LoyaltiesQualificationsCheckEligibilityRequestBody` schema with missing data.

## 2026-03-25

Change descriptions of `assets`, `assets.cockpit_url`, and added `assets.cockpit_preference_center_url` in the `CustomerWithSummaryLoyaltyReferrals` schema.

## 2026-03-09

Update descriptions of validation rule schemas for new weekly redemption limits.

## 2026-02-23

- Add **PUT** `v1/product-collections/{productCollectionId}` endpoint

## 2026-02-10

- Removed the info about basic/advanced validation rules from the descriptions
- Fixed cURL examples in the POST Create validation rule assignment endpoint

## 2026-02-09

Add `expand=json_template` query param to GET `/v1/templates/campaigns/{campaignTemplateId}`. Removed the param from SDK preparation script.

## 2026-01-23

- Add `filters` object to query params for GET `v1/vouchers`.

## 2025-12-12

- Changed description in POST `v1/redemptions` – removed detailed description of client-side redemption.
- Added POST `v1/loyalties/{campaignId}/qualifications` endpoint.

## 2025-11-04

Remove `initial_sync_status` from the `Segment` schema.

## 2025-10-31

- Removed `created_at` from `OrdersImportCreateRequestBody` schema – internal request.

## 2025-10-22

- Mintlify launch: A lot of changes to documentation in [PR 915](https://github.com/voucherifyio/voucherify-openapi/pull/915)

## 2025-09-09
- Added `campaign_id` property to the `ExportVoucherBase` schema.

## 2025-08-29
- Added the `applicable_redeemables_category_limits` object to the `ManagementProjectsStackingRulesBase` and `StackingRules` schemas.
- Changed `type` to `number` for `amount` in the `ReferralProgram` schema. Reverted that for SDKs.

## 2025-08-28
- Added `passive` to `Segment` and `SegmentsCreateRequestBodyDynamic` schemas.

## 2025-07-16

- Added `points_formula` to earning rule schemas.
- Added `applicable_to` to earning rule schemas related to proportional calculation for order items.

## 2025-07-14

- Added `limit` to the `Bundle` and `ValidationRuleBundleRules` schemas.
- Removed `logic` from the `ValidationRuleBundleRules` schema, as it was hidden.

## 2025-07-11

- Added `units_limit_exceeded` to the `ApplicableTo` schema.

## 2025-06-27

- Updated `expiration_rules` with `FIXED_DAY_OF_YEAR` in the following schemas: `CampaignLoyaltyCard` (also in OpenAPIWebhooks.json), `EarningRuleExpirationRules`.

## 2025-06-26

- Added `session` object to the `RedemptionBase` schema.

## 2025-06-25

- Added `webhooks_enabled` property to the `VouchersImportCSVRequestBody` schema.
- Added `404` errors with examples to the `/v1/vouchers/{code}/sessions/{sessionKey}` endpoint and improved its description.
- Added `locked_credits` to the `RedeemableGift` schema and `session` to the `QualificationsCheckEligibilityRequestBody` and `ClientQualificationsCheckEligibilityRequestBody`.
- Added the info about `join_once` being always set to `true` for loyalty campaigns.

## 2025-06-17

- Added a new endpoint: GET `/v1/campaigns/{campaignId}/summary` and associated schemas: `ParameterDateOnly`, `CampaignsSummaryGetResponseBody`, `CampaignsSummaryDiscountCampaign`, `CampaignsSummaryGiftCampaign`, `CampaignsSummaryLoyaltyCampaign`, `CampaignsSummaryPromotionCampaign`, `CampaignsSummaryReferralCampaign`, `CampaignsSummaryCampaignBase`, `CampaignsSummaryVouchersPublications`, `CampaignsSummaryDiscounts`, `CampaignsSummaryLoyalty`.

## 2025-06-11

Remove `Beta` tag from pending point endpoints

## 2025-06-04

- Improved descriptions in the `StackingRules` and `ManagementProjectsStackingRules` schemas.
- Added `no_effect_skip_categories`, `no_effect_redeem_anyway_categories` to the `StackingRules` schema.
- Added `no_effect_skip_categories`, `redeemables_products_application_mode`, `redeemables_no_effect_rule`, `no_effect_redeem_anyway_categories` to the `ManagementProjectsStackingRules` schema.

## 2025-05-23

- Added `expiration_rules` to the `EarningRuleBase` schema.

## 2025-04-16

- Added `campaign_status` and `is_referral_code` query parameters to GET List campaigns.
  - Added relevant code to `index.ts` to remove the changes.

## 2025-04-10

- Added `bundle_rules` to the `ValidationRuleBase` schema in OpenAPIWebhooks.json.
- Added `contains`, `not_contain` conditions to the `FilterConditionsString` schema.
  - Added relevant code to `index.ts` to remove the changes.
- Added `campaigns`, `campaigns_id`, `status`, `active`, `created_date`, `updated_at`, `start_date`, `expiration_date`, `validity_day_of_week` filters to the `ParameterFiltersListCampaigns` schema.
  - Added relevant code to `index.ts` to remove the changes.
- Fixed `is_referral_code` and improved `voucher_code` filters in the `ParameterFiltersListCampaigns` schema.
  - Added relevant code to `index.ts` to remove the changes.
- Changed name from `Add or Remove Voucher Balance` to `Adjust Voucher Balance`, `Add or Remove Loyalty Card Balance` to `Adjust Loyalty Card Balance`, `Add or Remove Loyalty Card Balance` to `Adjust Loyalty Card Balance`

## 2025-04-01

- Added `created_date` and `expiration_date` to the `ParameterFiltersListCampaigns` schema for GET `/v1/campaigns`.
 - Added relevant code to `index.ts` to remove the changes.
- Added `Bundle` schema for POST `v1/qualifications`.

## 2025-03-24

Added `balance` to the `RedeemableResultGiftCard` schema.

## 2025-03-20

Added new events to the `ManagementProjectsWebhookBase` schema.

## 2025-03-19

- Added `pending_points` property to the `LoyaltiesEarningRulesCreateOrderPaidRequestBody` and `LoyaltiesEarningRulesUpdateRequestBody` schemas.

## 2025-03-17

- Added `EVENTS.CAMPAIGN.LOYALTY_TIER.CREATED`, `EVENTS.CAMPAIGN.LOYALTY_TIER.DELETED`, `EVENTS.CAMPAIGN.LOYALTY_TIER.UPDATED` and associated schemas to OpenAPIWebhooks.json

## 2025-03-14

- Changed `200 OAuth tokens` to `1000 OAuth tokens` as per v20250224.

## 2025-03-11

- Add `has_more` property to the `AsyncActionsListResponseBody` schema.

## 2025-03-06

- Added `EventCustomerLoyaltyCardPendingPointsUpdated` schema and linked to `CustomerActivityData` and `MemberActivityData`
- Added `EVENTS.CUSTOMER.VOUCHER.LOYALTY_CARD.PENDING_POINTS.UPDATED` and associated schemas to OpenAPIWebhooks.json
- Added `EVENTS.VOUCHER.LOYALTY_CARD.PENDING_POINTS.UPDATED` and associated schemas to OpenAPIWebhooks.json

## 2025-03-04

- Added POST `/v1/loyalties/members/{memberId}/pending-points/{pendingPointsId}/balance` with associated schemas: `LoyaltiesMembersPendingPointsBalanceRequestBody`, `LoyaltiesMembersPendingPointsBalanceResponseBody`

## 2025-02-27

- Added `subtracted_amount` to the following schemas: `Gift`, `RedeemableVoucher`, `VoucherBase`.
- Added `expired_points` and `subtracted_points` to the following schemas: `LoyaltyMember`, `LoyaltiesMembersTransfersCreateResponseBody`, `RedeemableVoucher`, `SimpleLoyaltyCard`, `VoucherBase`.
- Removed an object with a `SimpleLoyaltyCard` schema from `VoucherUpdateLoyaltyCard`.
- Removed an object with a `Gift` schema from `VoucherUpdateGift`.
- Unified part of descriptions involving values for decimal places.
- Fixed `filters` query object in GET `v1/publications` by adding `"style": "deepObject"`.

## 2025-02-12

- Added POST `/v1/oauth/token`, POST `/v1/oauth/introspect`, POST `/v1/oauth/token/revoke` with associated schemas: `OAuthTokenGenerateRequestBody`, `OAuthTokenGenerateResponseBody`, `OAuthTokenIntrospectRequestBody`, `OAuthTokenIntrospectResponseBody`, `OAuthTokenRevokeRequestBody`, `OAuthToken`.

## 2025-02-05

- Added `type` filter to the `ParameterFiltersListCampaigns` schema. Updated the `index.ts` file as a result.
- Added the `channel` property to `SimpleRedemption` schemas in the OpenAPI.json and OpenAPIWebhooks.json files. Also, updated the `SimpleRedemption` schema in the OpenAPI.json.
- Added `id` to the `ValidationsValidateResponseBody` schema.
- Added the `rollback_order_mode` property to the `RedemptionBase` schema.
- Added the `redeemables_rollback_order_mode` to the `ManagementProjectsStackingRulesBase` schema.
- Removed the `related_redemptions` object from the `RedemptionRollback` schema.

## 2025-02-04

- Added the `access_settings` query parameter to GET `v1/campaigns` and associated `ParameterCampaignsAccessSetttings` schema. Updated the `index.ts` file as a result.

## 2025-01-28

- Added distribution events to OpenAPIWebhooks.json:
  - `EVENTS.CUSTOMER.VOUCHER.LOYALTY_CARD.PENDING_POINTS.ACTIVATED`
  - `EVENTS.CUSTOMER.VOUCHER.LOYALTY_CARD.PENDING_POINTS.ADDED`
  - `EVENTS.CUSTOMER.VOUCHER.LOYALTY_CARD.PENDING_POINTS.CANCELED`

## 2025-01-27

- Added the `pending_points` property to schemas:
  - `VoucherBase`
  - `LoyaltyMember`
  - `RedeemableVoucher`
  - `SimpleLoyaltyCard`
  - `LoyaltiesMembersTransfersCreateResponseBody`
  - `LoyaltyCardTransaction`
- Added the `pending_points` property to `EarningRuleBase`
- Added `PENDING_POINTS_ACTIVATION` to `LoyaltyCardTransactionsType`
- Added the `pending_points` property to `VoucherTransaction`, `LoyaltyCardTransaction`
- Added new schemas `EventCustomerLoyaltyCardPendingPointsActivated` `EventCustomerLoyaltyCardPendingPointsAdded`, and `EventCustomerLoyaltyCardPendingPointsCanceled` to `MemberActivityData` and `CustomerActivityData`
- Added `EVENTS.VOUCHER.LOYALTY_CARD.PENDING_POINTS.ACTIVATED` `EVENTS.VOUCHER.LOYALTY_CARD.PENDING_POINTS.ADDED`, and `EVENTS.VOUCHER.LOYALTY_CARD.PENDING_POINTS.CANCELED` together with associated schemas to OpenAPIWebhooks.json

## 2025-01-16

Added the following endpoints:
- GET `/loyalties/{campaignId}/pending-points`
- GET `/loyalties/{campaignId}/members/{memberId}/pending-points`
- GET `/loyalties/members/{memberId}/pending-points`
- POST `/loyalties/members/{memberId}/pending-points/{pendingPointsId}/activate`
- POST `/loyalties/members/{memberId}/pending-points/{pendingPointsId}/cancel`

Added the following schemas:
- `LoyaltiesCampaignPendingPointsListResponseBody`
- `LoyaltiesMembersPendingPointsListResponseBody`
- `ListPendingPoints`
- `LoyaltyPendingPoints`
- `LoyaltyPendingPointsDetails`
- `LoyaltiesMembersPendingPointsActivateResponseBody`

## 2025-01-15
- Removed [Beta] tag from the Management endpoints.

## 2025-01-14

- Added `expand` query parameter to GET `/v1/loyalties`
- Added `all_stores` to the `AreaStoreCampaignAssignment` schema and `AccessSettingsAssignmentsList` (OpenAPIWebhooks.json)
- Added `area_all_stores_ids` to the `AccessSettings` schema

## 2025-01-09

- Changed descriptions of the `points` property which relate to overall points accrued during the lifetime of a loyalty card.

## 2024-12-19

Added `application_details` property to Qualifications, Validations, and Redemptions, and the associated `ApplicationDetails` schema

## 2024-12-12

- Removed `bundle_rules` from the `ValidationRuleBase` schema – the feature is not released yet
- Added `holder_loyalty_tier` to OpenAPIWebhooks.json and OpenAPI.json with the following schemas:
  - `EventCustomerLoyaltyCardPointsAdded`
  - `EventCustomerVouchersLoyaltyPointsExpired`
  - `EventCustomerLoyaltyCardPointsTransferred`
  - `LoyaltyCardTransaction`
  - `VoucherTransaction`


## 2024-12-05

- Added the `order_item_units` array to the `ApplicableTo` schema
- Changed the following summary, file names, and titles:
  - `Get Points Expiration` to `List Loyalty Card Point Expiration`
  - `Create Points Expiration Export` to `Export Loyalty Campaign Point Expiration`


## 2024-12-04

Added `ValidationRuleBundleRules` schema and `bundle_rules` to the `ValidationRuleBase` schema

## 2024-12-03

Remove `validation_rules` from Create Loyalty Campaign endpoints by swapping `CampaignsCreateBaseValidationRules` to `CampaignsCreateBase` in `CampaignsCreateLoyaltyCampaign`.

## 2024-11-28

Make `access_settings_assignments` appear in GET `v1/campaigns` response:
- Remove `access_settings_assignments` from the `Campaign` schema
- Add `access_settings_assignments` to the `CampaignBase` schema

## 2024-11-26

- Added the `metadata` object to the `sku` in:
  - `OrderCalculatedItem` schema
  - `OrderItem` schema
  - Improved descriptions in `metadata` for products, skus, and items

## 2024-11-25

- Added `error.message` to the `Error` schema.
- Added `STANDALONE` type to the following schemas:
  - `CampaignBase`
  - `CampaignsCreateBase`
  - `SimpleCampaign`
  - and respective changes in `OpenAPIWebhooks.json`
- Updated the descriptions regarding standalone vouchers and campaigns (v20241004)
- Added the `access_settings_assignments` to the `ParameterExpandListCampaigns` schema

## 2024-11-21

- Refactored `ValidationRuleConditions`:
  - Added the description of new conditions: `$after`, `$before`, `$more_than_ago`, `$less_than_ago`, `$is_days_ago`, `$more_than_future`, `$less_than_future`, `$is_days_in_future`
  - Added or changed the following schemas:
    - `Any` – remodelled it allow strings, strings in a date-time format, numbers, and objects in an array
    - `AnyOne` – this is the `Any` schema but accepts only one item in the array
    - `AnyNumber` – `AnyOne`, but only for numbers
    - `AnyString` – `Any`, but only for strings
    - `AnyDateTime` – `AnyString`, but only for date-time format

## 2024-11-15

- Restored `ParameterPage` schema `maximum` value to 100 – bug reported by a client
- Added a new `ParameterPage99` schema with `maximum` value equal to 99, as only the following methods have the page limit set to 99:
  - GET `v1/customers`
  - GET `v1/vouchers`
  - GET `v1/redemptions`

## 2024-11-14

Fixed `ParameterPage` schema `maximum` value to 99 – bug reported by a client

## 2024-11-12

- Added `404` errors to:
  - GET `v1/loyalties/members/{memberId}/activity`
  - GET `v1/loyalties/{id}/members/{memberId}/activity`
  - GET `v1/customers/{id}/activity`

## 2024-11-08

- Added the following endpoint methods with associated schemas:
  - POST `v1/loyalties/{campaignId}/transactionsexport`
  - POST `v1/campaigns/{campaignId}/transactions/export`
- Fixed filtering in:
  - GET `v1/loyalties/{campaignId}/members/{memberId}/transactions`
  - GET `v1/loyalties/members/{memberId}/transactions`


## 2024-11-06

- Drop `[Beta]` tags from:
  - `management/v1/projects/{projectId}/templates/campaigns/{campaignTemplateId}/copy` – POST
  - `management/v1/projects/{projectId}/templates/campaigns` – GET
  - `v1/templates/campaigns/{campaignTemplateId}/tier-setup` – POST
  - `v1/templates/campaigns/{campaignTemplateId}/campaign-setup` – POST
  - `v1/templates/campaigns/{campaignTemplateId}` – GET, DELETE, PUT
- Added `name` property in `ValidationsRedeemableSkipped`, `ValidationsRedeemableApplicable`, and `ValidationsRedeemableInapplicable` schemas as it is a promotion tier name returned in validations with the expand option
- Added `created_at` filter to `v1/loyalties/members/{memberId}/transactions` and `v1/loyalties/{campaignId}/members/{memberId}/transactions` endpoints

## 2024-11-04
- Added support for returning `campaign_id` and `campaign_name` in stackable validation endpoint, when `redeemable` option is expanded

## 2024-10-25

- Fixes, updates, refactorings:
  - Added `SimpleEvent`, `VoucherBalance`, `GiftVoucherTransactionsType`, `LoyaltyPointsBucket`, `VoucherTransactionBase` (on the basis of `VoucherTransaction`) schemas and added them where relevant
  - `VoucherTransaction` includes `VoucherTransactionBase` and relevant gift voucher or loyalty card `type`s
  - Described `customer_event` in `EventCustomerRewarded` schema
- Added the following endpoints with associated schemas:
  - `v1/loyalties/{campaignId}/transactions`
  - `v1/campaigns/{campaignId}/transactions`

## 2024-10-23

- Added `auto_redeem` flag to `RewardAssignmentParameters`, `RewardsAssignmentsCreateDigitalOrMaterialRewardRequestBody`, and `RewardsAssignmentsUpdateRequestBody` schemas
- Added `AUTO_REDEEM` to `channel_type` property in the `RedemptionBase` schema

## 2024-10-22

Fixes and updates:
- `ValidationEntity` schema has now correct objects for `redeemables`, `skipped_redeemables`, and `inapplicable_redeemables`
- Added info that each redeemable can be added once in validation/redemption endpoints
- Improved description for `options.expand.redeemable` option
- Improved descriptions for `categories.hierarchy`
- Fixed links to the Stacking Rules documentation throughout descriptions
- Removed `DISCOUNT_VOUCHER` from `enum` in the `referee_reward` property
- Redemption -> RedemptionWithVoucherCategories
- RedemptionRedeem -> Redemption
- VoucherQualificationValidationRedemption -> VoucherWithStackingRulesTypeCategories

## 2024-10-21

- Changes to POST `v1/qualifications`, POST `v1/validations` POST `v1/redemptions` and client-side versions – only these endpoints should return `vouchers.categories.stacking_rules_type`

## 2024-10-17

Fixed `security` field in the `/v1/exports/{export_Id}.get` path.

## 2024-10-11

Changed the structure of the `ValidationRuleRules` schema. The recurrence of the schema caused performance issues with Readme pages that use the schema. Fixed by copying the schema and allowing 3 levels of nesting.

## 2024-10-10
- refactoring `v1/metadata-schemas/{resource}` and `v1/metadata-schemas` use MetadataSchemasGetResponseBody & MetadataSchemasListResponseBody
- refactoring `/v1/locations/{locationId}` and `/v1/locations` use LocationsGetResponseBody & LocationsListResponseBody
- `filter` property in schemas ProductCollectionsCreateRequestBody, ProductCollectionsCreateResponseBody and ProductCollectionsGetResponseBody has changed. Uses additionalProperties.
- refactored `referrals` endpoints. - https://github.com/voucherifyio/voucherify-openapi/commit/30fc8382917a6d0db6d05d5edf68526f63d325b1

## 2024-10-10
- refactoring /templates - deleted `TemplatesCreateCampaignFromTemplateBody`, renamed schemas to match `path+action+request/response+body`
- commit https://github.com/voucherifyio/voucherify-openapi/commit/a95ce3e404cccb1a92e6ed1f3343bc9d6e074d3e

## 2024-10-09

- Added the GET `/management/v1/projects/{projectId}/templates/campaigns"` and POST `/management/v1/projects/{projectId}/templates/campaigns/{campaignTemplateId}/copy` endpoints with the associated schemas:
  - `ManagementTemplatesCampaignsCopyRequestBody`, `ManagementTemplatesCampaignsListResponseBody`, 

## 2024-10-08

- Added the POST `v1/templates/campaign/{campaignTemplateId}/tier-setup` endpoint and associated schemas:
  - `PromotionTierCreateBase` (edited out of `PromotionTierCreate`),`TemplatesCampaignsAddTierFromTemplateRequestBody`, `TemplatesCampaignsAddTierFromTemplateResponseBody`
- Renamed the `17_res_obj_get_async_action_result_products_import_csv` schema to `AsyncActionResultProductsImportCSV` (responses in the Get Async Action endpoint).

## 2024-10-02
https://github.com/voucherifyio/voucherify-openapi/pull/797/files#diff-b489d733b8287aa4e95ebb17457df080e796eae9abcd9408d0c4c096bace6bb9
to be described

## 2024-09-30

Added the following endpoints:
- POST `v1/templates/campaign`
- GET `v1/templates/campaign/{campaignTemplateId}`
- PUT `v1/templates/campaign/{campaignTemplateId}`
- DELETE `v1/templates/campaign/{campaignTemplateId}`
- POST `v1/templates/campaign/{campaignTemplateId}/campaign-setup`

Added or updated the following schemas:
- `ParameterCampaignTemplateId`, `CampaignsCreateBaseValidationRules`, `AccessSettings`, `TemplatesCampaignsCreateRequestBody`, `TemplatesCampaignsUpdateRequestBody`, `TemplatesCampaignsNameDescription`, `TemplatesCampaignsGetResponseBody`, `TemplatesCampaignsListResponseBody`, `TemplatesCampaignsCreateFromTemplateRequestBody`, `TemplatesCampaignsCreateFromTemplateResponseBody`, `TemplatesCampaignsCreateTemplateResponseBody`, `CampaignTemplateBase`, `CampaignTemplateBody`, `TemplatesCreateCampaignFromTemplateBody`, 

## 2024-09-24

- Removed Giveaway/`LUCK_DRAW` schemas and other data for v20240902
- Updated titles and descriptions for:
  - `RedeemPromotionStack`
  - `RedeemPromotionTier`
  - `RedeemGiftCard`
  - `RedeemLoyaltyCard`
  - `RedeemVoucher`
- Fixes to descriptions:
  - `override` flag in the `Order` object
  - broken link in `Validate Voucher [Deprecated]`

## 2024-09-16

- Updated the following endpoints with new paging methods:
  - GET `/v1/vouchers/{campaignId}/transactions`
  - GET `/v1/loyalties/{campaignId}/members/{memberId}/transactions`
  - GET `/v1/loyalties/members/{memberId}/transactions`

## 2024-09-12

Added the descriptions to the following fields in the `ApplicableTo` schema:
- `order_item_indices`
- `repeat`
- `skip_initially`
- `target`

Added two new effects to the `enum` in `ApplicableToEffect` schema:
- `APPLY_FROM_CHEAPEST`
- `APPLY_FROM_MOST_EXPENSIVE`

The changes also apply to the `OpenAPIWebhooks.json` file.

Changes to responses to GET `/v1/async-actions/{asyncActionId}` for bulk updates to customer, product, and voucher, including metadata bulk updates:
- Removed the `errors` object from the `AsyncActionsVoucherCustomerProductBulkUpdateResult` schema
- Added a separate `errors` object in the following schemas:
  - `AsyncActionResultCustomersBulkUpdateResponseBody`
  - `AsyncActionResultCustomersMetadataUpdateResponseBody`
  - `AsyncActionResultProductsBulkUpdateResponseBody`
  - `AsyncActionResultProductsMetadataUpdateResponseBody`
  - `AsyncActionResultVouchersBulkUpdateResponseBody`
  - `AsyncActionResultVouchersMetadataUpdateResponseBody`
- Removed the reference to the `Error` schema in the above-mentioned schemas

## 2024-09-06

`OpenAPI.json` and `OpenAPIWebhooks.json` - removed references to consent feature; removed among others:
- `customer.consents.given` and `customer.consents.revoked` events
- `18_res_list_consents_GET`, `CustomersConsentsUpdateRequestBody`, `ClientCustomersConsentsUpdateRequestBody`, `EventCustomerConsents`, `EventCustomerConsentsGiven`, `EventCustomerConsentsRevoked`, `SimpleConsent` schemas
- GET `/v1/consents` and `/client/v1/consents`, PUT `/v1/customers/{customerId}/consents` and `/client/v1/customers/{customerId}/consents` endpoints
- `/EVENTS.CUSTOMER.CONSENTS.GIVEN` and `/EVENTS.CUSTOMER.CONSENTS.REVOKED` and referred to schemas

## 2024-09-03
- Merged https://github.com/voucherifyio/voucherify-openapi/pull/793

## 2024-09-02

- Removed `created_at` and `-created_at` from the `order` query parameter for List Bin Entries – `ParameterOrderListBin`

## 2024-08-26

- Added the `Templates` tag and the following endpoints:
  - GET `/v1/templates/campaigns`
  - POST `/v1/templates/campaigns`

## 2024-08-21

- Added the `AsyncActionsVoucherCustomerProductBulkUpdateResult` schema for the results of the GET Async Action endpoint for the following bulk update actions:
  - POST Update Vouchers in bulk
  - POST Update Vouchers' metadata in bulk
  - POST Update Customers in bulk
  - POST Update Customers' Metadata in bulk
  - POST Update Products in bulk
  - POST Update Products' Metadata in bulk
- Changes to descriptions to the above-mentioned endpoints
- Added error 413 to the above-mentioned endpoints
- Added `enum` to the `CampaignLoyaltyCard` and `AsyncActionBase` schemas

## 2024-08-07
`OpenAPI.json`
- New shemas `CreatePublicationWithoutSpecifyingVoucher`, `LoyaltiesMembersCreateResponseBody`
- Added property `channel` to `CreatePublicationBase`

## 2024-08-07
`OpenAPI.json`
- New schemas: `LoyaltiesGetCampaignResponseBody`, `LoyaltiesListCampaignsResponseBody`, `ParameterCode`, `ParameterIds`, `LoyaltyMember`, `LoyaltiesListMembersResponseBody`, `LoyaltiesMembersGetResponseBody`

## 2024-08-13
- Added updated the description to `PromotionStackBase`, `PromotionsStacksUpdateRequestBody`, and `SimplePromotionStack` with the info about 30 promotion tiers in one stack

## 2024-08-06
`OpenAPI.json`
- New schemas: `LoyaltyCampaign`, `LoyaltyCampaignVoucher`, `LoyaltiesCreateCampaignRequestBody`, `LoyaltiesCreateCampaignResponseBody`, `LoyaltiesUpdateCampaignRequestBody`, `LoyaltiesUpdateCampaignResponseBody`

## 2024-08-06
`OpenAPI.json`
- New schemas: `LoyaltiesRewardsCreateAssignmentRequestBody`, `LoyaltiesRewardsCreateAssignmentResponseBody`, `LoyaltiesRewardsCreateAssignmentItemRequestBody`, `LoyaltiesRewardsUpdateAssignmentRequestBody`, `LoyaltiesRewardsUpdateAssignmentResponseBody`
- Schema renamed:
  - `VouchersImportCreateRequestBodyItem` -> `VouchersImportCreateItemRequestBody`
  - `VouchersUpdateInBulkRequestBodyItem` -> `VouchersUpdateInBulkItemRequestBody`
  - `VouchersImportCreateRequestBodyItem` -> `VouchersImportCreateItemRequestBody`
  - `VouchersImportCreateRequestBodyItemRedemption` -> `VouchersImportCreateItemRequestBodyRedemption`
  - `VouchersImportCreateRequestBodyItemMetadata` -> `VouchersImportCreateItemRequestBodyMetadata`
  - `VouchersUpdateInBulkRequestBodyItem` -> `VouchersUpdateInBulkItemRequestBody`

## 2024-08-06
`OpenAPI.json`
- New schemas: `LoyaltiesRewardsListAssignmentsResponseBody`, `LoyaltiesRewardAssignmentsListResponseBody`

## 2024-08-05
`OpenAPI.json`
- New schemas: `VouchersUpdateInBulkRequestBody`, `VouchersUpdateInBulkRequestBodyItem`
- renamed `ParameterCategory` into `ParameterActivityCategory`

## 2024-08-02-02
`OpenAPI.json`
- New schemas: `VouchersImportCreateRequestBody`, `VouchersImportCreateRequestBodyItem`, `VoucherImportLoyaltyCard`, `VoucherImportGift`, `VoucherImportDiscount`, `VouchersImportGiftVoucherRequestBody`, `VouchersImportDiscountVoucherRequestBody`, `VoucherImportBase`, `CampaignsImportVoucherItem`

## 2024-08-02-02
`OpenAPI.json`
- New schemas: `VouchersMetadataUpdateInBulkRequestBody`, `EarningRuleBase`

## 2024-08-02

`OpenAPI.json`
- refactored `/v1/vouchers` GET and POST
- refactored `/v1/vouchers/{code}` POST and PUT
- Added `VoucherWithCategories`, `VoucherBase`, `VouchersCreateRequestBody`, `VoucherCreateLoyaltyCard`, `VoucherCreateGiftWithSpecificCodeOrCodeConfig`, `VoucherCreateGiftWithSpecificCode`, `VoucherCreateGiftWithCodeConfig`, `VoucherUpdateGift`, `VoucherCreateGift`, `VoucherCreateDiscountWithSpecificCodeOrCodeConfig`, `VoucherCreateDiscountWithSpecificCode`, `VoucherCreateDiscountWithCodeConfig`, `VoucherCreateDiscount`, `VoucherUpdateDiscount`, `VoucherCreateBase`, `VouchersListResponseBody`, `VoucherUpdateBase`, `VouchersUpdateRequestBody`, `CodeConfigBase`
- `Voucher` is now created from `VoucherBase` 

## 2024-07-30

  `OpenAPI.json`
- Added parameter `ParameterRedeemableHolderId`
- Schema `Session` - property `key` is no longer `enum`
- Added `RewardsListResponseBody`, `PromotionsTiersCreateRequestBody`, `PromotionsTiersCreateResponseBody`, `PromotionsTiersUpdateRequestBody`, `PromotionsTiersUpdateResponseBody`, `PromotionTierUpdate`, `PromotionTierCreateParams`, `RewardsCreateRequestBodyMaterial`, `RewardsCreateRequestBodyDigital`, `RewardsCreateRequestBodyDigitalParameters`, `RewardsCreateRequestBodyPayWithPoints`,  `RewardsUpdateRequestBody`, `RewardsUpdateRequestBodyDigital`, `RewardsUpdateRequestBodyPayWithPoints`, `RewardsUpdateRequestBodyMaterial`, `RewardsUpdateRequestBodyDigitalParametersLoyaltyProgram`, `RewardsUpdateRequestBodyDigitalParametersGiftVouchers`, `RewardsUpdateRequestBodyDigitalParametersDiscountCoupons`, `RewardsUpdateRequestBodyDigitalParameters`, `RewardsUpdateRequestBodyMaterialParameters`, `RewardsUpdateRequestBodyPayWithPointsParameters`, `RewardsCreateRequestBodyDigitalParametersLoyaltyProgram`, `RewardsCreateRequestBodyDigitalParametersGiftVouchers`, `RewardsCreateRequestBodyDigitalParametersDiscountCoupons`, `RewardsCreateRequestBodyMaterialParameters`, `RewardsCreateRequestBodyPayWithPointsParameters`,`SegmentsCreateRequestBodyStatic`,  `SegmentsCreateRequestBody`, `SegmentsGetResponseBody`, `SegmentsCreateResponseBody`, `SegmentsCreateRequestBodyDynamic`, `AsyncActionGetResponseBody`, `AsyncAction`, `AsyncActionsListResponseBody`, `ReferralsMembersHoldersCreateInBulkRequestBody`, `ReferralsMembersHoldersCreateInBulkResponseBody`, `RedemptionEntry`, `ClientPromotionsTiersListResponseBody`
- Deleted `CodeConfigRequiredLengthCharsetPattern`
- Deleted ordering by `created_at` and `-created_at` from `ParameterOrderListRedeemables` for endpoints with `redeemable_holders`

  `OpenAPI.json` and `OpenAPIWebhooks.json`:
- Added `AccessSettingsCampaignAssignmentsList` and `AreaStoreCampaignAssignment` schemas for the Areas and Stores feature
- Added `access_settings_assignments` field to the `Campaign` schema

## 2024-07-29

- Added POST `v1/referrals/{campaignId}/members/{memberId}/holders` and `v1/referrals/members/{memberId}/holders`
- Added DELETE `v1/referrals/{campaignId}/members/{memberId}/holders/{holderId}` and `v1/referrals/members/{memberId}/holders/{holderId}`
- Added a `holder_role` filter to Qualifications

## 2024-07-15

`OpenAPI.json`:
- Added a new endpoint, Invite a New User (**POST** `v1/management/v1/projects/users/invite`), and associated schemas:
  - ManagementProjectsUserInviteCreateRequestBody
  - ManagementProjectsUserInviteParameters
- Added the ManagementProjectsSideKeys schema for app ID and app token in the server-side and client-side objects, which are returned in the **POST** `v1/management/v1/projects/` endpoint

## 2024-07-10
- added schemas `ValidityTimeframe` and `ValidityDayOfWeek`, replaced everywhere `validity_day_of_week` with ref to `ValidityDayOfWeek`, replaced everywhere `validity_timeframe` with ref to `ValidityTimeframe`

`OpenAPI.json`:
- fixed invalid schemas
- ListPublicationsItemBase[metadata] removed all required
- ListPublicationsItemBase added new property `vouchers`
- ValidationsValidateResponseBody[skipped_redeemables] fixed (replaced ValidationsRedeemableInapplicable with ValidationsRedeemableSkipped)
- ValidationsValidateResponseBody added new property `stacking_rules` with flag required
- added required `"required": ["status","id","object","result"]` on `ValidationsRedeemableSkipped`, `ValidationsRedeemableInapplicable` and `ValidationsRedeemableApplicable`
- ValidationsRedeemableInapplicable[result] added new property `details`
- ValidationsRedeemableInapplicable added new properties `metadata` and `categories`
- ValidationsRedeemableSkipped[result] added new property `details`
- ValidationsRedeemableSkipped added new properties `metadata` and `categories`
- added schemas `ValidationsRedeemableSkippedResultLimitExceeded`, `ValidationsRedeemableSkippedResultCategoryLimitExceeded`, `ValidationsRedeemableSkippedResultRedeemablesLimitExceeded`, `ValidationsRedeemableSkippedResultRedeemablesCategoryLimitExceeded`, `ValidationsRedeemableSkippedResultExclusionRulesNotMet`, `ValidationsRedeemableSkippedResultPrecedingValidationFailed`
- StackingRules added properties: `applicable_redeemables_per_category_limit`, `applicable_exclusive_redeemables_per_category_limit`, and added required on `redeemables_application_mode` and `redeemables_sorting_rule`
- fixed ManagementProjectsMetadataSchema and its usages.
- OrderCalculatedBase updated property items[array] ref from `OrderItemCalculated` to `OrderItem`
- OrderItem added property `object` - enum `order_item`
- OrderItem added properties `applied_discount_amount`, `applied_discount_quantity`, `applied_quantity`, `applied_quantity_amount`, `subtotal_amount`
- SimpleOrderItem added properties `id`, `applied_quantity`, `applied_quantity_amount`, `applied_discount_quantity`, `subtotal_amount`
- SimpleRedemption added property `status`

## 2024-06-25

- Changed the order of tags – `Referrals` is now under `Loyalties`

## 2024-06-24

`OpenAPI.json`:
- POST `v1/exports` – voucher export – added `discount_effect`, `formula`, and `validation_rules_id` fields
- GET List `v1/async-actions` and GET `/v1/async-actions/{asyncActionId}` – added `operation_status` field to responses
- Added `validity_hours` to various schemas regarding campaigns, earning rules, promotions, and vouchers
- Unified descriptions and `enum` for `validity_day_of_week`
- Changes to GET `List Member Holders [Beta]`:
  - Changed to `List Referral Code Holders [Beta]`
  - Changed descriptions
  - Removed `campaign_id`, `campaign_type`, `redeemable_id`, `redeemable_object`, `voucher_type`

`OpenAPIWebhooks.json`:
- Added `validity_hours` to various schemas regarding campaigns, earning rules, promotions, and vouchers

## 2024-06-19

Added two Referral endpoints:
- GET `/v1/referrals/members/{memberId}/holders`
- GET `/v1/referrals/{campaignId}/members/{memberId}/holders`

## 2024-06-13

- OpenAPI.json:
  - Added Validity Hours to schemas. 
  - Expanded `Campaign Base` model with Validity Hours object.
  - Expanded `Voucher` model with Validity Hours object.
  - Expanded `Promotion Tier` model with Validity Hours object.
  - Expanded `Earning Rule ` model with Validity Hours object.

 - OpenAPIWebhooks.json:
  - Added Validity Hours to schemas. 
  - Expanded `Campaign Base` model with Validity Hours object.
  - Expanded `Voucher` model with Validity Hours object.
  - Expanded `Promotion Tier` model with Validity Hours object.
  - Expanded `Earning Rule ` model with Validity Hours object.

## 2024-05-27

Added the two bin endpoints:
- GET List Bin Entries
- DELETE Delete Bin Entry

## 2024-05-23

- OpenAPIWebhooks.json:
  - Added the following events:
    - `EVENTS.CAMPAIGN.PROMOTION_TIER.CREATED`
    - `EVENTS.CAMPAIGN.PROMOTION_TIER.DELETED`
    - `EVENTS.CAMPAIGN.PROMOTION_TIER.DISABLED`
    - `EVENTS.CAMPAIGN.PROMOTION_TIER.ENABLED`
    - `EVENTS.CAMPAIGN.PROMOTION_TIER.UPDATED`
    - Removed the `.MAIN` suffix from the `CUSTOMER.REWARDED` event
- OpenAPI.json:
  - Changed the keys from `default` to `example` in `1_obj_voucher_object_discount_{discountType}_POST` schemas
  - Added missing `type` property to the `1_obj_voucher_object_discount_percentage_PUT` schema

## 2024-05-15

- Removed the `mode` parameters from Qualifications. For now, the only mode is `BASIC`, it is a default one, and the `ADVANCED` mode will not be developed any time soon
- Changed the Validation Rule Assignment request to a new form: `"related_object_type"` and `"related_object_id"`

## 2024-05-14

- Event documentation:
  - Added three new events:
    - `customer.reward_redemptions.created`
    - `customer.reward_redemptions.pending`
    - `customer.reward_redemptions.completed`

## 2024-05-10

- Added Management API endpoints for:
  - Custom Event Schemas (`POST`, `GET` all, `GET` one, `PUT`, `DELETE`)
  - Webhooks (`POST`, `GET` all, `GET` one, `PUT`, `DELETE`)
  - Brand (`POST`, `GET` all, `GET` one, `PUT`, `DELETE`)
- Updated Management API endpoints for v20240405
- Added `"order_id"` field to Export Redemptions in the Export endpoint
- Removed `"ReferrerWithSummaryLoyaltyReferrals"` and `"CustomerWithSummaryLoyaltyReferrals"` from `"OrderCalculatedNoCustomerData"`

## 2024-05-06

Added examples to Custom metadata schema endpoints

## 2024-04-26

- Added Management API endpoints for:
  - Metadata Schemas (`POST`, `GET` all, `GET` one, `PUT`, `DELETE`)
- Improvements to existing Management API endpoints
- Deleted deprecated `Get Member Activities` endpoints

## 2024-04-24

- Changes to Project endpoints
- Changes to List Customer Redeemables
- Added Custom Metadata Schema endpoints – hidden for now


## 2024-04-19

- Added Management API endpoints for:
  - Projects (`POST`, `GET` all, `GET` one, `PUT`, `DELETE`)
  - Users (`POST`, `GET` all, `GET` one, `PUT`, `DELETE`)
  - Stacking rules (`POST`, `GET` all, `GET` one, `PUT`, `DELETE`)

## 2024-04-11

- Added GET List Customer Redeemables endpoint

## 2024-04-04

- `"voucher"` schema – deleted the following:
  - `"deleted"`.
  - `"redeemed_amount"` in `"redemption"`.
- `"redemption"` schema – changed the wording for `"amount"`.

## 2024-03-29
- Removed "holder" object and "distribution" array of objects from Voucher definition
- `CONTRIBUTING.md` – fixed style. Added info about contributing to OpenAPIWebhooks.json

## 2024-03-20

- OpenAPIWebhooks.json:
  - Added a better example for the `customer.loyalty.tier.prolonged` event
  - Added `MANUAL_DISTRIBUTION_SCHEDULE` event
    - The `paths` object `/EVENTS.DISTRIBUTION.MANUAL_DISTRIBUTION_SCHEDULE` is a workaround; the actual event is called `MANUAL_DISTRIBUTION_SCHEDULE`
  - Added `categories` to the `SimpleCampaign` and `SimpleVoucher` schemas
  - Updated the `WebhookDistributionPayload` schema
- OpenAPI.json:
  - Added the GET `/v1/loyalties/members/{memberId}/activity` endpoint and its associated schemas
  - Added the GET `/v1/loyalties/{id}/members/{memberId}/activity` endpoint and its associated schemas
  - Added the `SimpleCustomEvent` schema
  - Added the `campaign_type` filter for the POST `/v1/qualifications` endpoint
  - Updated the `EventCustomerCustomEvent` schema
  - Updated the `"publications"` object for events
  - Added the `ParameterOrderCreatedAt` schema

## 2024-03-13

- OpenAPIWebhooks.json:
  - Changed webhook documentation into Event documentation. Now, individual pages describe only the events
  - Added base webhook payload to the `introduction-to-webhook.md` file for distribution webhooks and project settings webhooks
  - Added the following events for distribution webhooks:
    - `customer.loyalty.tier.upgraded`
    - `customer.entered.segment`
    - `customer.order.paid`
    - `customer.voucher.loyalty_card.points_added`
    - `customer.order.updated`
    - `customer.order.created`
    - `customer.order.canceled`
    - `customer.segment.left`
  - Relevant changes to custom webhook pages
  - Added `category`, `start_date`, `expiration_date`, `description` to the `SimpleCampaign` schema
  - Added `start_date` and `expiratotion_date` to the `SimpleVoucher` schema
- OpenAPI.json:
  - Added GET `/v1/customers/{id}/activity` endpoint
  - Deprecated GET `/v1/customers/{id}/activities`
  - Removed inadequate request body parameters for POST `/v1/campaigns/{campaignId}/import`

## 2024-02-28

OpenAPI.json:
- Added `metadata` object to the following schemas (release v20240124):
  - `SimpleCampaign`,
  - `SimpleVoucher`,
  - `SimplePromotionTier`.
- Updated the `page` objects' descriptions with: `The lowest value is 1.`.
  - Fixed several articles to correctly display interactive `page` and limit `fields`.
- Added `order.initial_amount` to the `ValidationRuleRules` schema.
- Fixed `number` to `integer` on the "Validation Rule Object" page.
- Added `updated_at` filter to `ExportCustomerFilters` schema. Tested for `$before`, `$after`, `$is` – works. The `$is_not` fitler does not work.
- Added a `SimplePromotionStack` schema because `promotion_stack` was added to customer redemption events.
- Changed info about the maximum of vouchers returned in List Vouchers
- Changed descriptions to `total`, `balance`, and `points` descriptions for List Voucher Transactions
- Added `deprecated` note to the `birthday` properties
- Info about an async action to Add or Remove Loyalty Card Balance articles
- Fixed the table in the `ValidationRuleRules` schema.

OpenAPIWebhooks.json:
- Added a `SimplePromotionStack` schema because `promotion_stack` was added to customer redemption events.

## 2024-02-22

- Fixed the title for `"QualificationsFiltersCondition"` object.
- Added the following webhooks to OpenAPIWebhook.json:
  - EVENTS.CAMPAIGN.ENABLED
  - EVENTS.CAMPAIGN.DISABLED
  - EVENTS.CAMPAIGN.CREATED
  - EVENTS.CAMPAIGN.UPDATED
  - EVENTS.CAMPAIGN.DELETED
  - EVENTS.CAMPAIGN.VOUCHERS.GENERATION.COMPLETED

## 2024-02-16

Added the following webhooks to OpenAPIWebhooks.json:
- EVENTS.BUS_VAL_RULE.ASSIGNMENT.CREATED
- EVENTS.BUS_VAL_RULE.ASSIGNMENT.DELETED
- EVENTS.BUS_VAL_RULE.CREATED
- EVENTS.BUS_VAL_RULE.UPDATED
- EVENTS.BUS_VAL_RULE.DELETED

## 2024-02-14

Added the following webhooks to OpenAPIWebhooks.json:
- EVENTS.VOUCHER.PUBLISHED
- EVENTS.VOUCHER.UPDATED
- EVENTS.VOUCHER.DELETED
- EVENTS.VOUCHER.CREATED
- EVENTS.VOUCHER.ENABLED
- EVENTS.VOUCHER.DISABLED
- EVENTS.VOUCHER.LOYALTY_CARD.POINTS_ADDED

## 2024-02-13

- Added an introductory page for webhooks.
- Fixes to `CUSTOMER.CREATED` and `CUSTOMER.DELETED` schemas

## 2024-02-12

Added the following webhooks to OpenAPIWebhooks.json:
- EVENTS.VOUCHER.PUBLISHED
- EVENTS.VOUCHER.UPDATED
- EVENTS.VOUCHER.DELETED
- EVENTS.VOUCHER.CREATED
- EVENTS.VOUCHER.ENABLED
- EVENTS.VOUCHER.DISABLED
- EVENTS.VOUCHER.LOYALTY_CARD.POINTS_ADDED

## 2024-02-08

- Added info to `Redemption rollback` and `Stackable redemption rollback` about the 3 months limit for rollbacks.
- Added the following webhooks:
  - REDEMPTION:
    - EVENTS.REDEMPTION.SUCCEEDED
    - EVENTS.REDEMPTION.FAILED
    - EVENTS.REDEMPTION.ROLLBACK.SUCCEEDED
    - EVENTS.REDEMPTION.ROLLBACK.FAILED
  - CUSTOMER:
    - EVENTS.CUSTOMER.CREATED
    - EVENTS.CUSTOMER.DELETED
    - EVENTS.CUSTOMER.REWARDED.MAIN
    - EVENTS.CUSTOMER.REWARDED.LOYALTY_POINTS
    - EVENTS.CUSTOMER.CONSENTS.REVOKED
    - EVENTS.CUSTOMER.CONSENTS.GIVEN
  - PUBLICATION:
    - EVENTS.PUBLICATION.SUCCEEDED
