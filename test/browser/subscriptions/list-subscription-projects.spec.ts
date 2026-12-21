import { SubscriptionResponses } from '../../../lib';
import * as responseJson from '../fake-responses/subscriptions/fake-list-subscription-projects.json';
import { cmClient, getTestClientWithJson, testSubscriptionId } from '../setup';

describe('List subscription projects', () => {
    let response: SubscriptionResponses.SubscriptionProjectsListResponse;
    beforeAll(async () => {
        response = await getTestClientWithJson(responseJson).listSubscriptionProjects().toPromise();
    });

    it(`url should be correct`, () => {
        const listUrl = cmClient.listSubscriptionProjects().getUrl();

        expect(listUrl).toEqual(`https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/projects`);
    });

    it(`response should be instance of SubscriptionProjectsListResponse class`, () => {
        expect(response).toEqual(jasmine.any(SubscriptionResponses.SubscriptionProjectsListResponse));
    });

    it(`response should contain debug data`, () => {
        expect(response.debug).toBeDefined();
    });

    it(`response should contain data`, () => {
        expect(response.data).toBeDefined();
    });

    it(`properties should be mapped`, () => {
        expect(Array.isArray(response.data.items)).toBeTruthy();
        expect(response.data.pagination.continuationToken).toEqual(response.data.pagination.continuationToken);
        expect(response.data.pagination.nextPage).toEqual(response.data.pagination.nextPage);
        expect(response.data.items.length).toEqual(responseJson.projects.length);

        response.data.items.forEach((m) => {
            // find original item
            const originalItem = responseJson.projects.find((s) => s.id === m.id);

            if (!originalItem) {
                throw Error(`Project with id '${m.id}' was not found in fake response`);
            }

            expect(m.isActive).toEqual(originalItem.is_active);
            expect(m.id).toEqual(originalItem.id);
            expect(m.name).toEqual(originalItem.name);
            expect(m.datacenter).toEqual(originalItem.datacenter);
            expect(Array.isArray(m.environments)).toBeTruthy();
            expect(m.environments.length).toEqual(originalItem.environments.length);

            m.environments.forEach((environment) => {
                const originalEnvironment = originalItem.environments.find((s) => s.id === environment.id);

                if (!originalEnvironment) {
                    throw Error(`Environment with id '${environment.id}' was not found in fake response`);
                }

                expect(environment.name).toEqual(originalEnvironment.name);
                expect(environment.isProduction).toEqual(originalEnvironment.is_production);
            });
        });
    });
});
