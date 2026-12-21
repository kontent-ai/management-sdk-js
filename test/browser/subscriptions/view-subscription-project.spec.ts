import { SubscriptionModels, SubscriptionResponses } from '../../../lib';
import * as responseJson from '../fake-responses/subscriptions/fake-view-subscription-project.json';
import { cmClient, getTestClientWithJson, testSubscriptionId } from '../setup';

describe('View subscription project ', () => {
    let response: SubscriptionResponses.ViewSubscriptionProjectResponse;

    beforeAll(async () => {
        response = await getTestClientWithJson(responseJson).viewSubscriptionProject().byProjectId('x').toPromise();
    });

    it(`url should be correct`, () => {
        const idUrl = cmClient.viewSubscriptionProject().byProjectId('xProjectId').getUrl();

        expect(idUrl).toEqual(`https://manage.kontent.ai/v2/subscriptions/${testSubscriptionId}/projects/xProjectId`);
    });

    it(`deprecated environmentId should build the same url as byProjectId`, () => {
        const environmentIdUrl = cmClient.viewSubscriptionProject().environmentId('xProjectId').getUrl();
        const projectIdUrl = cmClient.viewSubscriptionProject().byProjectId('xProjectId').getUrl();

        expect(environmentIdUrl).toEqual(projectIdUrl);
    });

    it(`deprecated environmentId should return the project`, async () => {
        const environmentIdResponse = await getTestClientWithJson(responseJson)
            .viewSubscriptionProject()
            .environmentId('x')
            .toPromise();

        expect(environmentIdResponse).toEqual(jasmine.any(SubscriptionResponses.ViewSubscriptionProjectResponse));
        expect(environmentIdResponse.data.id).toEqual(responseJson.id);
    });

    it(`should reject path-traversal identifier values`, () => {
        expect(() => cmClient.viewSubscriptionProject().byProjectId('../users').getUrl()).toThrowError(
            /identifier value/
        );
        expect(() => cmClient.viewSubscriptionProject().byProjectId('a/b').getUrl()).toThrowError(/identifier value/);
        expect(() => cmClient.viewSubscriptionProject().byProjectId(' ').getUrl()).toThrowError(/identifier value/);
    });

    it(`response should be instance of ViewSubscriptionProjectResponse class`, () => {
        expect(response).toEqual(jasmine.any(SubscriptionResponses.ViewSubscriptionProjectResponse));
    });

    it(`response should contain debug data`, () => {
        expect(response.debug).toBeDefined();
    });

    it(`response should contain data`, () => {
        expect(response.data).toBeDefined();
        expect(response.data).toEqual(jasmine.any(SubscriptionModels.SubscriptionProject));
    });

    it(`properties should be mapped`, () => {
        const originalItem = responseJson;
        const item = response.data;

        expect(item.id).toEqual(originalItem.id);
        expect(item.isActive).toEqual(originalItem.is_active);
        expect(item.environments).toEqual(originalItem.environments);
        expect(item.name).toEqual(originalItem.name);
    });
});
