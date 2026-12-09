/**
 * Offline mock: builds the Send SMS request payload without calling the API.
 * Run: node scripts/mock-sms-payload.mjs
 */

const mockCredentials = {
	apiToken: 'mock-token-do-not-send',
};

const mockParameters = {
	header: 'WNV-OTP',
	phoneNumber: '2012345678',
	message: 'Your OTP is: 123456',
	usePackage: true,
};

const payload = {
	header: mockParameters.header,
	phoneNumber: mockParameters.phoneNumber,
	message: mockParameters.message,
	token: mockCredentials.apiToken,
	usePackage: mockParameters.usePackage,
};

const required = ['header', 'phoneNumber', 'message', 'token', 'usePackage'];
const missing = required.filter((key) => payload[key] === undefined || payload[key] === '');

if (missing.length > 0) {
	console.error('Missing required fields:', missing.join(', '));
	process.exit(1);
}

if (payload.usePackage !== true) {
	console.error('usePackage must be true');
	process.exit(1);
}

const expectedKeys = ['header', 'phoneNumber', 'message', 'token', 'usePackage'].sort();
const actualKeys = Object.keys(payload).sort();
if (JSON.stringify(expectedKeys) !== JSON.stringify(actualKeys)) {
	console.error('Unexpected payload keys:', actualKeys);
	process.exit(1);
}

console.log('Mock request');
console.log('  POST https://apimicroservices.wenova.fun/sms/package');
console.log('  Content-Type: application/json');
console.log('  Accept: application/json');
console.log('Payload (token redacted for display):');
console.log(
	JSON.stringify(
		{
			...payload,
			token: '[REDACTED]',
		},
		null,
		2,
	),
);
console.log('OK: payload shape matches Send SMS contract');
