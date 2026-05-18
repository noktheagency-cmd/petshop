# Video Demo Script

## 1. Introduction

- Introduce the project name: Pet Food Shop
- Explain that this is a Next.js web application prepared as a release-ready engineering project
- Mention the main business features: catalog, filters, authentication, admin CRUD, Supabase, chatbot

## 2. Project Structure

Show the main folders:

- `app/`
- `components/`
- `lib/`
- `tests/`
- `.github/workflows/`
- `supabase/`

Explain that UI, API routes, helpers, tests, and deployment files are separated clearly.

## 3. Environment Setup

Show:

- `.env.example`
- `.env.local`

Explain the difference between public configuration and secrets.

## 4. Command-Line Verification

Run and explain:

```bash
npm install
npm run lint
npm run test
npm run build
```

Mention that these are the same core checks used before release.

## 5. Tests

Open the `tests/` folder and briefly explain:

- format helpers
- auth helpers
- chatbot reply logic

## 6. CI Pipeline

Open:

```text
.github/workflows/ci.yml
```

Explain the stages:

1. install
2. lint
3. test
4. build
5. docker build

## 7. Docker

Open:

```text
Dockerfile
```

Explain:

- multi-stage build
- standalone Next.js output
- runtime image
- healthcheck

If Docker exists on the demonstration machine, run:

```bash
docker build -t pet-food-shop:1.0.0 .
docker run --rm -p 3000:3000 --env-file .env.local pet-food-shop:1.0.0
```

Then verify:

```text
http://localhost:3000/api/health
```

## 8. Application Demo

Run:

```bash
npm run dev
```

Show:

- homepage
- search/filter flow
- product detail page
- user login/register
- admin panel
- chatbot

## 9. Versioning and Release

Show:

- `package.json` version `1.0.0`
- `RELEASE_NOTES.md`

Explain that the release package is prepared as version 1.0.0.

## 10. Closing

Summarize the engineering decisions:

- stable command-line workflow
- automated quality checks
- reproducible build
- container packaging
- documented release process

Prepared for release demo v1.0.0
