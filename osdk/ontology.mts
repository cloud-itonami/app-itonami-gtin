import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBarcodeIdentifier = defineObject({
  apiName: "BarcodeIdentifier",
  displayName: "Barcode Identifier",
  pluralDisplayName: "Barcode Identifiers",
  description: "A GTIN-8, UPC-12, EAN-13, JAN-13, or GTIN-14 barcode code submitted for shape and check-digit validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rawCode: str(),
    canonicalCode: str(),
    gtinFormat: str(),
    digitCount: int(),
    isShapeValid: bool(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormatProfile = defineObject({
  apiName: "FormatProfile",
  displayName: "Format Profile",
  pluralDisplayName: "Format Profiles",
  description: "A configuration record defining the expected shape, length, and modulo-10 rule for a specific GTIN format.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    expectedLength: int(),
    moduloBase: int(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModulo10Rule = defineObject({
  apiName: "Modulo10Rule",
  displayName: "Modulo-10 Rule",
  pluralDisplayName: "Modulo-10 Rules",
  description: "A rule record encoding the GS1 modulo-10 check-digit algorithm parameters used during barcode validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    weightSequence: str(),
    isEnabled: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationBatch = defineObject({
  apiName: "ValidationBatch",
  displayName: "Validation Batch",
  pluralDisplayName: "Validation Batchs",
  description: "A batch grouping of barcode identifiers submitted together for shape and check-digit validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchLabel: str(),
    totalBarcodes: int(),
    passedCount: int(),
    failedCount: int(),
    isClosed: bool(),
    openedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationResult = defineObject({
  apiName: "ValidationResult",
  displayName: "Validation Result",
  pluralDisplayName: "Validation Results",
  description: "The outcome of validating a single barcode identifier against shape and modulo-10 check-digit rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdict: str(),
    checkDigitComputed: int(),
    checkDigitExpected: int(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExecutionModeRecord = defineObject({
  apiName: "ExecutionModeRecord",
  displayName: "Execution Mode Record",
  pluralDisplayName: "Execution Mode Records",
  description: "Governed execution-mode record controlling whether validation runs in VALIDATE_ONLY or VALIDATE_AND_EXECUTE posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mode: str(),
    governedByDigest: str(),
    setAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBarcodeBelongsToBatch = defineLink({
  apiName: "barcodeBelongsToBatch",
  one: {
    object: objBarcodeIdentifier,
    metadata: {
      apiName: "barcodes",
      displayName: "barcodes",
      pluralDisplayName: "barcodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationBatch,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBarcodeHasResult = defineLink({
  apiName: "barcodeHasResult",
  one: {
    object: objBarcodeIdentifier,
    metadata: {
      apiName: "results",
      displayName: "results",
      pluralDisplayName: "results",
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

export const linkFormatProfileUsesRule = defineLink({
  apiName: "formatProfileUsesRule",
  one: {
    object: objFormatProfile,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModulo10Rule,
    metadata: {
      apiName: "profile",
      displayName: "profile",
      pluralDisplayName: "profile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationBatchGovernedByMode = defineLink({
  apiName: "validationBatchGovernedByMode",
  one: {
    object: objValidationBatch,
    metadata: {
      apiName: "modes",
      displayName: "modes",
      pluralDisplayName: "modes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExecutionModeRecord,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationResultReferencesProfile = defineLink({
  apiName: "validationResultReferencesProfile",
  one: {
    object: objValidationResult,
    metadata: {
      apiName: "profiles",
      displayName: "profiles",
      pluralDisplayName: "profiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormatProfile,
    metadata: {
      apiName: "result",
      displayName: "result",
      pluralDisplayName: "result",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "gtinBarcodeValidationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "gtinBarcodeValidationGovernedRecords",
      displayName: "gtinBarcodeValidationGovernedRecords",
      pluralDisplayName: "gtinBarcodeValidationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBarcodeIdentifier,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "gtinBarcodeValidationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "gtinBarcodeValidationDomainItems",
      displayName: "gtinBarcodeValidationDomainItems",
      pluralDisplayName: "gtinBarcodeValidationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBarcodeIdentifier,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionValidateBarcodeShape = defineCreateObjectAction({
  objectType: objBarcodeIdentifier,
  apiName: "validate-barcode-shape",
  displayName: "Validate Barcode Shape",
  description: "Checks whether a barcode identifier has the correct length and character composition for its declared GTIN format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawCode: reqStr(),
    canonicalCode: reqStr(),
    gtinFormat: reqStr(),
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
  description: "Left-zero-pads the raw barcode code to 14 digits and stores the canonical form.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawCode: reqStr(),
    canonicalCode: reqStr(),
    gtinFormat: reqStr(),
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
  description: "Marks a validation batch as closed, preventing further barcode submissions and recording the close timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchLabel: reqStr(),
    totalBarcodes: reqInt(),
    passedCount: reqInt(),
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
  description: "Sets a format profile to active status so it can be used for barcode validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    expectedLength: reqInt(),
    moduloBase: reqInt(),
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
  description: "Disables a modulo-10 check-digit rule, preventing its use in validation computations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    weightSequence: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSetExecutionMode = defineCreateObjectAction({
  objectType: objExecutionModeRecord,
  apiName: "set-execution-mode",
  displayName: "Set Execution Mode",
  description: "Updates the governed execution mode between VALIDATE_ONLY and VALIDATE_AND_EXECUTE with egress posture binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mode: reqStr(),
    governedByDigest: reqStr(),
    setAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
