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

- Deploy the repository root on Netlify. The build command and publish directory are set in [netlify.toml](netlify.toml).
- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin. Use it as the primary domain in Netlify and configure its DNS in Cloudflare.
- To enable enquiries, configure the Turnstile and Resend variables from `.env.example` and set `ENQUIRIES_ENABLED=true` for Production Builds and Functions. Keep private keys in Netlify’s environment settings. Verify inbox delivery after deployment.
- Set `SEARCH_INDEXING_ENABLED=true` in Production Builds when the public site is ready.

Sample logos and testimonials appear in local development. The site’s illustrative photos depict fictional people and locations.
