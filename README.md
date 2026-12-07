# Info Lanka Security & Investigation

Company website built with Next.js.

## Local setup

Install Node.js 24 and run these commands from the project folder.

```sh
npm ci
npm run dev
```

Use [.env.example](.env.example) as the template for any local overrides in `.env.local`. [Open the local website](http://localhost:3000)

## Checks

```sh
npm run lint
npm test
npm run build
```

## Deployment

- Run `npm run preview` to build and test the site locally in the Workers runtime.
- Connect the repository to Cloudflare Workers Builds. Set the build command to `npm run build:cloudflare` and the deploy command to `npx opennextjs-cloudflare deploy`. For a manual deploy with your build settings loaded locally, run `npm run deploy`.
- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin in Workers Builds and in the Worker's runtime variables. Add the matching hostname as a Worker custom domain. Set `SEARCH_INDEXING_ENABLED=true` in the production build when the public site is ready.
- For live enquiries, set `ENQUIRIES_ENABLED=true` in both build and runtime variables. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the build and set `TURNSTILE_SECRET_KEY` and `RESEND_API_KEY` as Worker secrets. Set `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL` as Worker runtime variables. Verify inbox delivery on the live domain.
- Keep `ENQUIRIES_ENABLED` and `SEARCH_INDEXING_ENABLED` off for preview deployments. Use `.env.example` as a reference for the remaining optional settings.

Sample logos and testimonials appear in local development. The site’s illustrative photos depict fictional people and locations.
