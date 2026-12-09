# n8n-nodes-wenovalink

<p align="center">
  <img src="docs/logos/wenovalink-wordmark.svg" alt="Wenova Link" width="280" />
</p>

<p align="center">
  <strong>Community node for sending SMS with Wenova Link in n8n workflows</strong>
</p>

<p align="center">
  <a href="https://wenovalink.com">Website</a> ·
  <a href="https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink">GitHub</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#license">License</a>
</p>

---

## Introduction

[Wenova Link](https://wenovalink.com) is an SMS OTP and messaging API platform operated by **WENOVA CO., LTD.** It helps businesses in Laos and the region send one-time passwords and transactional SMS through a simple HTTPS API.

This repository provides **`n8n-nodes-wenovalink`**, an [n8n](https://n8n.io/) community node that connects your workflows to Wenova Link so you can send SMS as part of automation.

> This package is a community integration. It is **not** an official n8n product and does **not** claim n8n partnership or verified status.

## Product overview

| Item | Detail |
| --- | --- |
| Package | `n8n-nodes-wenovalink` |
| Node display name | Wenova Link |
| Resource | SMS |
| Operation (v1.0.0) | Send SMS |
| Auth | API Token (n8n Credentials) |
| License | MIT |

n8n is a fair-code licensed workflow automation platform. Install this community node to call Wenova Link from the n8n editor without writing custom HTTP Request nodes for the basic Send SMS flow.

## Features

- Send SMS through Wenova Link from any n8n workflow
- Secure API Token credential stored by n8n (password field)
- Declarative REST integration over HTTPS
- Light and dark mode icons for the n8n canvas
- Expression support for Sender ID, phone number, and message
- No wallet, balance, top-up, delivery-status, or user-management operations in this release

## Requirements

- n8n **2.46.1** or later
- A Wenova Link account and API Token from the [Wenova Link](https://wenovalink.com) dashboard
- Network access from your n8n instance to the Wenova Link API

## Installation

Follow the official guide: [Install community nodes](https://docs.n8n.io/integrations/community-nodes/installation/).

### n8n Editor UI

1. Open **Settings → Community Nodes**
2. Select **Install**
3. Enter `n8n-nodes-wenovalink`
4. Accept the prompts and complete installation
5. Restart n8n if your environment requires it
6. Search for **Wenova Link** in the node panel

### Manual / self-hosted

```bash
npm install n8n-nodes-wenovalink
```

Ensure your n8n instance is configured to load community packages, then restart n8n.

## API Token configuration

1. Sign in to [Wenova Link](https://wenovalink.com) and copy your **API Token** from the dashboard.
2. In n8n, open **Credentials → Add credential**.
3. Choose **Wenova Link API**.
4. Paste the token into the **API Token** field.
5. Save the credential.

### Credential behavior

- The token is stored by n8n as a password-type secret.
- On each Send SMS request, the node adds the token to the JSON body as `token`.
- This package does not hardcode tokens and does not write the token to node output.
- The credential **Test** action calls `POST /sms/token/verify` to validate the API Token with Wenova Link. This check does **not** send SMS and does **not** incur SMS charges.
- A valid token returns HTTP 200. An invalid token returns HTTP 401. A forbidden account returns HTTP 403.

## Send SMS operation

| Field | Parameter | Required | Description |
| --- | --- | --- | --- |
| Sender ID | `header` | Yes | Sender ID shown to the recipient (example: `WNV-OTP`) |
| Phone Number | `phoneNumber` | Yes | Recipient number (example: `2012345678`) |
| Message | `message` | Yes | SMS text body (multiline) |

Internal request behavior (not shown in the UI):

- `usePackage` is always sent as `true`
- `token` is injected from credentials
- Method: `POST`
- Path: `/sms/package`
- Headers: `Accept: application/json`, `Content-Type: application/json`

Authorization, package usage, and billing are handled by the Wenova Link backend.

## Example workflow

A common OTP flow:

1. **Webhook** or **Form Trigger** — receive a phone number from your app
2. **Code** / **Set** — generate or prepare an OTP value
3. **Wenova Link** — Send SMS with:
   - Sender ID: `WNV-OTP`
   - Phone Number: expression from the trigger
   - Message: expression that includes the OTP
4. **Respond to Webhook** (optional) — return success to the caller

Example message expression:

```text
={{ "Your OTP is: " + $json.otp }}
```

Example phone number expression:

```text
={{ $json.phoneNumber }}
```

## Usage examples

### Static values

| Field | Value |
| --- | --- |
| Sender ID | `WNV-OTP` |
| Phone Number | `2012345678` |
| Message | `Your OTP is: 123456` |

### Dynamic values from a previous node

| Field | Expression |
| --- | --- |
| Sender ID | `={{ $json.senderId }}` |
| Phone Number | `={{ $json.phoneNumber }}` |
| Message | `={{ $json.message }}` |

### Conceptual request body

The node sends a JSON body equivalent to:

```json
{
  "header": "WNV-OTP",
  "phoneNumber": "2012345678",
  "message": "Your OTP is: 123456",
  "token": "<from n8n credentials>",
  "usePackage": true
}
```

Never commit real tokens to source control. Use n8n Credentials only.

## Security considerations

- Store the API Token only in n8n Credentials, never in workflow JSON committed to git.
- Traffic uses HTTPS to the Wenova Link API.
- Required fields are enforced before the request is sent.
- Do not enable uncontrolled automatic retries for SMS without deduplication; duplicate sends can message users more than once and may incur charges.
- This node does not expose wallet, balance, top-up, or delivery-status APIs.
- Treat n8n execution logs and error payloads carefully; avoid logging credential values in custom nodes or Code nodes downstream.
- Restrict who can edit workflows that send SMS in shared n8n instances.
- When using Wenova Link as an AI Agent tool, require human approval before any Send SMS action. Unsupervised agent sends can message real recipients and consume SMS package credit.

## Troubleshooting

| Issue | What to check |
| --- | --- |
| Node not visible | Confirm the package is installed under Community Nodes and restart n8n if needed |
| Credential errors | Ensure the API Token is pasted correctly and the credential is selected on the node |
| HTTP / API errors | Read the error message returned by n8n; verify Sender ID, phone format, message content, and account status in Wenova Link |
| Message not received | Confirm the phone number format expected by Wenova Link and check your Wenova Link dashboard / account package |
| Unexpected charges | Remember that each successful Send SMS may consume package credit on the Wenova Link side |

If problems continue, contact Wenova Link support via [wenovalink.com](https://wenovalink.com) and include the n8n execution timestamp (without sharing your API Token).

## Compatibility

- Tested against current n8n community-node tooling
- Requires n8n **2.46.1+**

## Development

```bash
npm install
npm run build
npm run lint
npm run dev
```

`npm run dev` starts n8n with this node loaded for local testing (Docker or Podman required by `@n8n/node-cli`).

## Links

- Official website: [https://wenovalink.com](https://wenovalink.com)
- GitHub repository: [https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink](https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink)
- n8n community nodes docs: [https://docs.n8n.io/integrations/community-nodes/](https://docs.n8n.io/integrations/community-nodes/)

## Version history

See [CHANGELOG.md](./CHANGELOG.md).

## License

This project is licensed under the [MIT License](./LICENSE).

Copyright (c) 2026 WENOVA CO., LTD.
