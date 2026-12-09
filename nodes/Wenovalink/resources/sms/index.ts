import type { INodeProperties } from 'n8n-workflow';
import { smsSendDescription } from './send';

const showOnlyForSms = {
	resource: ['sms'],
};

export const smsDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForSms,
		},
		options: [
			{
				name: 'Send SMS',
				value: 'send',
				action: 'Send SMS',
				description: 'Send an SMS message',
				routing: {
					request: {
						method: 'POST',
						url: '/sms/package',
					},
				},
			},
		],
		default: 'send',
	},
	...smsSendDescription,
];
