import { SubscriptionModels, SubscriptionResponses } from '../../../lib';
import * as responseJson from '../fake-responses/subscriptions/fake-list-subscription-datacenters.json';
import { cmClient, getTestClientWithHttpService, testSubscriptionId } from '../setup';

describe('List subscription datacenters', () => {
    const expectedUrl = `https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/datacenters`;

    let response: SubscriptionResponses.SubscriptionDatacentersListResponse;
    let getSpy: jasmine.Spy;

    beforeAll(async () => {
        const { client, httpService } = getTestClientWithHttpService(responseJson);
        getSpy = spyOn(httpService, 'getAsync').and.callThrough();

        response = await client.listSubscriptionDatacenters().toPromise();
    });

    it(`url should be correct`, () => {
        const url = cmClient.listSubscriptionDatacenters().getUrl();

        expect(url).toEqual(expectedUrl);
    });

    it(`should send GET request`, () => {
        expect(getSpy).toHaveBeenCalledOnceWith(jasmine.objectContaining({ url: expectedUrl }), jasmine.anything());
    });

    it(`response should be instance of SubscriptionDatacentersListResponse class`, () => {
        expect(response).toEqual(jasmine.any(SubscriptionResponses.SubscriptionDatacentersListResponse));
    });

    it(`response should contain debug data`, () => {
        expect(response.debug).toBeDefined();
    });

    it(`properties should be mapped`, () => {
        expect(response.data.length).toEqual(responseJson.length);

        for (const datacenter of response.data) {
            const originalItem = responseJson.find((m) => m.id === datacenter.id);

            if (!originalItem) {
                throw Error(`Datacenter with id '${datacenter.id}' was not found in fake response`);
            }

            expect(datacenter).toEqual(jasmine.any(SubscriptionModels.SubscriptionDatacenter));
            expect(datacenter.id).toEqual(originalItem.id);
            expect(datacenter.name).toEqual(originalItem.name);
        }
    });
});
