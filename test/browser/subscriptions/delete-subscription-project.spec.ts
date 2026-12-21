import { BaseResponses } from '../../../lib';
import { cmClient, getTestClientWithHttpService, testSubscriptionId } from '../setup';

describe('Delete subscription project', () => {
    const expectedUrl = `https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/projects/xProjectId`;

    let response: BaseResponses.EmptyContentManagementResponse;
    let deleteSpy: jasmine.Spy;

    beforeAll(async () => {
        const { client, httpService } = getTestClientWithHttpService(undefined);
        deleteSpy = spyOn(httpService, 'deleteAsync').and.callThrough();

        response = await client.deleteSubscriptionProject().byProjectId('xProjectId').toPromise();
    });

    it(`url should be correct`, () => {
        const url = cmClient.deleteSubscriptionProject().byProjectId('xProjectId').getUrl();

        expect(url).toEqual(expectedUrl);
    });

    it(`should send DELETE request`, () => {
        expect(deleteSpy).toHaveBeenCalledOnceWith(jasmine.objectContaining({ url: expectedUrl }), jasmine.anything());
    });

    it(`response should be instance of EmptyContentManagementResponse class`, () => {
        expect(response).toEqual(jasmine.any(BaseResponses.EmptyContentManagementResponse));
    });

    it(`response should contain debug data`, () => {
        expect(response.debug).toBeDefined();
    });

    it(`response should be empty`, () => {
        expect(response.data).toBeUndefined();
    });
});
