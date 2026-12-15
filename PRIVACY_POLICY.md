# Privacy Policy for The Data Game

**Last Updated:** December 15, 2026

## Overview

The Data Game ("the Extension") is committed to protecting your privacy. This privacy policy explains how we handle information when you use our Chrome extension.

## Data Collection

**We do NOT transmit any data to external servers, collect analytics, or track your browsing.**

The Extension operates entirely locally on your device and does not communicate with any external servers.

## Information Stored Locally

The Extension stores the following information **locally on your device only**:

### 1. Profile Values
Your self-selected profile values used to estimate the value of your data:
- Gender
- Age
- Ethnicity
- Income

### 2. Data Worth
The computed estimate of your data value, derived from your profile values (based on US & UK national representation surveys from YouGov).

### 3. Statistics
- "Saved this month" balance (resets at the start of each month)
- "Total saved" balance

**Important:** This data never leaves your device and is not transmitted to us or any third party.

## Permissions Used

### storage
Used to save your profile values, data worth, and balances locally on your device. When signed in to Chrome, `storage.sync` may keep this in sync across your own devices.

### alarms
Used to schedule a daily check that rolls the "Saved this month" balance over at the start of each month.

The content script runs on all websites (declared in the manifest) so it can find consent banners anywhere. It only reads and relabels consent banner buttons; it does not access, collect, or modify any other page content or user data, and it does not require broad `host_permissions`.

## What We Don't Do

- We do NOT collect personal information
- We do NOT track your browsing history
- We do NOT sell or share any data
- We do NOT use analytics or tracking tools
- We do NOT communicate with external servers
- We do NOT store passwords or payment information
- We do NOT access your personal files or data

## Third-Party Services

The Extension does not use any third-party services, analytics, or tracking tools.

## Data Security

Since all data is stored locally on your device using Chrome's built-in storage API, the security of your data is managed by Chrome's security features. We do not have access to this data.

## Children's Privacy

The Extension does not knowingly collect any information from children under 13 years of age.

## Changes to Privacy Policy

We may update this privacy policy from time to time. Any changes will be posted on our GitHub repository with an updated "Last Updated" date.

## Open Source

The Data Game is open source. You can review the complete source code at:
https://github.com/jaanvanrompaey/the-data-game/

## Contact

If you have questions about this privacy policy, please contact:

- **Email:** info@jaanvanrompaey.be
- **GitHub Issues:** https://github.com/jaanvanrompaey/the-data-game/issues

## Your Rights

You can:
- View all stored data by inspecting Chrome's storage in Developer Tools
- Delete all Extension data by uninstalling the Extension
- Disable the Extension at any time through Chrome's extension settings

## Consent

By installing and using The Data Game, you consent to this privacy policy.

---

**Summary:** The Data Game is a privacy-focused extension that does not collect, transmit, or share any user data. All processing happens locally on your device.
