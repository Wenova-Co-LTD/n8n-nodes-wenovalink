import type {
	ICredentialDataDecryptedObject,
	ICredentialsDecrypted,
	ICredentialTestFunctions,
	INodeCredentialTestResult,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';
import { smsDescription } from './resources/sms';

// SMS has billing side effects; omit usableAsTool (types do not allow `false`).
// eslint-disable-next-line @n8n/community-nodes/node-usable-as-tool -- not an AI tool
export class Wenovalink implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Wenova Link',
		name: 'wenovalink',
		icon: { light: 'file:wenovalink.svg', dark: 'file:wenovalink.dark.svg' },
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Send SMS messages using Wenova Link',
		defaults: {
			name: 'Wenova Link',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'wenovalinkApi',
				required: true,
				testedBy: 'wenovalinkApiCredentialTest',
			},
		],
		requestDefaults: {
			baseURL: 'https://apimicroservices.wenova.fun',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'SMS',
						value: 'sms',
					},
				],
				default: 'sms',
			},
			...smsDescription,
		],
	};

	methods = {
		credentialTest: {
			async wenovalinkApiCredentialTest(
				this: ICredentialTestFunctions,
				credential: ICredentialsDecrypted,
			): Promise<INodeCredentialTestResult> {
				const data = credential.data as ICredentialDataDecryptedObject | undefined;
				const apiToken = typeof data?.apiToken === 'string' ? data.apiToken.trim() : '';

				if (!apiToken) {
					return {
						status: 'Error',
						message: 'API Token is required',
					};
				}

				// Intentionally no HTTP call: testing via Send SMS would incur charges.
				return {
					status: 'OK',
					message: 'API Token is set. Send a test SMS from a workflow to verify delivery.',
				};
			},
		},
	};
}
