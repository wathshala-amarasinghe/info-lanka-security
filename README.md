# Info Lanka Security & Investigation

This Next.js website includes the homepage, services directory, six service pages, privacy information, a branded 404 page and a quotation endpoint. The contact section displays the Veyangoda area on OpenStreetMap. It marks the office when both office coordinates are supplied.

## Local development

Use Node.js 24 and npm. For PowerShell in this checkout:

```powershell
Set-Location 'D:\Projects\info-lanka-security'
npm ci
npm run dev
```

Development shows sample partner logos and testimonials. Production builds omit them and the Clients navigation link. The quotation form remains visible, with submission enabled when the live enquiry settings are configured. Run `npm run lint`, `npm test`, and `npm run build` before release. The test suite uses local mocks for verification and email. [Open the local website](http://localhost:3000)

The hero, gallery, and service imagery is generated illustration depicting fictional people and locations. The company logo and browser icons use the supplied brand artwork.

## Netlify and Cloudflare

Connect the repository root to Netlify and let the automatic Next.js adapter handle pages, image optimization and `/api/enquiries`. The build command is `npm run build`, the publish directory is `.next`, and `.nvmrc` selects Node.js 24. Keep its serverless runtime enabled for the quotation endpoint. Deploy and branch previews keep mailing and search indexing off. [Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)

Use an approved HTTPS domain in `NEXT_PUBLIC_SITE_URL` with a single canonical hostname. Set that host as Netlify’s primary domain, configure its DNS records in Cloudflare according to Netlify’s domain setup, verify HTTPS and confirm the alternate hostname redirects to the canonical one. Verify headers and the HTTP 404 status for both missing page URLs and missing service slugs on the deployed host. [Netlify external DNS setup](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)

The enquiry edge rule on `/api/enquiries` is set to eight requests per minute per IP and hostname. Check the Netlify deploy log for rule validation and verify the rule in a controlled preview. The form handles an HTTP 429 response with a retry message. [Netlify rate limiting](https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/)

## Environment variables

Use [.env.example](.env.example) as the variable list. Set deploy values in Netlify’s environment settings, with Production-specific values wherever real contact channels, submission credentials or search settings are involved. Build settings must be available during the site build. The quotation feature also needs its server settings in the Functions scope. Redeploy after changing them. [Netlify environment variables](https://docs.netlify.com/build/environment-variables/overview/)

| Settings | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Approved HTTPS origin, with the final hostname and no path. Available to the build and runtime. |
| `SEARCH_INDEXING_ENABLED` | Set to `true` in Production Builds after approving the public pages. Enables canonical URLs, share metadata and sitemap entries. |
| `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_PHONE_SECONDARY`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER` | Approved public contact channels. Use `+94…` or `0…` for Sri Lankan phone numbers, and the international number for WhatsApp. |
| `NEXT_PUBLIC_OFFICE_ADDRESS`, `NEXT_PUBLIC_OFFICE_LATITUDE`, `NEXT_PUBLIC_OFFICE_LONGITUDE` | Office address override and verified office coordinates. Without coordinates the map shows the Veyangoda area. |
| `NEXT_PUBLIC_PRIVACY_EMAIL`, `PRIVACY_RETENTION_DAYS` | Approved privacy requests inbox and enquiry retention period in days. The retention period needs to match the company’s handling of mailed enquiries. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Managed Turnstile widget site key and secret. Allow the approved canonical hostname in Cloudflare. The secret is server-side only. |
| `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL` | Server-side email credentials and routing. Verify the sender domain in Resend. The visitor’s optional address is Reply-To. Use a sending-only API key scoped to the verified domain. |
| `ENQUIRIES_ENABLED` | Set to `true` for Production Builds and Functions after approving the privacy notice and configuring the domain, Turnstile and mail settings. |

The app sends enquiries to the configured mailbox and provides a submission confirmation when the provider accepts the message. Inbox delivery is a separate check. The app has no enquiry database. It logs generic verification and delivery failures, with no submitted fields in those log messages.

## Release and rollback

1. Approve site copy, contact channels, privacy wording and retention. Publish real partner names and testimonials once the company has approved the entries and assets.
2. Confirm domain redirects, certificate status, indexing metadata, sitemap and Netlify security headers on the deployed hostname. The enforced CSP restricts framing, forms, objects and base URLs. A script-source policy would require separate testing with Next.js and Turnstile.
3. With approval for a test send, use synthetic contact details to verify one real delivery to the company inbox, Reply-To, and retry handling. Confirm any email delivery or abuse alerts and check platform usage against the account’s limits.
4. If delivery fails after launch, set `ENQUIRIES_ENABLED=false` and redeploy. The site will show its configured alternate contact channels. For a broader rollout issue, select the last verified Netlify deployment and verify the public route, its settings and the enquiry state again.
