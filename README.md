# Pet Food Shop

Pet Food Shop is a Next.js web application for browsing pet food products, managing them through an admin panel, and answering product questions through a lightweight chatbot. The project is prepared as a small production-style engineering delivery with linting, tests, container packaging, and CI automation.

## Main Features

- Product catalog for dog, cat, bird, and fish food
- Search, category filtering, and price filtering
- Product detail pages
- User login and registration
- Separate admin panel with CRUD operations
- Supabase-backed product storage
- Optional AI-assisted description expansion
- Chatbot guidance based on product data

## Tech Stack

- Next.js 14
- React 18
- Supabase
- Vitest
- ESLint
- Docker
- GitHub Actions

## Environment Variables

Copy `.env.example` to `.env.local` and fill the values.

### Public configuration

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET`

These values are safe for the client side because they are intentionally public connection settings.

### Secret configuration

- `AUTH_PASSWORD_SECRET`
- `AUTH_SESSION_SECRET`
- `ADMIN_SESSION_SECRET`
- `GROQ_API_KEY`

These values must never be committed into the repository. In a real deployment they should be managed through the hosting platform's secret store.

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## Quality Commands

Run lint:

```bash
npm run lint
```

Run tests:

```bash
npm run test
```

Run production build:

```bash
npm run build
```

Run the full verification sequence:

```bash
npm run check
```

## Docker

Build the Docker image:

```bash
docker build -t pet-food-shop:1.0.0 .
```

Run the container:

```bash
docker run --rm -p 3000:3000 --env-file .env.local pet-food-shop:1.0.0
```

Health endpoint:

```text
http://localhost:3000/api/health
```

## CI Pipeline

The GitHub Actions workflow is stored in:

```text
.github/workflows/ci.yml
```

Pipeline stages:

1. Install dependencies
2. Run ESLint
3. Run Vitest unit tests
4. Build the Next.js application
5. Build the Docker image

## Release

- Application version: `1.0.0`
- Container image tag: `pet-food-shop:1.0.0`
- Release notes: [RELEASE_NOTES.md](C:/Users/Hp/Pet-food-shop-restored/RELEASE_NOTES.md)

## Notes

- Product data is expected from Supabase.
- Image upload can be connected to Supabase Storage.
- The AI description helper is optional and works only when the provider key is configured.
