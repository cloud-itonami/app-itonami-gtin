import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateModulo10Rule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    modulus: {
      displayName: 'Modulus';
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
    versionLabel: {
      displayName: 'VersionLabel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    weightSequence: {
      displayName: 'WeightSequence';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets isActive to false on a Modulo10Rule, preventing it from being applied to new validations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly modulus: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionLabel?: ActionParam.PrimitiveType<'string'> | null;

    readonly weightSequence: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on a Modulo10Rule, preventing it from being applied to new validations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateModulo10Rule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateModulo10Rule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to false on a Modulo10Rule, preventing it from being applied to new validations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"integer">} modulus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [versionLabel]
 * @param {ActionParam.PrimitiveType<"string">} weightSequence
 */
export interface deactivateModulo10Rule extends ActionDefinition<deactivateModulo10Rule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateModulo10Rule';
    description: 'Sets isActive to false on a Modulo10Rule, preventing it from being applied to new validations.';
    displayName: 'Deactivate Modulo-10 Rule';
    modifiedEntities: {
      Modulo10Rule: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateModulo10Rule.ParamsDefinition;
    rid: 'ri.action.deactivate-modulo10-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-modulo10-rule';

    signatures: deactivateModulo10Rule.Signatures;
  };
  apiName: 'deactivateModulo10Rule';
  type: 'action';
  unsanitizedApiName: 'deactivate-modulo10-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateModulo10Rule: deactivateModulo10Rule = {
  apiName: 'deactivateModulo10Rule',
  type: 'action',
  unsanitizedApiName: 'deactivate-modulo10-rule',
  osdkMetadata: $osdkMetadata,
};
