import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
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
}
