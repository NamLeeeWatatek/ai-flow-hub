# AI Flow Hub

Welcome to **AI Flow Hub**, an open-source platform for developing LLM applications and AI workflows. 

This repository was originally based on [langgenius/dify](https://github.com/langgenius/dify), adapted and maintained by **[NamLeeeWatatek](https://github.com/NamLeeeWatatek)** for custom AI workflow solutions.

## Overview

**AI Flow Hub** provides an intuitive interface combining:
- Agentic AI workflows
- RAG pipelines
- Agent capabilities
- Model management
- Observability features

It allows you to quickly move from prototype to production.

## Quick Start

> **System Requirements:**
> - CPU >= 2 Core
> - RAM >= 4 GiB

The easiest way to start the server is through [Docker Compose](docker/docker-compose.yaml). Ensure [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) are installed.

```bash
git clone https://github.com/NamLeeeWatatek/ai-flow-hub.git
cd ai-flow-hub/docker
cp .env.example .env
docker compose up -d
```

After running, access the dashboard in your browser at [http://localhost/install](http://localhost/install) and start the initialization process.

## Custom Configurations

Customize the configuration by updating the `docker/.env` file. Refer to the comments in `docker/.env.example` for guidance. Adjustments to `docker-compose.yaml` might be necessary depending on your environment. After changes, re-run `docker compose up -d`.

## License

This repository is licensed under the [Apache 2.0 with additional conditions](LICENSE).