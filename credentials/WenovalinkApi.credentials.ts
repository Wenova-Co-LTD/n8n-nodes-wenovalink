import type { IAuthenticateGeneric, Icon, ICredentialType, INodeProperties } from 'n8n-workflow';

export class WenovalinkApi implements ICredentialType {
	name = 'wenovalinkApi';

	displayName = 'Wenova Link API';

	icon: Icon = {
		light: 'file:../nodes/Wenovalink/wenovalink.svg',
		dark: 'file:../nodes/Wenovalink/wenovalink.dark.svg',
	};

	documentationUrl =
		'https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink?tab=readme-ov-file#api-token-configuration';

	properties: INodeProperties[] = [
		{
			displayName: 'API Token',
			name: 'apiToken',
			type: 'string',
			typeOptions: {
				password: true,
			},
			required: true,
			default: '',
			description: 'API token from the Wenova Link dashboard. Sent as token in the request body.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			body: {
				token: '={{$credentials.apiToken}}',
			},
		},
	};
}
