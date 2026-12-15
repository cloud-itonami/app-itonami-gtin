import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateFormatProfile {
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
    expectedLength: {
      displayName: 'ExpectedLength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    formatName: {
      displayName: 'FormatName';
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
      nullable: true;
      type: 'boolean';
    };
    padToLength: {
      displayName: 'PadToLength';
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
  };

  /**
   * Sets isActive to true on a FormatProfile, making it available for barcode validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedLength: ActionParam.PrimitiveType<'integer'>;

    readonly formatName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly padToLength: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to true on a FormatProfile, making it available for barcode validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateFormatProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateFormatProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to true on a FormatProfile, making it available for barcode validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} expectedLength
 * @param {ActionParam.PrimitiveType<"string">} formatName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} padToLength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateFormatProfile extends ActionDefinition<activateFormatProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateFormatProfile';
    description: 'Sets isActive to true on a FormatProfile, making it available for barcode validation.';
    displayName: 'Activate Format Profile';
    modifiedEntities: {
      FormatProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: activateFormatProfile.ParamsDefinition;
    rid: 'ri.action.activate-format-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-format-profile';

    signatures: activateFormatProfile.Signatures;
  };
  apiName: 'activateFormatProfile';
  type: 'action';
  unsanitizedApiName: 'activate-format-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateFormatProfile: activateFormatProfile = {
  apiName: 'activateFormatProfile',
  type: 'action',
  unsanitizedApiName: 'activate-format-profile',
  osdkMetadata: $osdkMetadata,
};
