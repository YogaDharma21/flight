# Flight

A **polyglot monorepo** for managing multiple independent projects in various languages and frameworks.

## Philosophy

- **No shared code** - Each app is completely independent
- **Each app lives alone** - Self-contained with own dependencies, build system, and configuration
- **Language agnostic** - Use any framework or language per app

## Project Structure

```
apps/
├── backend/    # Backend services
├── cli/        # Command-line tools
├── desktop/    # Desktop applications
├── extension/  # Browser extensions
├── mobile/     # Mobile applications
└── website/    # Web applications

docker/         # Docker configurations
docs/           # Architecture documentation
scripts/        # Utility scripts
.github/        # CI/CD workflows
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (for JS/TS projects)
- [Docker](https://www.docker.com/) (for containerization)

### Running with Docker

```bash
# Start all services
docker-compose -f docker/docker-compose.yml up

# Start specific service
docker-compose -f docker/docker-compose.yml up website
```

## CI/CD

This repository uses GitHub Actions with path-based filtering:
- Changes to `apps/website/**` trigger website builds
- Changes to `apps/backend/**` trigger backend builds
- Each app has its own job

## License

[MIT](LICENSE)
