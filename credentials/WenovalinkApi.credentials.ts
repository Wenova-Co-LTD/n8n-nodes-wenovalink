
import type {
    IAuthenticateGeneric,
    ICredentialType,
    INodeProperties,
} from 'n8n-workflow';

export class WenovalinkApi implements ICredentialType {
    name = 'wenovalinkApi';

    displayName = 'Wenova Link API';

    documentationUrl =
        'https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink#credentials';

    properties: INodeProperties[] = [
        {
            displayName: 'API Token',
            name: 'apiKey',
            type: 'string',
            typeOptions: {
                password: true,
            },
            required: true,
            default: '',
            description: 'Your API Token from Wenova Link Dashboard',
        },
    ];

    authenticate: IAuthenticateGeneric = {
        type: 'generic',
        properties: {
            body: {
                token: '={{$credentials.apiKey}}',
            },
        },
    };
}
