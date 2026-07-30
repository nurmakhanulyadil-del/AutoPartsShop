# TechParts

Premium multilingual spare-parts commerce platform built with Next.js 15, React 19, Prisma, PostgreSQL, Auth.js and Tailwind CSS.

## Local development

1. Install Node.js 20.9+ and PostgreSQL 16+.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `AUTH_SECRET`, and public URLs.
3. Run `npm install`.
4. Create the database, then run `npx prisma migrate dev --name init`, `npm run db:generate`, and `npm run db:seed`.
5. Run `npm run dev` and open `http://localhost:3000/ru`.

Admin credentials after seeding: `admin@techparts.kz` / `ChangeMe123!`. Change the password before deployment.

## Deployment

Deploy the Next.js app to Vercel, set all values from `.env.example` in project environment variables, and provision PostgreSQL (for example Neon, Supabase, or Vercel Postgres). Execute `npx prisma migrate deploy && npm run db:seed` against the production database. Set `AUTH_URL` and `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain.

For product image uploads, connect the `/api/upload` route to a chosen managed object store such as Vercel Blob, Cloudinary or S3, restricting MIME types and file sizes at the edge.
