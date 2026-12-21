import { IManagementClientConfig } from '../config';
import { Identifiers } from '../models';
import { ManagementQueryService } from '../services';

export class ProjectIdentifierQuery<TResult> {
    constructor(
        protected config: IManagementClientConfig,
        protected queryService: ManagementQueryService,
        protected buildResult: (
            config: IManagementClientConfig,
            queryService: ManagementQueryService,
            identifier: Identifiers.ProjectIdentifier
        ) => TResult
    ) {}

    /**
     * Id identifier
     * @param id Id of the project
     */
    byProjectId(id: string): TResult {
        return this.buildResult(
            this.config,
            this.queryService,
            new Identifiers.ProjectIdentifier(Identifiers.ProjectIdentifierEnum.Id, id)
        );
    }
}
