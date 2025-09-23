---
description: Repository Information Overview
alwaysApply: true
---

# Repository Information Overview

## Repository Summary
This is an algorithmic trading project built with a modern web stack. It uses a monorepo structure managed by PNPM workspaces, containing a React frontend and a Fastify backend API, both written in TypeScript. The project integrates with Supabase for database functionality.

## Repository Structure
The repository is organized as a monorepo with the following structure:
- **apps/**: Contains the main applications
  - **web/**: React frontend application
  - **api/**: Fastify backend API
- **packages/**: Directory for shared packages (currently empty)

### Main Repository Components
- **Frontend (web)**: React application with TypeScript, Vite, and TailwindCSS
- **Backend (api)**: Fastify server with TypeScript and Supabase integration

## Projects

### Web Frontend
**Configuration File**: apps/web/package.json

#### Language & Runtime
**Language**: TypeScript
**Version**: TypeScript ~5.8.3
**Build System**: Vite 7.1.7
**Package Manager**: PNPM 10.17.0

#### Dependencies
**Main Dependencies**:
- React 19.1.1
- React Router 7.9.1
- TailwindCSS 4.1.13
- Supabase JS Client 2.57.4
- Radix UI components

#### Build & Installation
```bash
pnpm install
pnpm --filter @GPT_project_algo_trading/web dev  # Development
pnpm --filter @GPT_project_algo_trading/web build  # Production build
```

### Backend API
**Configuration File**: apps/api/package.json

#### Language & Runtime
**Language**: TypeScript
**Version**: TypeScript 5.9.2
**Build System**: ts-node-dev
**Package Manager**: PNPM 10.17.0

#### Dependencies
**Main Dependencies**:
- Fastify 5.6.0
- Fastify CORS 11.1.0
- Supabase JS Client 2.57.4
- dotenv 17.2.2

#### Build & Installation
```bash
pnpm install
pnpm --filter @GPT_project_algo_trading/api dev
```

#### Environment Configuration
The API requires environment variables for Supabase connection:
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY

These are stored in apps/api/.env file and loaded using dotenv.