# Ignisign JS - Front-End Example Application (NPM-Based)

- This repository provides a comprehensive example of integrating the Ignisign JS library into a front-end application. 
- It's designed to pair with a backend demo, such as our [Ignisign Node Example](https://github.com/ignisign/ignisign-examples/tree/main/ignisign-node). 
- The application supports various signature profiles and can be used with both `Embedded` and `By Side` integration methods, accommodating `standard` and `private` files. 
- Signature profile configurations are managed in the backend application.
- In `Embedded` mode, the application leverages the Ignisign JS library for seamless integration.

## Prerequisites

Before starting, ensure you have:
- Node.js 22.24.0, 24.24.0, or 26.15.1 (or a later release on those lines). Node.js 20 and older do not include the 9 December 2026 security fixes. Node.js 26.15.0 is affected by the 17 December 2026 JSON.parse advisory.
- NPM or Yarn

## Getting Started

1. Clone the repository and create a `.env` file following the `.env.example`.
2. Install dependencies with `pnpm install` so the security overrides in `package.json` are applied. `yarn install` and `npm install` ignore those overrides. The stale `yarn.lock` was removed so Yarn cannot reinstall that older vulnerable tree.
3. Set up and launch a compatible backend, such as our [Ignisign Node Example](https://github.com/ignisign/ignisign-examples/tree/main/ignisign-node), to handle API calls.
4. Start the application with `yarn start`.

## Application Overview

This React-based application demonstrates the practical integration of Ignisign into a front-end environment.

### Showcase Features:
The application simulates a basic CRM system to demonstrate Ignisign's capabilities. You can:
- Create sellers and customers.
- Facilitate contract creation between sellers and customers.
- Enable electronic signing of contracts through IgniSign.
- Provide signature proof upon completion of signings.

### Key Components

Key areas of the application include:
- `src/components/embedded-signature.tsx`: Demonstrates initiating Ignisign JS instances.
- `src/pages/create-contract.page.tsx`: Provides insights into creating signature requests.
