import type { INodeProperties } from 'n8n-workflow';

const showOnlyForSmsSend = {
	resource: ['sms'],
	operation: ['send'],
};

export const smsSendDescription: INodeProperties[] = [
	{
		displayName: 'Sender ID',
		name: 'header',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'WNV-OTP',
		description: 'Sender ID shown on the recipient device',
		displayOptions: {
			show: showOnlyForSmsSend,
		},
		routing: {
			send: {
				type: 'body',
				property: 'header',
			},
		},
	},
	{
		displayName: 'Phone Number',
		name: 'phoneNumber',
		type: 'string',
		required: true,
		default: '',
		placeholder: '2012345678',
		description: 'Recipient phone number',
		displayOptions: {
			show: showOnlyForSmsSend,
		},
		routing: {
			send: {
				type: 'body',
				property: 'phoneNumber',
			},
		},
	},
	{
		displayName: 'Message',
		name: 'message',
		type: 'string',
		required: true,
		default: '',
		typeOptions: {
			rows: 4,
		},
		description: 'SMS message body',
		displayOptions: {
			show: showOnlyForSmsSend,
		},
		routing: {
			send: {
				type: 'body',
				property: 'message',
			},
		},
	},
	{
		displayName: 'Use Package',
		name: 'usePackage',
		type: 'hidden',
		default: true,
		displayOptions: {
			show: showOnlyForSmsSend,
		},
		routing: {
			send: {
				type: 'body',
				property: 'usePackage',
			},
		},
	},
];
