# Report Notes

## 1. Project Purpose

Pet Food Shop is a small web application that demonstrates a realistic engineering workflow around a product catalog service. Users can browse pet food products, filter them, inspect details, and use a chatbot for product-related guidance. Administrators can manage products through a dedicated panel.

## 2. Architecture

- Frontend: Next.js App Router with React
- Data layer: Supabase product table
- Authentication: lightweight cookie-based user and admin sessions
- AI helper: optional description expansion route
- Product assistant: route-based chatbot logic using current product data

## 3. Build, Test, and Quality

- `npm run lint` checks code quality with ESLint
- `npm run test` runs unit tests with Vitest
- `npm run build` verifies the production build
- `npm run check` combines the delivery validation steps

## 4. CI Pipeline

The CI workflow has the following stages:

1. Install dependencies with `npm ci`
2. Run ESLint
3. Run Vitest unit tests
4. Build the Next.js application
5. Build the Docker image

This pipeline helps catch integration issues before release and ensures the same checks run consistently in every branch.

## 5. Docker Choices

- Multi-stage Dockerfile reduces the runtime image size
- Build happens in a dedicated builder stage
- Runtime uses the standalone Next.js output
- Health endpoint supports operational checks
- Environment variables are injected at runtime

## 6. Configuration and Secrets

Public configuration:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET`

Secrets:

- `AUTH_PASSWORD_SECRET`
- `AUTH_SESSION_SECRET`
- `ADMIN_SESSION_SECRET`
- `GROQ_API_KEY`

Public values can be exposed to the browser by design, while secrets must stay in environment management systems and never be committed.

## 7. Problems and Solutions

- Build instability appeared around user auth routes. This was solved by moving them to a clearer `/api/site-auth/*` namespace.
- Product and chatbot logic needed testable boundaries, so helper functions were extracted into reusable utilities.
- Environment handling was normalized through `.env.example` and documented in the README.

## 8. Lessons Learned

- Even small applications benefit from a clean release process
- Separating business logic from route handlers makes testing easier
- Docker and CI are much easier to maintain when the command-line workflow is stable first
