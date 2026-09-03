# Phase 1 — Authentication and Production Hardening

Status: implemented in source, pending dependency install and runtime validation.

## Changes

- Removed custom Google OAuth routes, PKCE, custom JWT session, Google login/logout components, and Google environment variables.
- Restored Payload native email/password authentication.
- Limited the `admins` collection to one record: only the first administrator can be created and deletion is disabled.
- Added login attempt lockout and an 8-hour Payload session.
- Added production environment validation for site URL, database, secrets, Turnstile, and R2 configuration.
- Split collection/global version configuration and enabled localized publish status for ID/EN.
- Restricted public reads of versioned globals to published content.
- Disabled GraphQL and removed GraphQL route files.
- Reduced Payload API relationship depth defaults.
- Changed R2 integration to preserve Payload file access control instead of exposing direct public R2 URLs.
- Added approval access control to PDF documents as well as image media.
- Removed transactional inquiry webhook from V1.
- Hardened Turnstile validation with `hostname` and `action` checks in production.
- Added responsive fallback to Payload-generated image sizes when Cloudflare Image Transformations is not configured.
- Disabled SVG upload in V1 until a sanitization pipeline is added.
- Removed the original checksum verifier from the normal development workflow. Git and build checks are now the source of truth.

## Pending external setup

1. PostgreSQL/Supabase provisioning.
2. Initial Payload migration generation.
3. Cloudflare Access configuration.
4. Private Cloudflare R2 bucket and CORS configuration.
5. Cloudflare Turnstile keys.
6. `npm install` and package-lock generation.
7. `generate:types`, `generate:importmap`, typecheck, lint, and production build.
