import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-gtin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBarcodeIdentifier = defineObject({
  apiName: "BarcodeIdentifier",
  displayName: "Barcode Identifier",
  pluralDisplayName: "Barcode Identifiers",
  description: "A GTIN-8, UPC-12, EAN-13, JAN-13, or GTIN-14 code submitted for shape validation. Stores the raw input and its canonicalised 14-digit form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rawInput: str(),
    canonicalDigits: str(),
    declaredFormat: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationResult = defineObject({
  apiName: "ValidationResult",
  displayName: "Validation Result",
  pluralDisplayName: "Validation Results",
  description: "The outcome of a single shape-validation pass on a BarcodeIdentifier: whether the length and modulo-10 check digit are internally consistent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isValid: bool(),
    failureReason: str(),
    computedCheckDigit: int(),
    validatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModulo10Rule = defineObject({
  apiName: "Modulo10Rule",
  displayName: "Modulo-10 Rule",
  pluralDisplayName: "Modulo-10 Rules",
  description: "The GS1 modulo-10 check-digit algorithm configuration: weight sequence, modulus, and digit-position mapping used by the validator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    weightSequence: str(),
    modulus: int(),
    isActive: bool(),
    versionLabel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormatProfile = defineObject({
  apiName: "FormatProfile",
  displayName: "Format Profile",
  pluralDisplayName: "Format Profiles",
  description: "A named barcode format profile (GTIN-8, UPC-12, EAN-13, JAN-13, GTIN-14) defining expected digit length and padding rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formatName: str(),
    expectedLength: int(),
    padToLength: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationBatch = defineObject({
  apiName: "ValidationBatch",
  displayName: "Validation Batch",
  pluralDisplayName: "Validation Batchs",
  description: "A batch run that groups multiple BarcodeIdentifier validations under a single execution context for throughput measurement and reporting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchLabel: str(),
    totalProcessed: int(),
    validCount: int(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBarcodeHasValidationResult = defineLink({
  apiName: "barcodeHasValidationResult",
  one: {
    object: objBarcodeIdentifier,
    metadata: {
      apiName: "validationResults",
      displayName: "validationResults",
      pluralDisplayName: "validationResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationResult,
    metadata: {
      apiName: "barcode",
      displayName: "barcode",
      pluralDisplayName: "barcode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationResultUsesRule = defineLink({
  apiName: "validationResultUsesRule",
  one: {
    object: objValidationResult,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModulo10Rule,
    metadata: {
      apiName: "validationResult",
      displayName: "validationResult",
      pluralDisplayName: "validationResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBarcodeMatchesFormat = defineLink({
  apiName: "barcodeMatchesFormat",
  one: {
    object: objBarcodeIdentifier,
    metadata: {
      apiName: "formatProfiles",
      displayName: "formatProfiles",
      pluralDisplayName: "formatProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormatProfile,
    metadata: {
      apiName: "barcode",
      displayName: "barcode",
      pluralDisplayName: "barcode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchContainsBarcode = defineLink({
  apiName: "batchContainsBarcode",
  one: {
    object: objValidationBatch,
    metadata: {
      apiName: "batchBarcodes",
      displayName: "batchBarcodes",
      pluralDisplayName: "batchBarcodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBarcodeIdentifier,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchUsesRule = defineLink({
  apiName: "batchUsesRule",
  one: {
    object: objValidationBatch,
    metadata: {
      apiName: "batchRules",
      displayName: "batchRules",
      pluralDisplayName: "batchRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModulo10Rule,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateBarcodeShape = defineCreateObjectAction({
  objectType: objBarcodeIdentifier,
  apiName: "validate-barcode-shape",
  displayName: "Validate Barcode Shape",
  description: "Runs the modulo-10 check-digit and length validation on a BarcodeIdentifier, producing a ValidationResult linked to the barcode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawInput: reqStr(),
    canonicalDigits: reqStr(),
    declaredFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCanonicaliseBarcodeDigits = defineCreateObjectAction({
  objectType: objBarcodeIdentifier,
  apiName: "canonicalise-barcode-digits",
  displayName: "Canonicalise Barcode Digits",
  description: "Left-zero-pads the rawInput to 14 digits and updates the canonicalDigits property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawInput: reqStr(),
    canonicalDigits: reqStr(),
    declaredFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateFormatProfile = defineCreateObjectAction({
  objectType: objFormatProfile,
  apiName: "activate-format-profile",
  displayName: "Activate Format Profile",
  description: "Sets isActive to true on a FormatProfile, making it available for barcode validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formatName: reqStr(),
    expectedLength: reqInt(),
    padToLength: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateModulo10Rule = defineCreateObjectAction({
  objectType: objModulo10Rule,
  apiName: "deactivate-modulo10-rule",
  displayName: "Deactivate Modulo-10 Rule",
  description: "Sets isActive to false on a Modulo10Rule, preventing it from being applied to new validations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    weightSequence: reqStr(),
    modulus: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseValidationBatch = defineCreateObjectAction({
  objectType: objValidationBatch,
  apiName: "close-validation-batch",
  displayName: "Close Validation Batch",
  description: "Finalises a ValidationBatch by recording the totalProcessed, validCount, and marking the batch as complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchLabel: reqStr(),
    totalProcessed: reqInt(),
    validCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
