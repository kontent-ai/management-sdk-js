import { SubscriptionModels, SubscriptionResponses } from '../../../lib';
import * as responseJson from '../fake-responses/subscriptions/fake-update-subscription-project.json';
import { cmClient, getTestClientWithHttpService, testSubscriptionId } from '../setup';

describe('Update subscription project', () => {
    const projectId = 'a7d24131-b0c5-4dda-ad78-c0b409951493';
    const expectedUrl = `https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/projects/${projectId}`;
    const requestData: SubscriptionModels.IUpdateSubscriptionProjectData = {
        name: 'Renamed project'
    };

    let response: SubscriptionResponses.UpdateSubscriptionProjectResponse;
    let putSpy: jasmine.Spy;

    beforeAll(async () => {
        const { client, httpService } = getTestClientWithHttpService(responseJson);
        putSpy = spyOn(httpService, 'putAsync').and.callThrough();

        response = await client.updateSubscriptionProject().byProjectId(projectId).withData(requestData).toPromise();
    });

    it(`url should be correct`, () => {
        const url = cmClient.updateSubscriptionProject().byProjectId('xProjectId').withData(requestData).getUrl();

        expect(url).toEqual(`https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/projects/xProjectId`);
    });

    it(`should send PUT request with data as body`, () => {
        expect(putSpy).toHaveBeenCalledOnceWith(
            jasmine.objectContaining({ url: expectedUrl, body: requestData }),
            jasmine.anything()
        );
    });

    it(`response should be instance of UpdateSubscriptionProjectResponse class`, () => {
        expect(response).toEqual(jasmine.any(SubscriptionResponses.UpdateSubscriptionProjectResponse));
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
