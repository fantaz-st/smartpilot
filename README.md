# SmartPilot

Localized Next.js frontend for SmartPilot content published through WordPress GraphQL.

## Requirements

- Node.js 20 or newer
- A WordPress GraphQL endpoint, such as WPGraphQL

## Setup

1. Copy `.env.example` to `.env.local`.
2. Set `WP_GRAPHQL_ENDPOINT` to the WordPress GraphQL URL.
3. Set `SITE_URL` to the public frontend URL.
4. Install and start the project:

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root route redirects to the preferred locale, with Croatian (`hr`) as the default.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Content and localization

- Locales are defined in `src/settings/i18n.js`.
- Croatian uses `/hr` and `/novosti`; English uses `/en` and `/news`.
- WordPress menu names are configured in `src/settings/site.js`.
- GraphQL queries are in `src/lib/queries.js` and `src/lib/queriesTranslations.js`.
- CMS block rendering is handled by `src/components/BlockRenderer/BlockRenderer.jsx`.

## Deployment

Configure both environment variables in the deployment platform. Run `npm run build` before deployment and ensure the WordPress endpoint is reachable from the build/runtime environment.
