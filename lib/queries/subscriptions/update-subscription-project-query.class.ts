import { IManagementClientConfig } from '../../config';
import { Identifiers, SubscriptionModels } from '../../models';
import { SubscriptionResponses } from '../../responses';
import { ManagementQueryService } from '../../services';
import { BaseQuery } from '../base-query';

export class UpdateSubscriptionProjectQuery extends BaseQuery<SubscriptionResponses.UpdateSubscriptionProjectResponse> {
    constructor(
        protected config: IManagementClientConfig,
        protected queryService: ManagementQueryService,
        public identifier: Identifiers.ProjectIdentifier,
        public data: SubscriptionModels.IUpdateSubscriptionProjectData
    ) {
        super(config, queryService);
    }

    toPromise(): Promise<SubscriptionResponses.UpdateSubscriptionProjectResponse> {
        return this.queryService.updateSubscriptionProjectAsync(this.getUrl(), this.queryConfig, this.data);
    }

    protected getAction(): string {
        return this.apiEndpoints.updateSubscriptionProject(this.identifier);
    }
}
