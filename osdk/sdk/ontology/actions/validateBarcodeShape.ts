import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateBarcodeShape {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalDigits: {
      displayName: 'CanonicalDigits';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declaredFormat: {
      displayName: 'DeclaredFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    rawInput: {
      displayName: 'RawInput';
      multiplicity: false;
      nullable: false;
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
   * Runs the modulo-10 check-digit and length validation on a BarcodeIdentifier, producing a ValidationResult linked to the barcode.
   */
  export interface Params {
    readonly canonicalDigits: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredFormat: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rawInput: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the modulo-10 check-digit and length validation on a BarcodeIdentifier, producing a ValidationResult linked to the barcode.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateBarcodeShape.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateBarcodeShape.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the modulo-10 check-digit and length validation on a BarcodeIdentifier, producing a ValidationResult linked to the barcode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canonicalDigits
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declaredFormat
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} rawInput
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateBarcodeShape extends ActionDefinition<validateBarcodeShape.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateBarcodeShape';
    description: 'Runs the modulo-10 check-digit and length validation on a BarcodeIdentifier, producing a ValidationResult linked to the barcode.';
    displayName: 'Validate Barcode Shape';
    modifiedEntities: {
      BarcodeIdentifier: {
        created: true;
        modified: false;
      };
    };
    parameters: validateBarcodeShape.ParamsDefinition;
    rid: 'ri.action.validate-barcode-shape';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-barcode-shape';

    signatures: validateBarcodeShape.Signatures;
  };
  apiName: 'validateBarcodeShape';
  type: 'action';
  unsanitizedApiName: 'validate-barcode-shape';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateBarcodeShape: validateBarcodeShape = {
  apiName: 'validateBarcodeShape',
  type: 'action',
  unsanitizedApiName: 'validate-barcode-shape',
  osdkMetadata: $osdkMetadata,
};
