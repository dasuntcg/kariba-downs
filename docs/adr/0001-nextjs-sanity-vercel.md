# Next.js, embedded Sanity Studio and Vercel

The farm needs frequent content updates by non-technical staff (news, Horses for Sale, Sale and Race Results), and an Owners Portal with logins is planned. We chose Next.js (App Router) with Sanity Studio embedded in the same app, hosted on Vercel, instead of staying on the old Noorilim Park Wix site or using a lighter static framework.

## Considered Options

- **Stay on Wix**: easy editing, but no structured model for Horses and Ownerships, and no realistic path to an Owners Portal.
- **Astro + Sanity**: lighter for a mostly static public site, but the authenticated Owners Portal would have meant reworking or adding a second app.
