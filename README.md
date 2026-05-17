# Backoffice Micro-Frontends (MFE)

A modern, scalable backoffice application built with a Micro-Frontend architecture.

## Architecture

This project is structured as a monorepo managed by [Bun](https://bun.sh/) and uses **Module Federation** to orchestrate multiple independent applications seamlessly.

- **Frontend Framework**: React 19
- **Build Tool**: Vite 8
- **Module Federation**: `@module-federation/vite` & `@module-federation/bridge-react`
- **State Management**: Zustand
- **Routing**: React Router 7

## Workspace Structure

### Applications (`apps/`)

- **`shell`**: The host application that dynamically loads and integrates all remote micro-frontends. It handles global routing, authentication state, and the main layout.
- **`remote-dashboard`**: A remote MFE responsible for displaying metrics and charts (using Recharts).
- **`remote-users`**: A remote MFE responsible for user management and related features.
- **`backend-mock`**: A lightweight Hono server providing mock API endpoints for local development.

### Packages (`packages/`)

- **`@backoffice/shared`**: A shared library containing common UI components, hooks, utilities, types, and Zustand stores. Consumed by all frontend applications to ensure consistency.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your system.

### Installation

To install all dependencies across the workspace:

```bash
bun install
```

### Development

To start the development environment (this will spin up all MFEs and the backend mock concurrently):

```bash
bun dev
```

- **Shell**: http://localhost:3000
- **Remote Dashboard**: http://localhost:3001
- **Remote Users**: http://localhost:3002
- **Backend Mock**: http://localhost:4000

### Production Build

To build all packages and applications:

```bash
bun run build
```

## Maintenance Commands

If you ever encounter caching issues or want to completely reset the project state:

```bash
bun run reset
```

This command will recursively remove all `node_modules`, `dist` directories, and lockfiles, followed by a fresh `bun install`.
