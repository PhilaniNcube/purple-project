# Purple Project — Website Technical Handover & Close-Off Document

**Website:** [https://www.purpleproject.co.za](https://www.purpleproject.co.za)  
**Organisation:** Purple Project (NPC `2025/337525/08` · NPO `326-102` · PBO `930089773`)  
**Source Repository:** [https://github.com/PhilaniNcube/purple-project](https://github.com/PhilaniNcube/purple-project)  
**Document Date:** 15 December 2026  

---

## 1. Purpose of This Document

This document closes off the initial build of the **Purple Project** website and serves as an ownership and technical reference guide for the client team and any future developer or agency asked to maintain, extend, or take over the platform.

It covers:
- The **technology stack** used to build and run the website and Content Management System (CMS).
- The **cloud infrastructure and third-party services** powering the live site (**Vercel**, **Turso**, **Cloudflare R2**, **Resend**, **GitHub**, and **GoDaddy**).
- The **current running cost structure**, confirming that all external services run within their **free tiers** with **no additional hosting fees** beyond existing GoDaddy costs.
- How the **GitHub source code repository**, **environment variables**, and **each cloud service** can be transferred to the client or a new service provider on request.

---

## 2. Technology Stack Overview

The website is built as a modern full-stack web application where the public marketing site and the private admin CMS live together in a single codebase.

### Frontend & User Experience
- **Framework:** [Next.js 16](https://nextjs.org/) (`16.4.6`, App Router) with **React 19** (`19.2.8`) and **TypeScript** (`^5`).
- **Styling & Design System:** **Tailwind CSS v4** and **shadcn / Base UI** primitives (`@base-ui/react`), with all brand design tokens centralised in `src/app/(frontend)/globals.css` and documented in [`DESIGN.md`](./DESIGN.md).
- **Motion & Typography:** **GSAP** (`@gsap/react`) and **Lenis** for smooth scrolling and scroll-triggered SVG/editorial animations, paired with self-hosted Google Fonts (`Inter`, `Archivo`, `Playfair Display`, and `Geist Mono`) via `next/font`.
- **Icons:** **Lucide React** (`lucide-react`).

### Content Management System (Payload CMS)
- **CMS Engine:** **Payload CMS v3** (`3.90.2`), embedded directly inside the Next.js application at `/admin` (`src/app/(payload)`), using the **Lexical** rich-text editor (`@payloadcms/richtext-lexical`) and **Sharp** (`sharp`) for image processing.
- **Collections Managed in `/admin` (`src/collections/`):**
  - `Resources` — Articles, awareness guides, and editorial content rendered at `/resources` and `/resources/[slug]` (supports drafts and published states).
  - `Downloads` — Downloadable PDFs, factsheets, posters, guides, and toolkits shown on `/downloads` (supports drafts and published states).
  - `Categories` — Taxonomy tags used to filter resources and downloads.
  - `Media` — Uploaded images and downloadable document files.
  - `Users` — CMS staff accounts with role-based access control (**Admin** and **Editor** roles).
  - `Comments` & `Likes` — Visitor engagement on resources (anonymous cookie-based likes and moderated comments approved by staff in the CMS).

### Forms, Email, & Search / AI Discovery (SEO, AEO & GEO)
- **Website Forms & Notifications:** Server Actions (`src/lib/form-actions.ts`) power the Contact, Partner with Us, Donation Pledge, Share Your Story (supporting image attachments), and Volunteer forms, rendering branded HTML and plain-text emails via **React Email** (`react-email`) and **Resend**.
- **SEO, Answer-Engine & Generative-Engine Optimisation:** Centralised in `src/lib/seo.ts` with per-page metadata, JSON-LD structured data (`Organization`, `WebSite`, `Person`, `MedicalWebPage`, `FAQPage`, `Article`, `DonateAction`, etc.), dynamic `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`, and Google Search Console verification.
- **Tooling:** **pnpm** (`pnpm@11.23.0`) package manager and **ESLint 9** (`eslint-config-next`).

---

## 3. Cloud Infrastructure & Third-Party Services

Rather than relying on traditional shared server hosting (such as cPanel/WordPress), the website uses specialised, modern cloud services—each chosen for reliability, security, speed, and generous free-tier allowances:

| Service | Role in Plain English | Technical Integration |
| :--- | :--- | :--- |
| **Vercel** | **Website Hosting & Compute.** Serves the public website pages, runs the CMS admin panel, processes form submissions, provides automatic SSL/HTTPS certificates, and automatically deploys updates whenever code is pushed to GitHub. | Next.js App Router + Serverless Functions connected to the GitHub repository. |
| **Turso** | **Cloud Database.** Stores all CMS content (articles, download metadata, categories, user logins, visitor likes, and moderated comments). | Managed **libSQL / SQLite** database accessed via `@payloadcms/db-sqlite` using `TURSO_DATABASE_URL` and `TURSO_ACCESS_TOKEN`. |
| **Cloudflare R2** | **Media & File Storage.** Stores uploaded images, PDFs, factsheets, and downloadable documents separately from the database so pages load quickly without bandwidth/egress fees. | S3-compatible object storage integrated via `@payloadcms/storage-s3` (`src/payload.config.ts`) and trusted in `next.config.mjs`. |
| **Resend** | **Transactional Email Delivery.** Sends website enquiry/pledge/story/volunteer emails to `desk@purpleproject.co.za` and handles Payload CMS admin emails (such as password resets). | `@payloadcms/email-resend` and `resend` SDK (`src/lib/email.ts`) using `RESEND_API_KEY`. |
| **GitHub** | **Source Code Vault.** Stores the complete codebase, configuration, design specifications, and full change history. | Git repository at `github.com/PhilaniNcube/purple-project`. |
| **GoDaddy** | **Domain Registrar, DNS & Mailbox Hosting.** Controls the `purpleproject.co.za` domain name, DNS records pointing traffic to Vercel/Resend, and the organisation's email inbox (`desk@purpleproject.co.za`). | Managed directly by Purple Project (no changes required unless pointing DNS to a new host). |

---

## 4. Current Hosting & Running Costs (Free Tier Status)

At handover, **Vercel, Turso, Cloudflare R2, and Resend are all operating well within their respective free tiers**.

> **Cost Summary:** Purple Project incurs **R0 / $0 in additional monthly platform costs** for Vercel, Turso, Cloudflare R2, and Resend. The only ongoing hosting/domain cost is the client's existing **GoDaddy** subscription.

| Service | Current Plan | Why It Stays Free Today | When a Paid Plan Might Be Needed in Future |
| :--- | :--- | :--- | :--- |
| **Vercel** | Hobby (Free) | Low-to-moderate traffic and standard serverless usage fit comfortably within Hobby limits. | Sustained high traffic spikes, commercial team collaboration requirements, or if a future agency prefers moving the project onto a paid Vercel Pro team account. |
| **Turso** | Starter (Free) | CMS text records, users, comments, and likes use a tiny fraction of the free storage and row-read quotas. | Extremely high database read/write volume or multi-gigabyte text storage growth. |
| **Cloudflare R2** | Free Tier | Free tier includes 10 GB/month of storage and zero egress (download) fees—well above current image and PDF usage. | Storing more than 10 GB of media/PDF files or exceeding free monthly class A/B request quotas. |
| **Resend** | Free Tier | Form submissions and CMS password-reset emails are well under the free daily/monthly email sending allowance. | Sending thousands of transactional emails per month or requiring higher daily volume limits. |
| **GitHub** | Free | Private/public repository hosting and standard version control are free. | Paid GitHub Teams features (optional, not required). |
| **GoDaddy** | Existing Client Plan | Existing domain registration and mailbox hosting managed by Purple Project. | Ongoing annual/monthly renewal as per GoDaddy billing. |

---

## 5. Source Code & Environment Variables Handover

### 5.1 GitHub Repository Access & Delivery
All code required to build, run, and maintain the website is stored in the project's GitHub repository. On request, we will provide full access to the repository in whichever way best suits the client or incoming provider:
1. **Repository Ownership Transfer (Recommended):** Transfer the repository directly into a GitHub account or organisation owned by Purple Project or the new maintenance provider.
2. **Collaborator / Admin Access:** Add the new developer's GitHub account so they can clone, fork, or migrate the codebase into their own repository.
3. **Archive Export:** Provide a complete repository bundle (including Git history) if offline handover is preferred.

### 5.2 How Environment Variables Are Shared Securely
For security, **no passwords, API keys, or database tokens are stored in GitHub**. The repository ignores `.env.local` (via `.gitignore`) and includes only a blank template in [`.env.example`](./.env.example).

When the client or new provider is ready to move services to their own accounts, we will share the active production environment variables **out-of-band via a secure channel** (for example, a one-time encrypted secret link, a shared password manager vault, or a live screen-share handover session—never over plain unencrypted email or public chat). Once the migration is complete, all shared tokens and API keys should be rotated in the new accounts.

### 5.3 Environment Variables Reference
Below is every environment variable used by the application (matching `.env.example` and `src/payload.config.ts`):

| Variable | Service | Required | Purpose |
| :--- | :--- | :--- | :--- |
| `PAYLOAD_SECRET` | Payload CMS | Yes | Signs CMS admin session cookies and encrypts sensitive CMS fields. |
| `TURSO_DATABASE_URL` | Turso | Yes | Connection URL for the libSQL/Turso database (`libsql://...`). |
| `TURSO_ACCESS_TOKEN` | Turso | Yes | Authentication token allowing the app to read/write the Turso database. |
| `R2_BUCKET` | Cloudflare R2 | Recommended | Name of the Cloudflare R2 bucket storing uploaded media/PDFs. *(If any of the five `R2_*` variables are omitted, Payload falls back to local disk, which is not persistent on Vercel serverless hosting.)* |
| `R2_ACCESS_KEY_ID` | Cloudflare R2 | Recommended | S3-compatible access key ID for the R2 bucket. |
| `R2_SECRET_ACCESS_KEY` | Cloudflare R2 | Recommended | S3-compatible secret key for the R2 bucket. |
| `R2_ENDPOINT` | Cloudflare R2 | Recommended | Cloudflare R2 S3 API endpoint (`https://<accountId>.r2.cloudflarestorage.com`). |
| `R2_PUBLIC_URL` | Cloudflare R2 | Recommended | Public base URL for media assets (`https://<custom-domain>` or `https://<bucket>.<accountId>.r2.dev`). |
| `RESEND_API_KEY` | Resend | Yes | API key used to send website form notifications and Payload admin emails. |
| `RESEND_FROM_EMAIL` | Resend | Optional | Sender override (defaults to `Purple Project <desk@purpleproject.co.za>`). |
| `RESEND_TO_EMAIL` | Resend | Optional | Recipient override for website form submissions (defaults to `desk@purpleproject.co.za`). |
| `NEXT_PUBLIC_SITE_URL` | SEO / Metadata | Optional | Canonical origin for metadata, `sitemap.xml`, `robots.txt`, and `llms.txt` (defaults to `https://www.purpleproject.co.za`). |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | SEO | Optional | Optional Bing Webmaster verification meta tag (Google Search Console verification is already embedded in `src/app/(frontend)/layout.tsx`). |

---

## 6. How to Transfer Services to a New Provider (On Request)

Every infrastructure component can be transferred cleanly without rebuilding the site. If the client appoints a new developer or agency and requests a transfer, follow this recommended order to avoid downtime:

**Recommended Migration Order:**  
`1. GitHub` → `2. Turso (Database)` → `3. Cloudflare R2 (Media)` → `4. Resend (Email)` → `5. Vercel (Hosting)` → `6. GoDaddy DNS Cutover` → `7. Verification & Key Rotation`

### Step 1: Transfer or Clone the GitHub Repository
1. Request a repository transfer to the client's or new provider's GitHub account/organisation (or add them as an owner/admin to fork/mirror the repo).
2. Confirm the new provider can pull the full commit history and run `pnpm install` locally.

### Step 2: Migrate the Turso Database
1. **Export the existing database** using the Turso CLI (done by the current maintainer or once temporary access is granted):
   ```bash
   turso db shell <current-db-name> .dump > purple-project-backup.sql
   ```
2. **Create a new database** in the new provider's (or client's) Turso account and import the SQL dump:
   ```bash
   turso db create <new-db-name>
   turso db shell <new-db-name> < purple-project-backup.sql
   ```
3. **Generate credentials** for the new database:
   ```bash
   turso db show <new-db-name> --url
   turso db tokens create <new-db-name>
   ```
4. Save the new `TURSO_DATABASE_URL` and `TURSO_ACCESS_TOKEN` for Step 5.
   > **Note on `PAYLOAD_SECRET`:** Keep the existing `PAYLOAD_SECRET` value when migrating the database so existing CMS admin accounts and encrypted fields remain valid without interruption. If `PAYLOAD_SECRET` is rotated later, existing admin users may need to log in again or reset passwords.

### Step 3: Migrate Cloudflare R2 Media Storage
1. In the destination Cloudflare account, **create a new R2 bucket** and enable public access (either via an `r2.dev` public URL or a custom domain such as `media.purpleproject.co.za`).
2. **Copy all objects** from the current R2 bucket to the new R2 bucket using **rclone**, the **AWS CLI** (pointed at the R2 S3 endpoints), or **Cloudflare Super Slurper**.
3. Create an R2 API token scoped to the new bucket with **Object Read & Write** permissions.
4. Record the five updated `R2_*` variables (`R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_ENDPOINT`, `R2_PUBLIC_URL`) for Step 5.
   > **Why this is seamless:** `src/payload.config.ts` constructs media download/image URLs dynamically from `R2_PUBLIC_URL`, and `next.config.mjs` automatically reads `R2_PUBLIC_URL` to allow optimised images through `next/image`. Once the `R2_*` variables are updated and redeployed, all uploaded CMS media and downloadable PDFs automatically resolve to the new bucket. *(If any absolute R2 URLs were manually pasted inside rich-text body fields, check and update those if the bucket's public domain changes.)*

### Step 4: Set Up Resend on the Destination Account
1. Create a Resend account under Purple Project or the new provider.
2. Add and verify the `purpleproject.co.za` domain in Resend (this uses DNS `TXT`/`MX` verification records on a subdomain/DKIM selectors in GoDaddy and **must not** overwrite GoDaddy's main email `MX` records for `desk@purpleproject.co.za`).
3. Create a new `RESEND_API_KEY` and note it for Step 5.
   > **Note:** `src/lib/site-url.ts` sets `PRODUCTION_SITE_URL = "https://www.purpleproject.co.za"` for system email links (such as Payload password resets), so email links always target the live domain.

### Step 5: Transfer or Recreate the Vercel Project
There are two options:
- **Option A — Direct Vercel Project Transfer:** Transfer the existing Vercel project from the current Vercel account to the new provider's Vercel account/team (preserves deployment history and settings, though `TURSO_*`, `R2_*`, and `RESEND_API_KEY` should still be updated to point to the new accounts).
- **Option B — Fresh Vercel Deployment (Cleanest):**
  1. Log into the destination Vercel account and click **Add New → Project**, importing the transferred GitHub repository.
  2. Set the Framework Preset to **Next.js** (Vercel detects `pnpm` automatically via `pnpm-lock.yaml`).
  3. Add all environment variables from Section 5.3 into **Project Settings → Environment Variables** (Production and Preview).
  4. Deploy and thoroughly test the Vercel preview URL (`*.vercel.app`) — verify pages, `/resources`, `/downloads` PDFs, `/admin` login, and form submissions.

### Step 6: Domain Cutover in GoDaddy
1. Once the new Vercel deployment is verified, remove `purpleproject.co.za` and `www.purpleproject.co.za` from the old Vercel project and add them to the new Vercel project.
2. Confirm the `A` / `CNAME` records in **GoDaddy DNS** match what the new Vercel project specifies.
3. Confirm Resend's domain verification records in GoDaddy are active (if using a new Resend account).

### Step 7: Post-Migration Verification & Cleanup
1. Verify `https://www.purpleproject.co.za` loads with a valid SSL certificate.
2. Log in at `https://www.purpleproject.co.za/admin` and verify existing Resources, Downloads, and Media previews load from the new R2 bucket.
3. Submit a test Contact/Volunteer form and confirm the email arrives at `desk@purpleproject.co.za`.
4. Confirm all old API tokens (old Turso token, old R2 keys, old Resend key) are revoked once cutover is verified.

---

## 7. Day-to-Day Content Management & Developer Quick Reference

### For the Purple Project Team (CMS Editors & Admins)
- **Admin Login:** [https://www.purpleproject.co.za/admin](https://www.purpleproject.co.za/admin)
- **Roles:**
  - **Admins** can manage users/staff accounts, delete records, and manage all content.
  - **Editors** can create, edit, and publish content (`Resources`, `Downloads`, `Categories`, `Media`) and moderate visitor `Comments`.
- **Drafts & Publishing:** New `Resources` and `Downloads` can be saved as drafts and only appear publicly once published.
- **Comments:** Visitor comments arrive as `pending` and appear on the website only after approval under the **Engagement** group in `/admin`.

### For Developers Taking Over Local Maintenance
1. **Clone the repo and install dependencies:**
   ```bash
   pnpm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and populate the required values.
3. **Common scripts (`package.json`):**
   ```bash
   pnpm dev                      # Start local dev server (http://localhost:3000)
   pnpm build                    # Production build + TypeScript check
   pnpm lint                     # Run ESLint
   pnpm design:lint              # Validate DESIGN.md tokens and contrast
   pnpm payload generate:types   # Regenerate src/payload-types.ts after schema changes
   pnpm payload migrate:create   # Create a database migration for production schema changes
   pnpm payload migrate          # Apply pending database migrations
   ```

---

## 8. Close-Off & Transfer Request Summary

- **Current Status:** Live, complete, and running on free-tier cloud infrastructure (Vercel, Turso, Cloudflare R2, Resend) with no extra recurring costs above GoDaddy.
- **Available on Request:**
  - Full GitHub repository transfer or collaborator access.
  - Secure handover of active production environment variables.
  - Guided or hands-on transfer of Turso, Cloudflare R2, Resend, and Vercel to accounts owned by Purple Project or an appointed maintenance provider.
