export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gtin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gtin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gtinbarcodevalidation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGtin" as const;
export const ONTOLOGY_DISPLAY_NAME = "GTIN Barcode Validation Ontology" as const;
export const ONTOLOGY_SUMMARY = "A validator-only ontology for GS1 GTIN barcode shape checking and modulo-10 check-digit verification, with no product or issuance registry." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "gtinBarcodeValidationToRepositoryAnchor",
    "fromObject": "BarcodeIdentifier",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "gtinBarcodeValidationToCanonicalParent",
    "fromObject": "BarcodeIdentifier",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/gtin-barcode-validation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BarcodeIdentifier": "entityId",
  "FormatProfile": "entityId",
  "Modulo10Rule": "entityId",
  "ValidationBatch": "entityId",
  "ValidationResult": "entityId",
  "ExecutionModeRecord": "entityId"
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
  "close-validation-batch": {
    "objectType": "ValidationBatch",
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
  "set-execution-mode": {
    "objectType": "ExecutionModeRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
