import { SubscriptionModels, SubscriptionResponses } from '../../../lib';
import * as responseJson from '../fake-responses/subscriptions/fake-add-subscription-project.json';
import { cmClient, getTestClientWithHttpService, testSubscriptionId } from '../setup';

describe('Add subscription project', () => {
    const expectedUrl = `https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/projects`;
    const requestData: SubscriptionModels.IAddSubscriptionProjectData = {
        name: 'New project',
        datacenter: { id: 'au-01' }
    };

    let response: SubscriptionResponses.AddSubscriptionProjectResponse;
    let postSpy: jasmine.Spy;

    beforeAll(async () => {
        const { client, httpService } = getTestClientWithHttpService(responseJson);
        postSpy = spyOn(httpService, 'postAsync').and.callThrough();

        response = await client.addSubscriptionProject().withData(requestData).toPromise();
    });

    it(`url should be correct`, () => {
        const url = cmClient.addSubscriptionProject().withData(requestData).getUrl();

        expect(url).toEqual(expectedUrl);
    });

    it(`should send POST request with data as body`, () => {
        expect(postSpy).toHaveBeenCalledOnceWith(
            jasmine.objectContaining({ url: expectedUrl, body: requestData }),
            jasmine.anything()
        );
    });

    it(`response should be instance of AddSubscriptionProjectResponse class`, () => {
        expect(response).toEqual(jasmine.any(SubscriptionResponses.AddSubscriptionProjectResponse));
    });

    it(`response should contain debug data`, () => {
        expect(response.debug).toBeDefined();
    });

    it(`response should contain data`, () => {
        expect(response.data).toBeDefined();
        expect(response.data).toEqual(jasmine.any(SubscriptionModels.SubscriptionProject));
    });

    it(`properties should be mapped`, () => {
        const item = response.data;

        expect(item.id).toEqual(responseJson.id);
        expect(item.name).toEqual(responseJson.name);
        expect(item.isActive).toEqual(responseJson.is_active);
        expect(item.datacenter).toEqual(responseJson.datacenter);
        expect(item.environments.length).toEqual(responseJson.environments.length);

        item.environments.forEach((environment) => {
            const originalEnvironment = responseJson.environments.find((s) => s.id === environment.id);

            if (!originalEnvironment) {
                throw Error(`Environment with id '${environment.id}' was not found in fake response`);
            }

            expect(environment.name).toEqual(originalEnvironment.name);
            expect(environment.isProduction).toEqual(originalEnvironment.is_production);
        });
    });
});
