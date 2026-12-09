# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.3] - 2026-12-09

### Fixed

- Set `usableAsTool: true` to satisfy `@n8n/community-nodes/node-usable-as-tool` verification
- Removed the previous ESLint suppression for that rule

### Changed

- Documented that AI Agent workflows should require human approval before sending SMS

## [1.0.2] - 2026-12-09

### Fixed

- Added declarative credential verification via `POST /sms/token/verify`
- Resolved n8n Creator Portal “Missing credential test” finding
- Removed the local-only credential test that only checked for a non-empty token

### Changed

- Credential Test now validates the API Token against the Wenova Link API without sending SMS or incurring SMS charges

## [1.0.0] - 2026-12-09

### Added

- Initial public release of the Wenova Link community node for n8n
- Send SMS operation (`POST /sms/package`) for OTP and transactional messaging
- Secure Wenova Link API credentials with password-protected API Token storage
- Light and dark mode node icons
- Declarative node integration for n8n workflow automation
- Documentation for installation, credentials, usage, security, and troubleshooting

[1.0.3]: https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink/releases/tag/v1.0.3
[1.0.2]: https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink/releases/tag/v1.0.2
[1.0.0]: https://github.com/Wenova-Co-LTD/n8n-nodes-wenovalink/releases/tag/v1.0.0
