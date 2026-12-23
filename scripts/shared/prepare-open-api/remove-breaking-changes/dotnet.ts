import * as OpenAPI from "../../../../reference/OpenAPI.json";
import {
  restoreActivitySourceForSdks,
  restoreBulkApiCallsForSdks,
  restoreParameterOrderListValidationRulesUpdatedAt,
  restoreValidationRuleErrorObjects,
  stripExportChannelEnumsForSdks,
  undeprecateOauthEndpointsForSdks,
} from "./utils";

const INT32_MAX = 2147483647;
const INT32_MIN = -2147483648;

/** Number.MAX_SAFE_INTEGER bounds do not fit in C# int; emit long instead. */
const promoteOutOfInt32BoundsToInt64 = (value: unknown): void => {
  if (Array.isArray(value)) {
    for (const item of value) {
      promoteOutOfInt32BoundsToInt64(item);
    }
    return;
  }
  if (!value || typeof value !== "object") {
    return;
  }
  const schema = value as {
    type?: string;
    format?: string;
    maximum?: number;
    minimum?: number;
    [key: string]: unknown;
  };
  if (schema.type === "integer") {
    const max = schema.maximum;
    const min = schema.minimum;
    const outOfInt32 =
      (typeof max === "number" && (max > INT32_MAX || max < INT32_MIN)) ||
      (typeof min === "number" && (min > INT32_MAX || min < INT32_MIN));
    if (outOfInt32) {
      schema.format = "int64";
    }
  }
  for (const child of Object.values(schema)) {
    promoteOutOfInt32BoundsToInt64(child);
  }
};

