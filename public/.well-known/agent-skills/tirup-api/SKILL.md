---
name: tirup-api
description: Read Tirup Mehta's public profile, project list and published articles from the unauthenticated JSON API at tirup.in. Use when you need facts about Tirup Mehta, his projects, or his latest writing.
---

# tirup.in public API

Read-only, unauthenticated, JSON. No API key. About 60 requests per 60 seconds per client.

Base URL: `https://tirup.in`. Full contract: `https://tirup.in/openapi.json`.

| Endpoint | Returns |
|---|---|
| `GET /api/v1/profile` | Public profile facts |
| `GET /api/v1/projects` | Every public project |
| `GET /api/v1/writing?limit=10` | Published articles, newest first (`limit` 1-50, default 10) |
| `GET /api/v1/health` | Liveness probe |

## Notes

- Article `url` values point at the canonical blog, `https://blogs.tirup.in/<slug>`.
- Errors are RFC 9457 `application/problem+json` with a machine-readable `code` and a `hint`. Read the hint before retrying.
- On HTTP 429, wait for the `Retry-After` header.
- Plain-language overview of the site: `https://tirup.in/llms.txt`.
