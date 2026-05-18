# Release Notes

## v1.0.0

### New Features

- Added a pet food storefront for dog, cat, bird, and fish food categories
- Added user login and registration flow
- Added a protected admin panel for product CRUD operations
- Added Supabase integration for product storage
- Added product search, category filtering, and price filtering
- Added chatbot assistance based on current product data
- Added image support for products

### Engineering Improvements

- Added ESLint quality checks
- Added Vitest unit tests
- Added production build verification
- Added GitHub Actions CI workflow
- Added multi-stage Docker packaging
- Added health endpoint for container verification

### Known Notes

- AI description expansion requires valid provider credentials
- Product image upload assumes Supabase Storage is configured
- Secrets must be provided through environment variables and are not stored in the repository
