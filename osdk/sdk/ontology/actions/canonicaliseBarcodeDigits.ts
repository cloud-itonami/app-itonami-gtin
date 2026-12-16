import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace canonicaliseBarcodeDigits {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalCode: {
      displayName: 'CanonicalCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    digitCount: {
      displayName: 'DigitCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gtinFormat: {
      displayName: 'GtinFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isShapeValid: {
      displayName: 'IsShapeValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rawCode: {
      displayName: 'RawCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Left-zero-pads the raw barcode code to 14 digits and stores the canonical form.
   */
  export interface Params {
    readonly canonicalCode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly digitCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gtinFormat: ActionParam.PrimitiveType<'string'>;

    readonly isShapeValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly rawCode: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Left-zero-pads the raw barcode code to 14 digits and stores the canonical form.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: canonicaliseBarcodeDigits.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<canonicaliseBarcodeDigits.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Left-zero-pads the raw barcode code to 14 digits and stores the canonical form.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canonicalCode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [digitCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gtinFormat
 * @param {ActionParam.PrimitiveType<"boolean">} [isShapeValid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} rawCode
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface canonicaliseBarcodeDigits extends ActionDefinition<canonicaliseBarcodeDigits.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'canonicaliseBarcodeDigits';
    description: 'Left-zero-pads the raw barcode code to 14 digits and stores the canonical form.';
    displayName: 'Canonicalise Barcode Digits';
    modifiedEntities: {
      BarcodeIdentifier: {
        created: true;
        modified: false;
      };
    };
    parameters: canonicaliseBarcodeDigits.ParamsDefinition;
    rid: 'ri.action.canonicalise-barcode-digits';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'canonicalise-barcode-digits';

    signatures: canonicaliseBarcodeDigits.Signatures;
  };
  apiName: 'canonicaliseBarcodeDigits';
  type: 'action';
  unsanitizedApiName: 'canonicalise-barcode-digits';
  osdkMetadata: typeof $osdkMetadata;
}

export const canonicaliseBarcodeDigits: canonicaliseBarcodeDigits = {
  apiName: 'canonicaliseBarcodeDigits',
  type: 'action',
  unsanitizedApiName: 'canonicalise-barcode-digits',
  osdkMetadata: $osdkMetadata,
};
