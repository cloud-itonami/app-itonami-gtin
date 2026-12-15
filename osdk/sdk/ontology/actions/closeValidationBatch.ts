import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeValidationBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchLabel: {
      displayName: 'BatchLabel';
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
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalProcessed: {
      displayName: 'TotalProcessed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    validCount: {
      displayName: 'ValidCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Finalises a ValidationBatch by recording the totalProcessed, validCount, and marking the batch as complete.
   */
  export interface Params {
    readonly batchLabel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalProcessed: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalises a ValidationBatch by recording the totalProcessed, validCount, and marking the batch as complete.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeValidationBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeValidationBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalises a ValidationBatch by recording the totalProcessed, validCount, and marking the batch as complete.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} totalProcessed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} validCount
 */
export interface closeValidationBatch extends ActionDefinition<closeValidationBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeValidationBatch';
    description: 'Finalises a ValidationBatch by recording the totalProcessed, validCount, and marking the batch as complete.';
    displayName: 'Close Validation Batch';
    modifiedEntities: {
      ValidationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: closeValidationBatch.ParamsDefinition;
    rid: 'ri.action.close-validation-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-validation-batch';

    signatures: closeValidationBatch.Signatures;
  };
  apiName: 'closeValidationBatch';
  type: 'action';
  unsanitizedApiName: 'close-validation-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeValidationBatch: closeValidationBatch = {
  apiName: 'closeValidationBatch',
  type: 'action',
  unsanitizedApiName: 'close-validation-batch',
  osdkMetadata: $osdkMetadata,
};
