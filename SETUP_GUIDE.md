# SETUP GUIDE — Hindustan Multi Services Website

Complete step-by-step manual setup guide to get every feature working.  
Follow sections in order. Each section is independent — tick off as you complete.

---

## TABLE OF CONTENTS

1. [Local Development Setup](#1-local-development-setup)
2. [Supabase — Database Setup](#2-supabase--database-setup)
3. [Supabase — Authentication (Admin Login)](#3-supabase--authentication-admin-login)
4. [Razorpay — Payment Gateway](#4-razorpay--payment-gateway)
5. [Resend — Email Notifications](#5-resend--email-notifications)
6. [Google Analytics 4](#6-google-analytics-4)
7. [Google Tag Manager (Optional)](#7-google-tag-manager-optional)
8. [Vercel — Deployment](#8-vercel--deployment)
9. [Custom Domain Setup](#9-custom-domain-setup)
10. [Razorpay Webhook — Production](#10-razorpay-webhook--production)
11. [Google Search Console](#11-google-search-console)
12. [Post-Launch Checklist](#12-post-launch-checklist)

---

## 1. LOCAL DEVELOPMENT SETUP

### 1.1 Install dependencies

```bash
cd hindustan-multi-services
npm install
```

### 1.2 Create your local environment file

```bash
cp .env.example .env.local
```

Open `.env.local` in your editor. You will fill in values as you complete each section below.

### 1.3 Start the development server

```bash
npm run dev
```

Open http://localhost:3000 — you should see the homepage with full styling.

> **Note:** The booking form and admin dashboard will not work until you complete the Supabase setup in Section 2.

---

## 2. SUPABASE — DATABASE SETUP

This powers: booking form, lead capture, admin dashboard, all data storage.

### 2.1 Create a Supabase account

1. Go to https://supabase.com
2. Click **Start your project** → sign up with GitHub or email
3. Verify your email if required

### 2.2 Create a new project

1. Click **New project**
2. Fill in:
   - **Name:** `hindustan-multi-services`
   - **Database Password:** create a strong password — **save this somewhere safe**
   - **Region:** `Southeast Asia (Singapore)` — closest to India
3. Click **Create new project**
4. Wait 1–2 minutes for the project to be ready

### 2.3 Get your API keys

1. In your Supabase project, go to **Settings** (gear icon, bottom left)
2. Click **API** in the left sidebar
3. Copy these three values into your `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> **IMPORTANT:** `SUPABASE_SERVICE_ROLE_KEY` is secret. Never commit it. Never expose it in browser code. It is only used in server-side API routes.

### 2.4 Run the database migration

1. In your Supabase project, click **SQL Editor** in the left sidebar
2. Click **New query**
3. Open the file `supabase/migrations/001_initial_schema.sql` from this project
4. Copy the entire contents of that file
5. Paste it into the SQL Editor
6. Click **Run** (or press Ctrl+Enter / Cmd+Enter)
7. You should see: `Success. No rows returned`

### 2.5 Verify tables were created

1. Click **Table Editor** in the left sidebar
2. You should see these tables listed:
   - `leads`
   - `bookings`
   - `booking_slots`
   - `payments`
   - `visit_reports`
   - `analytics_events`
   - `audit_logs`

If any table is missing, re-run the SQL from step 2.4.

### 2.6 Seed initial booking slots (important for booking form)

The booking form shows available time slots. You need to pre-populate them.

1. In Supabase SQL Editor, click **New query**
2. Paste and run this SQL — it creates slots for the next 60 days:

```sql
-- Generate booking slots for next 60 days (Mon–Sat, 4 slots per day)
DO $$
DECLARE
  d date := current_date + 1;
  slot_times text[] := ARRAY[
    '9:00 AM – 11:00 AM',
    '11:00 AM – 1:00 PM',
    '2:00 PM – 4:00 PM',
    '4:00 PM – 6:00 PM'
  ];
  t text;
BEGIN
  WHILE d <= current_date + 60 LOOP
    -- Skip Sundays (0 = Sunday in PostgreSQL)
    IF EXTRACT(DOW FROM d) != 0 THEN
      FOREACH t IN ARRAY slot_times LOOP
        INSERT INTO booking_slots (slot_date, slot_time, capacity, booked)
        VALUES (d, t, 3, 0)
        ON CONFLICT (slot_date, slot_time) DO NOTHING;
      END LOOP;
    END IF;
    d := d + 1;
  END LOOP;
END $$;
```

3. Click **Run** — you should see `Success`
4. Go to **Table Editor → booking_slots** to verify rows were inserted

> **Tip:** Run this SQL again every month to keep slots available. You can also set up a Supabase Edge Function to auto-generate slots, but manual is fine to start.

### 2.7 Test the connection

1. Restart your dev server: `npm run dev`
2. Go to http://localhost:3000/book-site-visit
3. Fill in the form and submit — if you see a booking reference, Supabase is connected

---

## 3. SUPABASE — AUTHENTICATION (ADMIN LOGIN)

This powers: `/admin` dashboard login.

### 3.1 Create the admin user

1. In Supabase, go to **Authentication** in the left sidebar
2. Click **Users** tab
3. Click **Add user** → **Create new user**
4. Fill in:
   - **Email:** your admin email (e.g. `admin@hindustanmultiservices.com`)
   - **Password:** create a strong password — **save this**
   - **Auto Confirm User:** toggle ON
5. Click **Create user**

### 3.2 Test admin login

1. Go to http://localhost:3000/admin/login
2. Enter the email and password you just created
3. You should be redirected to http://localhost:3000/admin (the dashboard)
4. You should see booking and lead counts (will be 0 initially)

### 3.3 Configure Auth settings (security)

1. In Supabase, go to **Authentication → Settings**
2. Under **User Signups**, toggle **Enable email signups** to **OFF**
   - This prevents anyone from self-registering as admin
3. Under **Email**, set **Confirm email** to ON
4. Click **Save**

---

## 4. RAZORPAY — PAYMENT GATEWAY

This powers: ₹500 online payment in the booking form.

### 4.1 Create a Razorpay account

1. Go to https://razorpay.com
2. Click **Sign Up** → fill in your details
3. Verify your mobile number and email
4. You will land on the Razorpay Dashboard

### 4.2 Complete KYC (required for live payments)

> You can skip KYC for now and use Test Mode. Come back to this before going live.

1. In Razorpay Dashboard, go to **Account & Settings → Business Profile**
2. Fill in all business details:
   - Business name: `Hindustan Multi Services`
   - Business type: `Proprietorship` or as applicable
   - PAN number
   - Bank account details
3. Upload required documents
4. Submit for verification (takes 1–3 business days)

### 4.3 Get Test Mode API keys

1. In Razorpay Dashboard, make sure you are in **Test Mode** (toggle at top)
2. Go to **Account & Settings → API Keys**
3. Click **Generate Test Key**
4. Copy both keys into your `.env.local`:

```
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx
```

### 4.4 Set up Webhook Secret (for local testing)

1. In Razorpay Dashboard → **Account & Settings → Webhooks**
2. Click **Add New Webhook**
3. For now, enter a placeholder URL: `https://example.com/api/webhooks/razorpay`
   (you will update this after Vercel deployment)
4. Under **Secret**, enter any strong random string — copy it
5. Under **Active Events**, check:
   - `payment.captured`
   - `payment.failed`
6. Click **Save**
7. Add the secret to your `.env.local`:

```
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret_here
```

### 4.5 Test a payment

1. Go to http://localhost:3000/book-site-visit
2. Fill in all steps of the booking form
3. On Step 5, select **Pay Online Now**
4. Click **Confirm Booking**
5. The Razorpay checkout modal should open
6. Use Razorpay test card:
   - Card number: `4111 1111 1111 1111`
   - Expiry: any future date
   - CVV: any 3 digits
   - OTP: `1234`
7. Payment should succeed and you should see the booking reference

---

## 5. RESEND — EMAIL NOTIFICATIONS

This powers: booking confirmation emails to customers and office notifications.

> **Note:** Email sending code is scaffolded but not yet wired to the booking flow. This section sets up the credentials so you can add email triggers later.

### 5.1 Create a Resend account

1. Go to https://resend.com
2. Click **Get Started** → sign up with GitHub or email
3. Verify your email

### 5.2 Get your API key

1. In Resend Dashboard, go to **API Keys**
2. Click **Create API Key**
3. Name it: `hindustan-multi-services-production`
4. Permission: **Full access**
5. Click **Add**
6. Copy the key immediately (shown only once)
7. Add to `.env.local`:

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
NOTIFICATION_EMAIL=your-office-email@gmail.com
```

### 5.3 Verify your sending domain (for production)

1. In Resend Dashboard, go to **Domains**
2. Click **Add Domain**
3. Enter: `hindustanmultiservices.com`
4. Resend will give you DNS records to add
5. Log in to your domain registrar (GoDaddy / Namecheap / etc.)
6. Add the DNS records Resend provides (TXT and MX records)
7. Click **Verify** in Resend — takes 5–30 minutes

> Until domain is verified, emails will send from `onboarding@resend.dev` in test mode.

---

## 6. GOOGLE ANALYTICS 4

This powers: website traffic tracking, conversion tracking.

### 6.1 Create a Google Analytics account

1. Go to https://analytics.google.com
2. Sign in with your Google account
3. Click **Start measuring**
4. Fill in:
   - **Account name:** `Hindustan Multi Services`
5. Click **Next**

### 6.2 Create a GA4 Property

1. **Property name:** `hindustanmultiservices.com`
2. **Reporting time zone:** `India`
3. **Currency:** `Indian Rupee (₹)`
4. Click **Next**
5. Fill in business details → Click **Create**
6. Accept the Terms of Service

### 6.3 Set up a Web Data Stream

1. Choose **Web**
2. **Website URL:** `https://hindustanmultiservices.com`
3. **Stream name:** `HMS Website`
4. Click **Create stream**

### 6.4 Get your Measurement ID

1. You will see a **Measurement ID** like `G-XXXXXXXXXX`
2. Copy it into your `.env.local`:

```
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 6.5 Add GA4 script to the website

Currently the Measurement ID is stored but the GA4 script is not yet injected. Add it to `src/app/layout.tsx`:

1. Open `src/app/layout.tsx`
2. Add this inside the `<head>` tag, after `<LocalBusinessSchema />`:

```tsx
{process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID && (
  <>
    <script
      async
      src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}`}
    />
    <script
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
          });
        `,
      }}
    />
  </>
)}
```

3. Save the file and restart dev server

### 6.6 Verify GA4 is working

1. Go to your website in the browser
2. In GA4 Dashboard, go to **Reports → Realtime**
3. You should see 1 active user (yourself)

---

## 7. GOOGLE TAG MANAGER (OPTIONAL)

Use GTM if you want to manage multiple tracking scripts without code changes.

### 7.1 Create a GTM account

1. Go to https://tagmanager.google.com
2. Click **Create Account**
3. **Account name:** `Hindustan Multi Services`
4. **Container name:** `hindustanmultiservices.com`
5. **Target platform:** Web
6. Click **Create** → Accept terms

### 7.2 Get your GTM ID

1. You will see a container ID like `GTM-XXXXXXX`
2. Add to `.env.local`:

```
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

### 7.3 Add GTM to the website

1. GTM gives you two code snippets — add them to `src/app/layout.tsx`:

In `<head>`:
```html
<script dangerouslySetInnerHTML={{__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');`}} />
```

In `<body>` (first thing after opening tag):
```html
<noscript dangerouslySetInnerHTML={{__html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`}} />
```

---

## 8. VERCEL — DEPLOYMENT

This hosts the website at your domain.

### 8.1 Create a Vercel account

1. Go to https://vercel.com
2. Click **Sign Up** → sign up with GitHub (recommended)

### 8.2 Push your code to GitHub

1. Create a new **private** repository on GitHub:
   - Go to https://github.com/new
   - Name: `hindustan-multi-services`
   - Visibility: **Private**
   - Do NOT initialise with README
   - Click **Create repository**

2. Connect your local repo to GitHub:

```bash
cd hindustan-multi-services
git remote add origin https://github.com/YOUR_USERNAME/hindustan-multi-services.git
git branch -M main
git push -u origin main
```

### 8.3 Import project to Vercel

1. In Vercel Dashboard, click **Add New → Project**
2. Click **Import** next to your `hindustan-multi-services` repository
3. Framework Preset: **Next.js** (auto-detected)
4. Root Directory: leave as `/`
5. **Do NOT click Deploy yet** — add environment variables first

### 8.4 Add environment variables in Vercel

1. Expand **Environment Variables** section
2. Add each variable from your `.env.local` one by one:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SITE_URL` | `https://hindustanmultiservices.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | your Supabase service role key |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | your Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | your Razorpay secret |
| `RAZORPAY_WEBHOOK_SECRET` | your Razorpay webhook secret |
| `RESEND_API_KEY` | your Resend API key |
| `NOTIFICATION_EMAIL` | your office email |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | your GA4 ID |

3. For each variable, set **Environment** to: `Production`, `Preview`, `Development`
4. Click **Deploy**

### 8.5 Wait for deployment

1. Vercel will build and deploy — takes 2–3 minutes
2. You will get a URL like `hindustan-multi-services.vercel.app`
3. Open it — the website should be live with full styling

### 8.6 Verify deployment

Check these URLs work:
- `https://hindustan-multi-services.vercel.app/` — homepage
- `https://hindustan-multi-services.vercel.app/products` — products page
- `https://hindustan-multi-services.vercel.app/book-site-visit` — booking form
- `https://hindustan-multi-services.vercel.app/admin/login` — admin login
- `https://hindustan-multi-services.vercel.app/sitemap.xml` — sitemap
- `https://hindustan-multi-services.vercel.app/robots.txt` — robots

---

## 9. CUSTOM DOMAIN SETUP

Connect `hindustanmultiservices.com` to Vercel.

### 9.1 Add domain in Vercel

1. In Vercel, go to your project → **Settings → Domains**
2. Type `hindustanmultiservices.com` → click **Add**
3. Also add `www.hindustanmultiservices.com` → click **Add**
4. Vercel will show you DNS records to add

### 9.2 Update DNS records at your registrar

Log in to wherever you bought the domain (GoDaddy, Namecheap, BigRock, etc.):

**For the root domain (`hindustanmultiservices.com`):**
- Type: `A`
- Name: `@`
- Value: `76.76.21.21`

**For www (`www.hindustanmultiservices.com`):**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com`

### 9.3 Wait for DNS propagation

- DNS changes take 15 minutes to 48 hours
- Check status in Vercel → **Settings → Domains** — it will show a green tick when ready

### 9.4 Verify HTTPS

1. Once DNS propagates, open https://hindustanmultiservices.com
2. You should see a padlock icon — SSL is automatic via Vercel

### 9.5 Update NEXT_PUBLIC_SITE_URL in Vercel

1. Go to Vercel → **Settings → Environment Variables**
2. Find `NEXT_PUBLIC_SITE_URL`
3. Update value to: `https://hindustanmultiservices.com`
4. Click **Save**
5. Go to **Deployments** → click **Redeploy** on the latest deployment

---

## 10. RAZORPAY WEBHOOK — PRODUCTION

Connect Razorpay to your live website so payment confirmations are automatic.

### 10.1 Update webhook URL in Razorpay

1. Go to Razorpay Dashboard → **Account & Settings → Webhooks**
2. Find the webhook you created in Section 4.4
3. Click **Edit**
4. Update the URL to:
   ```
   https://hindustanmultiservices.com/api/webhooks/razorpay
   ```
5. Click **Save**

### 10.2 Switch to Live Mode (after KYC approval)

1. In Razorpay Dashboard, toggle from **Test Mode** to **Live Mode**
2. Go to **Account & Settings → API Keys**
3. Click **Generate Live Key**
4. Copy the new live keys
5. In Vercel → **Settings → Environment Variables**, update:
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID` → live key ID
   - `RAZORPAY_KEY_SECRET` → live secret
6. Redeploy on Vercel

### 10.3 Test live payment

1. Make a real booking on the live website
2. Pay ₹500 using a real UPI or card
3. Check Razorpay Dashboard → **Transactions** — payment should appear
4. Check Supabase → **Table Editor → bookings** — `payment_status` should be `paid`
5. Check Supabase → **Table Editor → payments** — a payment record should exist

---

## 11. GOOGLE SEARCH CONSOLE

Register your website with Google for SEO indexing.

### 11.1 Add your property

1. Go to https://search.google.com/search-console
2. Click **Add property**
3. Choose **URL prefix**
4. Enter: `https://hindustanmultiservices.com`
5. Click **Continue**

### 11.2 Verify ownership

1. Google will give you an HTML file to download
2. Place it in the `public/` folder of your project:
   ```
   public/googleXXXXXXXXXXXXXXXX.html
   ```
3. Commit and push:
   ```bash
   git add public/googleXXXXXXXXXXXXXXXX.html
   git commit -m "chore: add Google Search Console verification file"
   git push
   ```
4. Wait for Vercel to redeploy (1–2 minutes)
5. Click **Verify** in Search Console

### 11.3 Submit your sitemap

1. In Search Console, go to **Sitemaps** in the left sidebar
2. Enter: `sitemap.xml`
3. Click **Submit**
4. Status should change to **Success** within a few minutes

---

## 12. POST-LAUNCH CHECKLIST

Go through this list before announcing the website is live.

### Website

- [ ] Homepage loads correctly on mobile and desktop
- [ ] All navigation links work
- [ ] Products page shows all 12 products
- [ ] Each product detail page loads
- [ ] Service areas pages load (Pune, PCMC, Lonavala)
- [ ] Contact page shows correct phone number
- [ ] About page loads
- [ ] Blog page loads (shows "coming soon")
- [ ] Dealers & Builders form loads
- [ ] Privacy Policy, Terms, Site Visit Policy pages load
- [ ] Footer links all work
- [ ] Mobile bottom bar (Call / WhatsApp / Book Visit) works
- [ ] WhatsApp link opens WhatsApp with correct number
- [ ] Phone number tap-to-call works on mobile

### Booking Form

- [ ] All 5 steps of the booking form work
- [ ] Form validation shows errors for empty required fields
- [ ] Phone number validation rejects invalid numbers
- [ ] PIN code validation works
- [ ] Date selector shows future dates only (no Sundays)
- [ ] Time slot selection works
- [ ] Cash payment option submits successfully
- [ ] Online payment opens Razorpay modal
- [ ] Test payment completes successfully
- [ ] Booking reference is shown after submission
- [ ] Booking appears in Supabase `bookings` table
- [ ] Booking appears in Admin Dashboard at `/admin/bookings`

### Admin Dashboard

- [ ] `/admin/login` loads
- [ ] Login with admin credentials works
- [ ] Dashboard shows booking and lead counts
- [ ] Bookings table shows submitted bookings
- [ ] Leads table shows submitted leads
- [ ] Sign out works

### SEO

- [ ] `https://hindustanmultiservices.com/sitemap.xml` loads and lists all pages
- [ ] `https://hindustanmultiservices.com/robots.txt` loads correctly
- [ ] Page titles are correct (check browser tab)
- [ ] Open Graph preview works — test at https://opengraph.xyz
- [ ] JSON-LD schema is valid — test at https://validator.schema.org

### Analytics

- [ ] GA4 Realtime shows active users when you visit the site
- [ ] No console errors related to analytics

### Performance

- [ ] Run Lighthouse audit: open Chrome DevTools → Lighthouse → Analyze
- [ ] Performance score above 80
- [ ] Accessibility score above 90
- [ ] SEO score 100

### Security

- [ ] `.env.local` is NOT committed to git (check `git status`)
- [ ] `SUPABASE_SERVICE_ROLE_KEY` is not visible in browser network tab
- [ ] Admin dashboard redirects to login if not authenticated
- [ ] `/api/` routes return errors for invalid input

---

## QUICK REFERENCE — Environment Variables

```env
# Site
NEXT_PUBLIC_SITE_URL=https://hindustanmultiservices.com

# Supabase (get from supabase.com → Settings → API)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Razorpay (get from razorpay.com → Settings → API Keys)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

# Resend (get from resend.com → API Keys)
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
NOTIFICATION_EMAIL=office@hindustanmultiservices.com

# Analytics (get from analytics.google.com)
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

---

## QUICK REFERENCE — Important URLs

| URL | Purpose |
|-----|---------|
| `https://hindustanmultiservices.com` | Live website |
| `https://hindustanmultiservices.com/admin` | Admin dashboard |
| `https://hindustanmultiservices.com/admin/login` | Admin login |
| `https://hindustanmultiservices.com/book-site-visit` | Booking form |
| `https://hindustanmultiservices.com/api/webhooks/razorpay` | Razorpay webhook endpoint |
| `https://hindustanmultiservices.com/sitemap.xml` | Sitemap for Google |
| `https://hindustanmultiservices.com/robots.txt` | Robots file |
| `https://supabase.com` | Database management |
| `https://dashboard.razorpay.com` | Payment management |
| `https://vercel.com` | Hosting & deployments |
| `https://resend.com` | Email management |
| `https://analytics.google.com` | Website analytics |
| `https://search.google.com/search-console` | SEO & indexing |

---

## MONTHLY MAINTENANCE TASKS

- **Booking slots:** Run the slot-generation SQL from Section 2.6 every month to keep future slots available
- **Supabase backups:** Go to Supabase → Settings → Database → Backups — verify daily backups are running
- **Razorpay settlements:** Check Razorpay Dashboard → Settlements for payment reconciliation
- **Analytics review:** Check GA4 monthly for traffic trends and top pages
- **Search Console:** Check for crawl errors or manual actions monthly

---

*Last updated: December 2026*  
*Project: Hindustan Multi Services Website*  
*Tech: Next.js 16 · Supabase · Razorpay · Vercel*
