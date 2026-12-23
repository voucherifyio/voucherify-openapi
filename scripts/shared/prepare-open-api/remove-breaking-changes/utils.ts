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

/**
 * SDKs: keep `ActivitySource`, `ActivitySourceUser`, and `ActivitySourceApiKey`
 * on Loyalty v2 activity schemas that already shipped with those model names.
 */
export const restoreActivitySourceForSdks = (schemas: any) => {
  if (!schemas) {
    return;
  }

  schemas.ActivitySource = {
    type: "object",
    description: "Origin of an activity.",
    properties: {
      channel: {
        type: "string",
        enum: ["USER_PORTAL", "API", "CLIENT_API", "INTERNAL"],
        description: "Channel through which the activity was triggered.",
      },
      user: {
        $ref: "#/components/schemas/ActivitySourceUser",
        description:
          "Dashboard user who triggered the activity. Omitted when not applicable.",
      },
      api_key: {
        $ref: "#/components/schemas/ActivitySourceApiKey",
        description:
          "API key used to trigger the activity. Omitted when not applicable.",
      },
    },
    required: ["channel"],
    additionalProperties: false,
  };

  schemas.ActivitySourceUser = {
    type: "object",
    description: "Dashboard user who triggered an activity.",
    properties: {
      id: {
        type: "string",
        description: "Identifies the user.",
      },
    },
    required: ["id"],
    additionalProperties: false,
  };

  schemas.ActivitySourceApiKey = {
    type: "object",
    description: "API key used to trigger an activity.",
    properties: {
      name: {
        type: "string",
        description: "API key name.",
      },
      app_id: {
        type: "string",
        description: "Application ID of the API key.",
      },
      client_app_id: {
        type: "string",
        description: "Client application ID of the API key.",
      },
    },
    additionalProperties: false,
  };

  for (const schemaName of [
    "RecordedActivityBase",
    "CardActivity",
    "VLMemberActivity",
  ]) {
    const source = schemas[schemaName]?.properties?.source;
    if (source?.$ref === "#/components/schemas/EventSource") {
      source.$ref = "#/components/schemas/ActivitySource";
    }
  }
};

/**
 * SDKs: keep `bulk_api_calls` on Management project notification and limit
 * schemas (and their response examples). The public API and docs OpenAPI no
 * longer expose that limit; removing it from generated models would break
 * existing SDK callers.
 */
