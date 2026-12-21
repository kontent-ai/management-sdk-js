import { BaseResponses } from '../../../lib';
import { cmClient, getTestClientWithHttpService, testSubscriptionId } from '../setup';

describe('Restore subscription project', () => {
    const expectedUrl = `https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/projects/xProjectId/restore`;

    let response: BaseResponses.EmptyContentManagementResponse;
    let putSpy: jasmine.Spy;

    beforeAll(async () => {
        const { client, httpService } = getTestClientWithHttpService(undefined);
        putSpy = spyOn(httpService, 'putAsync').and.callThrough();

        response = await client.restoreSubscriptionProject().byProjectId('xProjectId').toPromise();
    });

    it(`url should be correct`, () => {
        const url = cmClient.restoreSubscriptionProject().byProjectId('xProjectId').getUrl();

        expect(url).toEqual(expectedUrl);
    });

    it(`should send PUT request with empty body`, () => {
        expect(putSpy).toHaveBeenCalledOnceWith(
            jasmine.objectContaining({ url: expectedUrl, body: {} }),
            jasmine.anything()
        );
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
