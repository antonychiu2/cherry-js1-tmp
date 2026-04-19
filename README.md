# cherry-js1

Dependency Explorer app built with Express 5.x on Node 22.

## Quick Start

```bash
npm install
npm start
```

App runs at http://localhost:8084

## Docker

```bash
make up      # build and start
make down    # stop
make logs    # tail logs
```

## Testing

```bash
npm test
```

## Endpoints

| Path | Description |
|------|-------------|
| `/` | Home page with search bar and dependency grid |
| `/dep/:name/:version` | Dependency detail with Sonatype OSS Index link |
| `/info` | Build/app info JSON |
| `/health` | Health check JSON |

## Sonatype Scan

```bash
make scan
```

Requires `IQ_SERVER_URL`, `IQ_USERNAME`, and `IQ_TOKEN` environment variables.
