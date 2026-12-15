export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gtin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gtin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gtincheckdigitvalidation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGtin" as const;
export const ONTOLOGY_DISPLAY_NAME = "GTIN Check-Digit Validator Ontology" as const;
export const ONTOLOGY_SUMMARY = "A validator-only ontology for GS1 barcode number shape verification (length plus modulo-10 check digit) with canonicalisation to 14 digits, explicitly excluding any product, holder, or issuance regist" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gtin-check-digit-validation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BarcodeIdentifier": "entityId",
  "ValidationResult": "entityId",
  "Modulo10Rule": "entityId",
  "FormatProfile": "entityId",
  "ValidationBatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-barcode-shape": {
    "objectType": "BarcodeIdentifier",
    "primaryKey": "entityId"
  },
  "canonicalise-barcode-digits": {
    "objectType": "BarcodeIdentifier",
    "primaryKey": "entityId"
  },
  "activate-format-profile": {
    "objectType": "FormatProfile",
    "primaryKey": "entityId"
  },
  "deactivate-modulo10-rule": {
    "objectType": "Modulo10Rule",
    "primaryKey": "entityId"
  },
  "close-validation-batch": {
    "objectType": "ValidationBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