const removeDotnetBreakingChanges = {
  before: (_openApi: unknown): typeof OpenAPI => {
    const openApi = _openApi as typeof OpenAPI;

    // Gemini recommended so
    const schemas = openApi.components.schemas as any;

    stripExportChannelEnumsForSdks(schemas);
    restoreActivitySourceForSdks(schemas);
    restoreBulkApiCallsForSdks(openApi);
    undeprecateOauthEndpointsForSdks(openApi);

    // Make ParameterFiltersListMemberTransactions faulty again
    schemas.ParameterFiltersListMemberTransactions.properties = {
      "created_at": {
        "$ref": "#/components/schemas/FilterConditionsDateTime"
      },
      "id": {
        "$ref": "#/components/schemas/FilterConditionsString"
      }
    };

    // Make ExportCampaignTransactionsFilters faulty again
    schemas.ExportCampaignTransactionsFilters.properties = {
      "junction": {
        "$ref": "#/components/schemas/Junction"
      },
      "created_at": {
        "$ref": "#/components/schemas/FilterConditionsDateTime"
      },
      "voucher_id": {
        "$ref": "#/components/schemas/FilterConditionsString"
      }
    };

    // Make ParametersFiltersListCampaignTransactions faulty again
    schemas.ParametersFiltersListCampaignTransactions.properties = {
      "junction": {
        "$ref": "#/components/schemas/Junction"
      },
      "id": {
        "$ref": "#/components/schemas/FilterConditionsString"
      },
      "voucher_id": {
        "$ref": "#/components/schemas/FilterConditionsString"
      }
    };

    // Restore branding cockpits
    schemas.ManagementProjectsBrandingCreateRequestBody.properties = schemas.ManagementProjectsBrandingCreateRequestBody.properties || {};

    schemas.ManagementProjectsBrandingCreateRequestBody.properties.cockpits = {
      "type": "object",
      "title": "Cockpit",
      "description": "Defines customer cockpit details.",
      "properties": {
        "campaigns_overview_enabled": {
          "type": "boolean",
          "default": false,
          "nullable": true,
          "description": "Enables the campaign overview for customers."
        },
        "loyalty_enabled": {
          "type": "boolean",
          "default": true,
          "nullable": true,
          "description": "Enables the loyalty campaign overview for customers."
        },
        "gift_cards_enabled": {
          "type": "boolean",
          "default": true,
          "nullable": true,
          "description": "Enables the gift card overview for customers."
        },
        "coupons_enabled": {
          "type": "boolean",
          "default": true,
          "nullable": true,
          "description": "Enables the discount coupon overview for customers."
        },
        "referrals_enabled": {
          "type": "boolean",
          "default": true,
          "nullable": true,
          "description": "Enables the referral campaign overview for customers."
        },
        "theme": {
          "type": "string",
          "default": "default",
          "description": "Determines the color scheme of the customer cockpit.",
          "enum": [
            "blue",
            "dark-green",
            "default",
            "green",
            "grey",
            "orange",
            "purple",
            "red"
          ]
        },
        "use_custom_double_opt_in_redirect_url": {
          "type": "boolean",
          "default": false,
          "nullable": true,
          "description": "Enables the double opt-in option. It must be a valid URL format."
        },
        "custom_double_opt_in_redirect_url": {
          "type": "string",
          "nullable": true,
          "description": "Defines the URL for the double opt-in consent. It must be a valid URL format."
        }
      }
    };

    schemas.ManagementProjectsBranding.properties = schemas.ManagementProjectsBranding.properties || {};

    schemas.ManagementProjectsBranding.properties.cockpits = {
      "type": "object",
      "title": "Cockpit",
      "description": "Defines customer cockpit details.",
      "properties": {
        "campaigns_overview_enabled": {
          "type": "boolean",
          "description": "Enables the campaign overview for customers."
        },
        "loyalty_enabled": {
          "type": "boolean",
          "description": "Enables the loyalty campaign overview for customers."
        },
        "gift_cards_enabled": {
          "type": "boolean",
          "description": "Enables the gift card overview for customers."
        },
        "coupons_enabled": {
          "type": "boolean",
          "description": "Enables the discount coupon overview for customers."
        },
        "referrals_enabled": {
          "type": "boolean",
          "description": "Enables the referral campaign overview for customers."
        },
        "theme": {
          "type": "string",
          "description": "Determines the color scheme of the customer cockpit.",
          "enum": [
            "blue",
            "dark-green",
            "default",
            "green",
            "grey",
            "orange",
            "purple",
            "red"
          ]
        },
        "use_custom_double_opt_in_redirect_url": {
          "type": "boolean",
          "description": "Enables the double opt-in option. It must be a valid URL format."
        },
        "custom_double_opt_in_redirect_url": {
          "type": "string",
          "nullable": true,
          "description": "Defines the URL for the double opt-in consent. It must be a valid URL format."
        }
      },
      "required": [
        "campaigns_overview_enabled",
        "loyalty_enabled",
        "gift_cards_enabled",
        "coupons_enabled",
        "referrals_enabled",
        "theme",
        "use_custom_double_opt_in_redirect_url",
        "custom_double_opt_in_redirect_url"
      ]
    };

    schemas.ManagementProjectsBrandingUpdateRequestBody.properties = schemas.ManagementProjectsBrandingUpdateRequestBody.properties || {};
    schemas.ManagementProjectsBrandingUpdateRequestBody.properties.cockpits = {
      "type": "object",
      "title": "Cockpit",
      "description": "Defines customer cockpit details.",
      "properties": {
        "campaigns_overview_enabled": {
          "type": "boolean",
          "description": "Indicates if the campaign overview is turned on for customers."
        },
        "loyalty_enabled": {
          "type": "boolean",
          "description": "Indicates if the loyalty campaign overview is turned on for customers."
        },
        "gift_cards_enabled": {
          "type": "boolean",
          "description": "Indicates if the gift card overview is turned on for customers."
        },
        "coupons_enabled": {
          "type": "boolean",
          "description": "Indicates if the discount coupon overview is turned on for customers."
        },
        "referrals_enabled": {
          "type": "boolean",
          "description": "Indicates if the referral campaign overview is turned on for customers."
        },
        "theme": {
          "type": "string",
          "description": "Determines the color scheme of the customer cockpit.",
          "enum": [
            "orange",
            "green",
            "dark-green",
            "blue",
            "purple",
            "red",
            "grey"
          ]
        },
        "use_custom_double_opt_in_redirect_url": {
          "type": "boolean",
          "description": "Indicates if the double opt-in option is turned on."
        },
        "custom_double_opt_in_redirect_url": {
          "type": "string",
          "nullable": true,
          "description": "Defines the URL for the double opt-in consent."
        }
      }
    };

    // Restore `parameters` on SimpleReferralTier
    schemas.SimpleReferralTier.properties.parameters = {
      type: "object",
      description: "Referral tier parameters",
    };

    restoreParameterOrderListValidationRulesUpdatedAt(schemas);
    restoreValidationRuleErrorObjects(schemas);

    // Order query oneOfs are flattened in removeOneOfs. Safe-integer bounds still
    // need int64 so the C# generator does not emit invalid int constants.
    promoteOutOfInt32BoundsToInt64(openApi);

    return openApi;
  },
  after: (_openApi: unknown): any => {
    let openApi: any = _openApi;
    return openApi;
  },
};

export default removeDotnetBreakingChanges;
