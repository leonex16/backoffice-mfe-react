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

## Docker

### Docker Compose (recommended)

Builds and runs all services together (shell, remotes, and backend mock):

```bash
docker compose up --build -d
```

- **Shell**: http://localhost:8080
- **Remote Dashboard**: http://localhost:3001
- **Remote Users**: http://localhost:3002
- **Backend Mock**: http://localhost:4000

```bash
# Stop all services
docker compose down

# View logs
docker compose logs -f shell
```

### Single Image

Build only the shell image:

```bash
# Default (remotes point to localhost)
docker build -t backoffice-mfe .

# For a specific environment
docker build \
  --build-arg REMOTE_DASHBOARD_URL=https://dashboard.prod.com \
  --build-arg REMOTE_USERS_URL=https://users.prod.com \
  -t backoffice-mfe:prod .
```

Run:

```bash
docker run -p 8080:80 backoffice-mfe
```

Access the app at http://localhost:8080.

### Build Args

| Arg | Default | Description |
|-----|---------|-------------|
| `REMOTE_DASHBOARD_URL` | `http://localhost:3001` | URL of the Dashboard remote MFE |
| `REMOTE_USERS_URL` | `http://localhost:3002` | URL of the Users remote MFE |
| `VITE_APP_URL` | _(empty)_ | Base URL for remote MFE builds |
| `APP_NAME` | `shell` | Which app to serve |
