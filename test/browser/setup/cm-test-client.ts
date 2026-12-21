import { IResponse, TestHttpService } from '@kontent-ai/core-sdk';
import { createManagementClient, ManagementClient } from '../../../lib';

export const testEnvironmentId: string = 'environmentId';
export const testSubscriptionId: string = 'subscriptionId';

export const testApiKey: string = 'managementTestApiKey';

export function useLiveTesting(): boolean {
    if (testApiKey) {
        return true;
    }
    return false;
}

export const cmClient: ManagementClient = createManagementClient({
    environmentId: testEnvironmentId,
    subscriptionId: testSubscriptionId,
    apiKey: testApiKey
});

export const getTestManagementClient = (environmentId: string, apiKey: string) =>
    createManagementClient({
        apiKey: apiKey,
        environmentId: environmentId
    });

export const cmTestClientWithInvalidApiKey: ManagementClient = createManagementClient({
    environmentId: testEnvironmentId,
    subscriptionId: testSubscriptionId,
    apiKey: testApiKey
});

export const getTestClientWithBaseKontentError: (errorJson: any) => ManagementClient = (errorJson: any) =>
    createManagementClient({
        environmentId: testEnvironmentId,
        apiKey: testApiKey,
        httpService: new TestHttpService({
            response: undefined,
            error: {
                isAxiosError: true,
                response: {
                    data: errorJson
                }
            }
        })
    });

/**
 * Returns the test client together with its `TestHttpService`, so that specs can spy on it and verify the
 * HTTP method, url and body of the request the SDK sends.
 */
export const getTestClientWithHttpService = (json: any): { client: ManagementClient; httpService: TestHttpService } => {
    const httpService = new TestHttpService({
        response: getResponseFromJson(json),
        error: undefined
    });

    return {
        client: createManagementClient({
            environmentId: testEnvironmentId,
            subscriptionId: testSubscriptionId,
            apiKey: testApiKey,
            httpService: httpService
        }),
        httpService: httpService
    };
};

export const getTestClientWithJson: (json: any) => ManagementClient = (json: any) =>
    getTestClientWithHttpService(json).client;

function getResponseFromJson(json: any): IResponse<any> {
    return {
        data: json,
        headers: [],
        rawResponse: json,
        status: 999,
        retryStrategy: {
            retryAttempts: 1,
            options: {}
        }
    };
}
