This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Dinner RSVP

In a second terminal in `web`, run `node --env-file=.env.dinner.local server/dinner.mjs`
alongside `npm run dev`. If the local env file is missing, create it with
`DINNER_HOST_PASSWORD` set to a unique random password of at least 16 characters.
The invitation is at `/dinner/`. Open `/dinner/guests/` and enter that password
to see the guest list. Responses are saved to `.dinner-data/responses.sqlite`.

For GitHub Pages, run the RSVP service on a Node 22+ host with an HTTPS endpoint
and durable disk. Set `DINNER_HOST_PASSWORD` as a server secret, set
`DINNER_DB_PATH` to a path on the durable disk, and set `DINNER_SITE_ORIGIN`
to the Pages origin (scheme and hostname, without the repository path).
Set the GitHub Actions repository variable `NEXT_PUBLIC_DINNER_API_URL`
to the service's HTTPS URL before building the Pages site. Keep the local
preview and live service on separate databases.
