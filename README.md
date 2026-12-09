# n8n-nodes-wenovalink

<p align="center">
  <img src="docs/logos/wenovalink-wordmark.svg" alt="Wenova Link" width="280" />
</p>

This is an n8n community node. It lets you send SMS messages with [Wenova Link](https://wenova.fun) in your n8n workflows.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.

[Installation](#installation)  
[Operations](#operations)  
[Credentials](#credentials)  
[Compatibility](#compatibility)  
[Usage](#usage)  
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

### SMS

| Operation | Description |
| --- | --- |
| **Send SMS** | Send an SMS via `POST /sms/package` |

Parameters:

| Field | Required | Description |
| --- | --- | --- |
| Sender ID (`header`) | Yes | Sender ID shown to the recipient (e.g. `WNV-OTP`) |
| Phone Number (`phoneNumber`) | Yes | Recipient phone number (e.g. `2012345678`) |
| Message (`message`) | Yes | SMS text body |

`usePackage` is always sent as `true` and is not shown in the UI. The API token from credentials is added to the request body as `token`.

## Credentials

Create a **Wenova Link API** credential and paste your API token from the Wenova Link dashboard.

- The token is stored as a password field in n8n.
- It is sent only in the JSON body as `token`.
- It is never written to node output or logs by this package.
- Credential “Test” only checks that a token is present. It does **not** call the SMS API (to avoid accidental charges).

## Compatibility

Requires n8n **2.46.1** or later (`toPathSegment` / current community node tooling).

## Usage

1. Add the **Wenova Link** node to a workflow.
2. Select resource **SMS** and operation **Send SMS**.
3. Connect a **Wenova Link API** credential.
4. Set Sender ID, Phone Number, and Message (expressions from previous nodes are supported).
5. Execute the workflow.

Example body sent to the API:

```json
{
  "header": "WNV-OTP",
  "phoneNumber": "2012345678",
  "message": "Your OTP is: 123456",
  "token": "<from credentials>",
  "usePackage": true
}
```

Billing, authorization, and package deduction are handled entirely by the Wenova Link backend. This node does not expose wallet, balance, or top-up operations.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [Wenova Link](https://wenova.fun)
