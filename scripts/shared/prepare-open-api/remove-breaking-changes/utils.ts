/**
 * SDKs: keep `channel` as a free string on export envelopes.
 * Docs OpenAPI adds `API` | `WEBSITE`; generating that enum would break
 * existing SDK callers that treated `channel` as an open string.
 */
export const stripExportChannelEnumsForSdks = (schemas: any) => {
  const schemaNames = [
    "ExportScheduledBase",
    "ExportBase",
    "CampaignsTransactionsExport",
    "VoucherTransactionsExport",
    "LoyaltiesPointsExpirationExportCreateResponseBody",
  ];

  for (const name of schemaNames) {
    const channel = schemas?.[name]?.properties?.channel;
    if (channel && Object.prototype.hasOwnProperty.call(channel, "enum")) {
      delete channel.enum;
    }
  }
};

/** Ruby SDK: keep `fixed_month` / `fixed_day` from OpenAPI; only restore `period_type` default `MONTH`. */
export const restoreLoyaltyExpirationRulesPeriodTypeDefault = (schema: {
  properties?: {
    period_type?: Record<string, unknown>;
    fixed_month?: unknown;
    fixed_day?: unknown;
    [key: string]: unknown;
  };
}) => {
  const periodType = schema?.properties?.period_type;
  if (!periodType || typeof periodType !== "object") {
    return;
  }
  schema.properties!.period_type = {
    ...periodType,
    default: "MONTH",
  };
};

/**
 * SDKs: keep `updated_at` / `-updated_at` on list validation-rules `order`.
 * The public API no longer accepts those values; removing them from generated
 * enums would break existing SDK callers.
 */
export const restoreParameterOrderListValidationRulesUpdatedAt = (
  schemas: any,
) => {
  const schema = schemas?.ParameterOrderListValidationRules;
  if (!schema || !Array.isArray(schema.enum)) {
    return;
  }
  schema.enum = [
    "created_at",
    "-created_at",
    "updated_at",
    "-updated_at",
    "name",
    "-name",
  ];
};

/** SDKs: keep the inline `error` object with a single `message`; the shared `ValidationRuleError` $ref renames the generated models. */
export const restoreValidationRuleErrorObjects = (schemas: any) => {
  const inlineError = (description: string, messageDescription: string) => ({
    type: "object",
    description,
    properties: {
      message: {
        type: "string",
        description: messageDescription,
      },
    },
  });

  if (schemas.ValidationRuleBundleRules?.additionalProperties?.properties) {
    schemas.ValidationRuleBundleRules.additionalProperties.properties.error =
      inlineError(
        "**CURRENTLY UNSUPPORTED**. Contains the error message returned from API when validation / redemption fails to meet requirements of defined rule.",
        "The error message returned from API when validation / redemption fails to meet requirements of defined rule.",
      );
  }

  [
    "ValidationRuleRules",
    "ValidationRuleRules01",
    "ValidationRuleRules02",
    "ValidationRuleRules03",
  ].forEach((schemaName) => {
    if (schemas[schemaName]?.additionalProperties?.properties) {
      schemas[schemaName].additionalProperties.properties.error = inlineError(
        "Contains the error message returned from API when validation / redemption fails to meet requirements of defined rule.",
        "The error message returned from API when validation / redemption fails to meet requirements of defined rule.",
      );
    }
  });

  if (schemas.ValidationRuleBase?.properties) {
    schemas.ValidationRuleBase.properties.error = inlineError(
      "Contains the error message returned from API when validation / redemption fails to meet requirements of defined rules.",
      "The error message returned from API when validation / redemption fails to meet requirements of defined rules.",
    );
  }
};

export const fixOrderCalculated = (object: any) => {
  if (Array.isArray(object)) {
    return object.map((value) => fixOrderCalculated(value));
  }
  if (object instanceof Object) {
    if (
      object.properties?.order?.allOf?.find(
        (e) => e?.$ref === "#/components/schemas/OrderCalculated",
      )
    ) {
      object.properties.order.allOf = object.properties?.order?.allOf.filter(
        (e) => !e?.properties?.items,
      );
      if (object.properties.order.allOf.length === 1) {
        object.properties.order = object.properties.order.allOf[0];
      }
    }
    if (
      object.properties?.orders?.items?.allOf?.find(
        (e) => e?.$ref === "#/components/schemas/OrderCalculated",
      )
    ) {
      object.properties.orders.items.allOf =
        object.properties?.orders.items?.allOf.filter(
          (e) => !e?.properties?.items,
        );
      if (object.properties.orders.items.allOf.length === 1) {
        object.properties.orders.items =
          object.properties.orders.items.allOf[0];
      }
    }
    return Object.fromEntries(
      Object.entries(object).map((keyAndEntry) => {
        const [key, entry] = keyAndEntry;
        return [key, fixOrderCalculated(entry)];
      }),
    );
  }
  return object;
};
