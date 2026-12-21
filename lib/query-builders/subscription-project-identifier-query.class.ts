import { IManagementClientConfig } from '../config';
import { Identifiers } from '../models';
import { ManagementQueryService } from '../services';
import { EnvironmentIdentifierQuery } from './environment-identifier-query.class';

/**
 * Identifies the project of `viewSubscriptionProject()`. It extends `EnvironmentIdentifierQuery` only so that code
 * written against 8.5 and earlier, where the method returned `EnvironmentIdentifierQuery`, still compiles.
 */
export class SubscriptionProjectIdentifierQuery<TResult> extends EnvironmentIdentifierQuery<TResult> {
    constructor(
        protected config: IManagementClientConfig,
        protected queryService: ManagementQueryService,
        protected buildProjectResult: (
            config: IManagementClientConfig,
            queryService: ManagementQueryService,
            identifier: Identifiers.ProjectIdentifier | Identifiers.EnvironmentIdentifier
        ) => TResult
    ) {
        super(config, queryService, buildProjectResult);
    }

    /**
     * Id identifier
     * @param id Id of the project
     */
    byProjectId(id: string): TResult {
        return this.buildProjectResult(
            this.config,
            this.queryService,
            new Identifiers.ProjectIdentifier(Identifiers.ProjectIdentifierEnum.Id, id)
        );
    }

    /**
     * Id identifier
     * @param environmentId Id of the project
     * @deprecated The value is a project id. Use `byProjectId()` instead.
     */
    environmentId(environmentId: string): TResult {
        return this.byProjectId(environmentId);
    }
}
