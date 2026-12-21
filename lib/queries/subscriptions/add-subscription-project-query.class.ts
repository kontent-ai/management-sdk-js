import { IManagementClientConfig } from '../../config';
import { SubscriptionModels } from '../../models';
import { SubscriptionResponses } from '../../responses';
import { ManagementQueryService } from '../../services';
import { BaseQuery } from '../base-query';

export class AddSubscriptionProjectQuery extends BaseQuery<SubscriptionResponses.AddSubscriptionProjectResponse> {
    constructor(
        protected config: IManagementClientConfig,
        protected queryService: ManagementQueryService,
        public data: SubscriptionModels.IAddSubscriptionProjectData
    ) {
        super(config, queryService);
    }

    toPromise(): Promise<SubscriptionResponses.AddSubscriptionProjectResponse> {
        return this.queryService.addSubscriptionProjectAsync(this.getUrl(), this.queryConfig, this.data);
    }

    protected getAction(): string {
        return this.apiEndpoints.addSubscriptionProject();
    }
}