export const restoreBulkApiCallsForSdks = (openApi: any) => {
  const schemas = openApi?.components?.schemas;
  if (!schemas) {
    return;
  }

  const bulkApiCallsNotification = {
    type: "object",
    description:
      "Determines the notification settings for bulk API calls made for the hourly limit. The notification can be used as a warning that a limit will be reached soon. It is sent maximum once per hour.",
    allOf: [
      {
        $ref: "#/components/schemas/UsageNotifications",
      },
    ],
  };

  const bulkApiCallsLimit = {
    type: "array",
    items: {
      type: "object",
      description: "",
      properties: {
        value: {
          type: "integer",
          description:
            'Determines the maximum number of API calls per time set in `"duration"`.',
        },
        duration: {
          type: "string",
          description:
            'Determines the amount of time during which the calls up to the number specified in the `value` can be made. The duration is presented in the ISO 8601 format, e.g. `PT1H` means one hour.',
        },
      },
    },
  };

  const notificationExample = {
    value: 80,
    emails: ["your.email@your.domain"],
    in_app: true,
    enabled: true,
  };

  const notificationExampleListItem = {
    value: 80,
    emails: ["your-email@domain.com"],
    in_app: true,
    enabled: true,
  };

  const insertRequiredAfterApiCalls = (required: unknown) => {
    if (!Array.isArray(required) || required.includes("bulk_api_calls")) {
      return;
    }
    const apiCallsIndex = required.indexOf("api_calls");
    if (apiCallsIndex >= 0) {
      required.splice(apiCallsIndex + 1, 0, "bulk_api_calls");
      return;
    }
    required.push("bulk_api_calls");
  };

  const insertPropertyAfter = (
    properties: Record<string, unknown>,
    afterKey: string,
    key: string,
    value: unknown,
  ) => {
    if (Object.prototype.hasOwnProperty.call(properties, key)) {
      return;
    }
    const next: Record<string, unknown> = {};
    let inserted = false;
    for (const [existingKey, existingValue] of Object.entries(properties)) {
      next[existingKey] = existingValue;
      if (existingKey === afterKey) {
        next[key] = value;
        inserted = true;
      }
    }
    if (!inserted) {
      next[key] = value;
    }
    for (const existingKey of Object.keys(properties)) {
      delete properties[existingKey];
    }
    Object.assign(properties, next);
  };

  const restoreNotificationProperty = (container: any) => {
    if (!container?.properties) {
      return;
    }
    insertPropertyAfter(
      container.properties,
      "api_calls",
      "bulk_api_calls",
      {
        ...bulkApiCallsNotification,
        allOf: [...bulkApiCallsNotification.allOf],
      },
    );
    insertRequiredAfterApiCalls(container.required);
  };

  const restoreLimitsProperty = (container: any) => {
    if (!container?.properties) {
      return;
    }
    insertPropertyAfter(
      container.properties,
      "api_calls",
      "bulk_api_calls",
      JSON.parse(JSON.stringify(bulkApiCallsLimit)),
    );
  };

  const visitSchemaForRestore = (schema: any) => {
    if (!schema || typeof schema !== "object") {
      return;
    }
    if (schema.properties?.api_usage_notifications) {
      restoreNotificationProperty(schema.properties.api_usage_notifications);
    }
    if (schema.properties?.limits) {
      restoreLimitsProperty(schema.properties.limits);
    }
    if (Array.isArray(schema.allOf)) {
      for (const part of schema.allOf) {
        visitSchemaForRestore(part);
      }
    }
  };

  for (const schemaName of [
    "ManagementProjectBaseWithConfig",
    "ManagementProjectsCreateRequestBody",
    "ManagementProjectsUpdateRequestBody",
    "ManagementProject",
  ]) {
    visitSchemaForRestore(schemas[schemaName]);
  }

  const paths = openApi.paths || {};
  const projectListGet =
    paths["/management/v1/projects"]?.get?.responses?.["200"]?.content?.[
      "application/json"
    ]?.examples?.Example?.value;
  if (projectListGet && Array.isArray(projectListGet.data)) {
    // List example: only data[2] historically had limits.bulk_api_calls.
    for (const row of projectListGet.data) {
      if (row?.api_usage_notifications) {
        row.api_usage_notifications.bulk_api_calls = {
          ...notificationExampleListItem,
          emails: [...notificationExampleListItem.emails],
        };
      }
    }
    if (projectListGet.data[2]?.limits) {
      projectListGet.data[2].limits.bulk_api_calls = [
        { value: 1, duration: "PT1H" },
      ];
    }
  }

  for (const path of [
    "/management/v1/projects",
    "/management/v1/projects/{projectId}",
  ]) {
    for (const method of ["post", "get", "put"]) {
      if (path === "/management/v1/projects" && method === "get") {
        continue;
      }
      const example =
        paths[path]?.[method]?.responses?.["200"]?.content?.[
          "application/json"
        ]?.examples?.Example?.value;
      if (example?.api_usage_notifications) {
        example.api_usage_notifications.bulk_api_calls = {
          ...notificationExample,
          emails: [...notificationExample.emails],
        };
      }
    }
  }
};

export const undeprecateOauthEndpointsForSdks = (openApi: any) => {
  const paths = openApi?.paths;
  if (!paths) {
    return;
  }
  for (const path of [
    "/v1/oauth/token",
    "/v1/oauth/introspect",
    "/v1/oauth/token/revoke",
  ]) {
    if (paths[path]?.post && "deprecated" in paths[path].post) {
      delete paths[path].post.deprecated;
    }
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
