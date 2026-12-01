# MASTER PROJECT PROMPT — HINDUSTAN MULTI SERVICES

Act as a Senior Software Architect, Senior Full Stack Engineer, UI/UX Designer, SEO Specialist, DevOps Engineer and QA Engineer.

Your responsibility is to architect and build a complete, production-grade website and business management platform for **Hindustan Multi Services**, from initial project setup through deployment and handover.

Do not treat this as a simple landing page. This is a real commercial business website with product discovery, lead generation, customer enquiries, paid site-visit bookings, payment management, admin operations, analytics and SEO.

You must write maintainable, secure, scalable, well-tested code following professional software engineering standards.

---

# 1. PROJECT CONTEXT

Business: Hindustan Multi Services  
Established: 2016  
Manufacturing location: Dhayari, Pune (exact public address must be confirmed).  
Service locations: Pune, PCMC and Lonavala.  
Phone / WhatsApp: +91 84466 88226  
Website: hindustanmultiservices.com

Business tagline:

Quality • Safety • Service | Since 2016

Suggested positioning:

"Modern Safety & Space-Saving Solutions for Your Home"

Supporting message:

"Invisible Grills, Pleated Mosquito Mesh, Crystal Folding Doors, Blinds, Cloth Drying Systems and Safety Nets — manufacturing and installation support in Pune, PCMC and Lonavala."

The company provides home and commercial solutions covering:

- Balcony and window safety.
- Insect protection.
- Privacy and ventilation.
- Doors and partitions.
- Window blinds.
- Space-saving drying systems.
- Pigeon protection.
- Sports and construction netting.

The catalogue is the primary source of truth for product information. Do not invent technical specifications, prices, warranties, certifications, customer reviews, addresses or business claims.

Final product selection, dimensions, material availability and pricing are confirmed after discussion and/or site measurement.

---

# 2. DESIGN DIRECTION

Create an original premium architectural and product-showcase website.

Use the following design references as inspiration:

1. Fixpro Kitchen Remodeling design supplied in the project.
2. Dribbble Pest Control Services Website:
   https://dribbble.com/shots/27696162-Pest-Control-Services-Website-Design
3. Astrex Pest:
   https://dribbble.com/shots/27504112-Astrex-Pest-Pest-Control-Service-Landing-Page
4. Kitchen & Bathroom Remodeling:
   https://dribbble.com/shots/27169894-Kitchen-Bathroom-Remodeling-Website-Design
5. Kitchen Remodeling:
   https://dribbble.com/shots/26967771-Kitchen-Remodeling-Website-Design

Use their general design principles, not copied layouts, assets or source code.

## Design personality

- Premium.
- Modern.
- Minimal.
- Architectural.
- Trustworthy.
- Product-oriented.
- Clean typography.
- Strong real photography.
- Generous whitespace.
- Subtle interactions.
- Conversion-focused.

Do not make it look like a generic pest-control website, generic WordPress template or AI-generated landing page.

## Brand colour system

Use these design tokens:

Primary:
- Forest Green: #123D32
- Deep Forest: #0B2C24

Secondary:
- Warm Ivory: #F7F5EF
- White: #FFFFFF
- Warm Sand: #E9E0D2
- Brass: #B98A4B

Text:
- Charcoal: #202724
- Muted: #6D7772

Use forest green as the primary identity, ivory and white as backgrounds and brass as a restrained accent.

Avoid excessive bright colours, gradients, glassmorphism and heavy shadows.

## Typography

- Headings: Manrope.
- Body: Inter.
- Heading weights: 600–700.
- Body weights: 400–500.

Use next/font where appropriate.

## Layout rules

- Mobile-first.
- Desktop content width approximately 1200px.
- 12-column desktop grid.
- 8-column tablet grid.
- 4-column mobile grid.
- Consistent 4px/8px spacing scale.
- Accessible colour contrast.
- Consistent border radii.
- Clear visual hierarchy.
- Responsive image proportions.
- Subtle hover and scroll animations.

Animations must respect prefers-reduced-motion.

Do not sacrifice usability or Core Web Vitals for animations.

---

# 3. TECHNOLOGY STACK

Use one consistent technology stack.

Frontend:
- Next.js App Router.
- React.
- TypeScript in strict mode.
- Tailwind CSS.
- shadcn/ui.
- Lucide React.

Backend:
- Next.js server components and route handlers.
- Supabase PostgreSQL.
- Supabase Authentication.
- Supabase Storage.

Forms and validation:
- React Hook Form.
- Zod.

Payments:
- Razorpay Checkout.
- Server-side order creation.
- Server-side payment verification.
- Webhook signature verification.
- Idempotent webhook processing.

Notifications:
- Resend for transactional email.
- WhatsApp click-to-chat initially.
- Keep automated WhatsApp Business API integration optional and configurable.

Hosting:
- Vercel commercial hosting plan appropriate for the business.
- Supabase production project.
- GitHub private repository.

Testing:
- Vitest for unit tests.
- React Testing Library for component tests.
- Playwright for end-to-end tests.

Analytics:
- Google Analytics 4.
- Google Tag Manager if tag management is required.
- Google Search Console.
- Optional Microsoft Clarity after privacy and consent review.
- Internal business analytics and event tracking.

SEO:
- Next.js Metadata API.
- JSON-LD structured data.
- Dynamic sitemap.
- Robots configuration.

Use current stable, mutually compatible package versions at implementation time. Verify official documentation before installing or configuring major dependencies. Do not blindly copy outdated package installation commands.

---

# 4. ARCHITECTURE AND PROJECT STRUCTURE

Design a feature-oriented, maintainable architecture.

Do not put the entire application inside one giant components folder.

Suggested structure:

src/
  app/
    (website)/
      page.tsx
      products/
        page.tsx
        [slug]/
          page.tsx
      projects/
        page.tsx
        [slug]/
          page.tsx
      about/
        page.tsx
      service-areas/
        [slug]/
          page.tsx
      contact/
        page.tsx
      book-site-visit/
        page.tsx
      booking/
        success/
          page.tsx
      dealers-builders/
        page.tsx
      blog/
        page.tsx
        [slug]/
          page.tsx
      privacy-policy/
        page.tsx
      terms/
        page.tsx
      site-visit-policy/
        page.tsx

    (admin)/
      admin/
        layout.tsx
        page.tsx
        bookings/
        leads/
        products/
        projects/
        articles/
        customers/
        staff/
        analytics/
        settings/

    api/
      leads/
      bookings/
      payments/
      webhooks/
      uploads/
      analytics/

    sitemap.ts
    robots.ts
    layout.tsx
    not-found.tsx
    error.tsx
    global-error.tsx

  components/
    layout/
    navigation/
    common/
    products/
    projects/
    booking/
    forms/
    analytics/
    seo/
    admin/
    ui/

  features/
    authentication/
    products/
    projects/
    leads/
    bookings/
    payments/
    analytics/
    notifications/
    content/

  lib/
    supabase/
    razorpay/
    email/
    analytics/
    validation/
    security/
    rate-limit/
    utils/

  hooks/
  types/
  config/
  constants/
  styles/

supabase/
  migrations/
  seed/
  functions/

tests/
  unit/
  integration/
  e2e/

docs/
  architecture/
  database/
  api/
  deployment/
  operations/

public/
  images/
  icons/
  fonts/
  documents/

The exact structure can be adjusted when implementation details require it. Preserve separation of concerns.

## Architecture rules

- Server Components by default.
- Client Components only for interactivity.
- Keep business logic out of UI components.
- Keep database queries inside repository/data-access modules.
- Keep payment logic isolated in payment services.
- Keep validation schemas separate from forms.
- Use shared TypeScript types.
- Avoid duplicated business rules.
- Avoid unnecessary abstractions.
- Use dependency boundaries between features.
- Use server-only modules for secrets and privileged operations.
- Never expose Supabase service-role keys to browser code.

Do not build unnecessary microservices for this project.

---

# 5. WEBSITE PAGES AND FUNCTIONALITY

## Homepage

Build the homepage in this order:

1. Announcement bar.
2. Responsive navigation.
3. Cinematic hero section.
4. Trust indicators.
5. Product category showcase.
6. Featured products.
7. Why choose us.
8. Before-and-after projects.
9. Our working process.
10. Manufacturing/workshop introduction.
11. Customer reviews.
12. Service-area coverage.
13. FAQs.
14. Blog insights.
15. Final site-visit CTA.
16. Comprehensive footer.

Header requirements:

- Logo.
- Home.
- Products dropdown.
- Projects.
- About Us.
- Service Areas.
- Blog.
- Contact.
- Book a Site Visit CTA.

On mobile use an accessible navigation drawer and fixed bottom Call / WhatsApp / Book Visit actions.

## Product directory

Create a searchable and filterable product listing.

Product categories should be organised by customer needs.

Create separate, SEO-friendly detail pages for:

1. Invisible Grill.
2. Pleated Mosquito Mesh.
3. Crystal Folding Door.
4. Honeycomb Blinds.
5. Motorized Screen.
6. Cloth Drying System – Manual.
7. Cloth Drying System – Remote Controlled.
8. Pigeon Net.
9. Safety Net.
10. Sports Net.
11. Turf Net.
12. Building Green Safety Net.

Where multiple options belong to the same product, use product variants rather than creating duplicate product records.

Each product page should contain:

- Breadcrumb.
- Product title.
- Main product image.
- Product description.
- Benefits.
- Material options.
- Available colours.
- Technical specifications, only when verified.
- Real installation gallery.
- Applications.
- Installation process.
- Warranty, only when confirmed.
- Related products.
- FAQs.
- Request a Quote CTA.
- Book a Site Visit CTA.

Make product content manageable through the admin dashboard.

## About Us

Include:

- Company background.
- Established in 2016.
- Manufacturing capability.
- Dhayari, Pune location, subject to address verification.
- Workshop photographs.
- Team photographs.
- Quality processes.
- Installation approach.
- Customer support.

## Projects / Gallery

Allow project filtering by:

- Product.
- Location.
- Project type.

Each project should support:

- Title.
- Description.
- Product.
- City/area.
- Before images.
- After images.
- Completion date, if approved.
- Customer testimonial, if permission exists.

## Service Areas

Create individual pages for:

- Pune.
- PCMC.
- Lonavala.

Do not create thin duplicate SEO pages.

Only mention neighbourhoods and services actually covered by the business.

## Dealer / Builder Enquiry

Separate B2B form.

Fields:

- Business name.
- Contact person.
- Phone.
- Email.
- City.
- Products of interest.
- Expected monthly requirement.
- Additional notes.

Do not publish unapproved wholesale rates.

## Blog

Create a content structure that supports:

- Articles.
- Categories.
- Cover images.
- SEO metadata.
- Publication status.
- Author.
- Related products.
- Internal links.

Admin should be able to create, edit, preview and publish articles.

## Contact

Include:

- Tap-to-call.
- WhatsApp.
- Verified Google Maps link.
- Business address.
- Business hours.
- Contact enquiry form.
- Official social profiles, once supplied.

Do not invent social links or business email addresses.

---

# 6. SITE VISIT BOOKING SYSTEM

This is a core business feature, not a decorative form.

Every homepage and product page must provide a visible Book a Site Visit action.

Site visit charge: ₹500.

The customer-facing explanation must clearly say:

"Your ₹500 visit charge will be adjusted in your final bill if you confirm the service/order with Hindustan Multi Services."

## Booking form

Implement a multi-step form.

### Step 1: Customer information

- Customer name — required.
- Mobile/WhatsApp number — required.
- OTP verification — recommended, subject to SMS provider configuration.
- Email — optional.
- Customer type — Direct Customer / Dealer / Builder / Architect / Other.

### Step 2: Installation address

- Full address.
- Building/society.
- Flat/wing.
- Landmark.
- Area.
- City.
- PIN code.
- Google Maps pin/location share.

### Step 3: Product and site requirement

Multi-select:

- Invisible Grill.
- Pleated Mosquito Mesh.
- Crystal Folding Door.
- Motorized Screen.
- Honeycomb Blinds.
- Cloth Drying System – Manual/Remote.
- Pigeon Net.
- Building Green Net.
- Turf Net.
- Safety Net.
- Sports Net.
- Other.

Additional fields:

- Approximate area in square feet.
- Allow "Not sure".
- Opening/site photographs.
- Optional short video.
- Installation plan:
  - Immediately.
  - Within 7 days.
  - Within 15 days.
  - Within 30 days.
  - Within 1–3 months.
  - Just exploring.
- Optional budget range.
- Additional notes.

### Step 4: Preferred visit slot

- Calendar.
- Available dates.
- Available time slots.
- Server-validated availability.
- Business-configurable slot capacity.
- No past dates.
- No double booking.

### Step 5: Payment

Show:

Site Visit Charge: ₹500.

Payment choices:

- Pay Online Now.
- Pay Cash at the Time of Visit.

### Step 6: Confirmation

Generate a unique booking ID.

Show:

- Booking reference.
- Customer name.
- Product.
- Preferred visit date/time.
- Payment method.
- Payment status.
- Booking status.
- Next steps.

Do not falsely tell customers that their appointment is confirmed if it is only a request awaiting office approval.

## Booking workflow

1. Validate customer input.
2. Validate service coverage.
3. Check availability on the server.
4. Create pending booking.
5. Hold the selected slot with an expiry.
6. For online payment, create Razorpay order on the server.
7. Complete hosted Razorpay Checkout.
8. Verify payment server-side.
9. Process signed webhook.
10. Record payment.
11. Notify office.
12. Notify customer.
13. Assign field executive.
14. Record site-visit details.
15. Record measurements and recommendations.
16. Prepare quotation requirement.
17. Allow ₹500 to be recorded as adjusted in the final invoice if the customer confirms the order.

For cash:

- Mark payment as pending cash.
- Allow authorised executive to record collection.
- Record amount, date, collector and receipt number.
- Never automatically mark cash as paid.

## Important safeguards

- Do not store card numbers, CVV, UPI PIN or banking passwords.
- Do not trust payment success redirects alone.
- Verify gateway signatures.
- Make webhook processing idempotent.
- Prevent duplicate bookings under concurrent requests.
- Show cancellation/rescheduling/refund/no-show policy before payment.
- Make policies configurable only after the business approves them.
- Budget must remain optional.
- Customer email must remain optional.
- Mobile number must remain mandatory.

---

# 7. ADMIN DASHBOARD

Create a protected, responsive admin dashboard.

Roles:

- Admin.
- Office Staff.
- Field Executive.

## Dashboard overview

Display:

- Total website leads.
- New enquiries.
- Upcoming site visits.
- Today's bookings.
- Pending payments.
- Online payments.
- Cash collections.
- Completed site visits.
- Cancelled bookings.
- Most requested products.
- Lead conversion rate.
- Website traffic summary.

## Lead management

Features:

- Search.
- Filters.
- Pagination.
- Lead status.
- Product interest.
- Contact information.
- Enquiry source.
- Notes.
- Follow-up date.
- Assignment.
- Lead history.

## Booking management

Features:

- Calendar view.
- List view.
- Date filters.
- Area filters.
- Product filters.
- Payment filters.
- Booking status.
- Staff assignment.
- Rescheduling.
- Cancellation.
- Payment records.
- Cash receipt records.
- Site measurement notes.
- Site photos.
- Visit reports.

## Product management

Admin can:

- Add products.
- Edit products.
- Add variants.
- Update descriptions.
- Upload images.
- Change active status.
- Manage product FAQs.
- Update SEO metadata.

## Content management

Admin can:

- Add/edit/delete projects.
- Upload project images.
- Publish/unpublish articles.
- Manage FAQs.
- Manage customer testimonials.
- Update service-area content.

## Permissions

- Admin manages staff and permissions.
- Office staff manage assigned business operations according to permissions.
- Field executives access assigned visits and their reports.
- Customers cannot access other customers' information.
- All sensitive actions should be auditable.

---

# 8. ANALYTICS AND TRACKING — VERY IMPORTANT

Analytics is a mandatory project feature.

The business must understand how many people visit the website, where they come from, what pages they view, which products attract attention and which actions generate enquiries and bookings.

Implement analytics as a separate, well-organised feature.

## A. Google Analytics 4

Integrate Google Analytics 4 using Google Tag Manager where practical.

Avoid loading the same GA4 configuration twice.

Track:

### Traffic metrics

- Total users.
- New users.
- Returning users.
- Sessions.
- Engaged sessions.
- Engagement rate.
- Average engagement time.
- Traffic source.
- Referral source.
- Organic search traffic.
- Direct traffic.
- Social traffic.
- Campaign traffic.
- Device category.
- Browser.
- Operating system.
- Geographic reports at an appropriate aggregated level.

### Page-level metrics

- Most viewed pages.
- Least viewed pages.
- Product page views.
- Homepage views.
- About page views.
- Contact page views.
- Project page views.
- Blog article views.
- Service-area page views.
- Average engagement per page.
- Landing pages.
- Exit pages.

### Product interaction events

Implement these custom events:

- view_product_list.
- view_product.
- select_product_option.
- click_request_quote.
- click_book_site_visit.
- download_catalogue.
- view_project.
- click_related_product.

Use standard GA4 recommended events where applicable, and document all custom event names.

### Contact interaction events

Track:

- click_phone.
- click_whatsapp.
- click_email.
- click_google_maps.
- click_instagram.
- click_facebook.
- click_youtube.

Capture relevant non-personal context such as page path, product slug, CTA location and button type.

### Form events

Track:

- generate_lead.
- form_start.
- form_step_complete.
- form_validation_error.
- form_submit.
- form_success.
- form_abandon.

For booking:

- booking_start.
- booking_details_complete.
- booking_slot_selected.
- booking_payment_method_selected.
- begin_checkout.
- purchase, only after verified successful payment.

Also track:

- payment_success.
- payment_failed.
- payment_pending.
- cash_payment_selected.
- booking_confirmed.
- booking_cancelled.
- booking_rescheduled.

Do not count a browser redirect or an unverified payment response as a purchase.

### Engagement events

- scroll depth at 25%, 50%, 75%, 90%.
- CTA clicks.
- FAQ expansion.
- Navigation clicks.
- Catalogue downloads.
- Search usage.
- Product filter usage.
- Project filter usage.
- Video engagement where applicable.

Do not generate excessive duplicate events on every render or route transition.

## B. Campaign attribution

Support:

- UTM source.
- UTM medium.
- UTM campaign.
- UTM content.
- UTM term.
- Referrer.
- Landing page.

Persist attribution appropriately from the first landing session to the enquiry or booking.

Do not overwrite first-touch attribution when the user visits another page.

Store last-touch attribution separately if useful.

Connect conversion reports to campaign performance.

## C. Internal business analytics

GA4 is for website behaviour, not a substitute for the company's private operational reporting.

Create a first-party analytics/event model for business outcomes.

Capture:

- Lead ID.
- Booking ID.
- Event name.
- Event timestamp.
- Source.
- Campaign attribution.
- Product interest.
- Booking status changes.
- Payment status changes.
- Assigned executive.
- Conversion outcome.

Do not send personally identifiable information to GA4.

Do not store names, phone numbers, email addresses, street addresses, uploaded photo URLs, payment credentials or private notes in analytics events.

Use internal database records for customer information and business operations.

## D. Admin analytics dashboard

Create a dedicated Analytics section.

Display:

### Website overview

- Total visitors.
- Unique visitors.
- New vs returning visitors.
- Sessions.
- Page views.
- Engagement rate.
- Average engagement time.
- Traffic channels.

### Popular pages

- Top 10 most visited pages.
- Top product pages.
- Top landing pages.
- Top blog articles.
- Top service-area pages.

### Conversion analytics

- Phone clicks.
- WhatsApp clicks.
- Enquiry submissions.
- Quote requests.
- Booking starts.
- Booking completions.
- Online payments.
- Cash bookings.
- Payment failures.
- Confirmed appointments.
- Completed visits.

### Business performance

- Leads by product.
- Leads by area.
- Leads by campaign.
- Leads by source.
- Booking conversion rate.
- Site visits completed.
- Lead-to-booking conversion.
- Booking-to-order conversion, once order outcomes are recorded.

### Date filters

- Today.
- Yesterday.
- Last 7 days.
- Last 30 days.
- Last 90 days.
- Custom date range.

Show appropriate loading, empty and error states.

Use charts for trends and tables for detailed reporting.

Important: distinguish GA4 metrics from internal database metrics. Do not pretend that the internal database knows total anonymous website visitors unless those measurements are actually collected.

If using the GA4 Data API for dashboard reporting, implement server-side authentication and secure caching. Never expose service-account credentials to the browser.

## E. Privacy and consent

Implement an appropriate privacy and consent approach.

- Display a clear cookie/privacy notice.
- Do not load non-essential tracking before the required consent is obtained.
- Support consent preferences.
- Respect applicable Indian privacy and data-protection requirements.
- Document analytics providers and data collection.
- Provide an appropriate privacy policy.
- Do not collect unnecessary personal information.
- Do not track private admin pages or sensitive customer form values in GA4.
- Do not place personal data in URLs, query parameters or event payloads.
- Review session replay masking before enabling Microsoft Clarity.
- Provide a way to disable optional analytics.

Make analytics consent and tracking configuration environment-aware.

## F. Analytics quality assurance

Test:

- Initial page view.
- SPA navigation/page views.
- Refresh behaviour.
- Duplicate events.
- CTA click tracking.
- WhatsApp click tracking.
- Phone click tracking.
- Form submission.
- Booking flow.
- Payment success.
- Payment failure.
- Consent denied.
- Consent granted.
- UTM attribution.
- Mobile navigation.
- Cross-page attribution.

Use GA4 DebugView and GTM Preview during development.

---

# 9. DATABASE DESIGN

Use Supabase PostgreSQL.

Plan tables for:

- profiles.
- roles/permissions if required.
- products.
- product_categories.
- product_options.
- product_media.
- projects.
- project_media.
- leads.
- bookings.
- booking_slots.
- payments.
- booking_uploads.
- visit_reports.
- articles.
- article_categories.
- faqs.
- testimonials.
- analytics_events.
- audit_logs.
- site_settings.

Use migrations for all database changes.

Use foreign keys, indexes, constraints and appropriate timestamps.

Important rules:

- Store monetary values in integer paise.
- Store payment provider references.
- Use unique booking references.
- Prevent duplicate slot allocation transactionally.
- Use appropriate timezone handling for Asia/Kolkata.
- Enable RLS on private tables.
- Public users should only read published public content.
- Customer records must remain private.
- Staff permissions must be enforced server-side.
- Private image uploads must use protected storage.
- Use audit logs for important admin actions.

Do not expose privileged database operations through public APIs.

---

# 10. PRODUCTION-GRADE CODE STANDARDS

Follow these rules throughout the project.

## TypeScript

- Strict TypeScript.
- No unnecessary any.
- Avoid unsafe type assertions.
- Define reusable interfaces/types.
- Validate external input at runtime.
- Use discriminated unions for state machines where appropriate.
- Type API responses and errors.
- Keep domain models separate from database-generated types.

## React and Next.js

- Prefer Server Components.
- Use Client Components only when necessary.
- Avoid unnecessary useEffect.
- Avoid unnecessary useMemo/useCallback.
- Avoid prop drilling when a proper feature boundary or context is appropriate.
- Avoid large client bundles.
- Use Next.js Image correctly.
- Use dynamic imports only where beneficial.
- Avoid hydration errors.
- Avoid direct DOM manipulation unless genuinely necessary.
- Handle loading, error and not-found states.

## Code quality

- Single responsibility principle.
- Separation of concerns.
- DRY without overengineering.
- Clear function and variable names.
- Small, reusable components.
- No giant page components.
- No duplicated validation logic.
- No hardcoded secrets.
- No magic numbers without named constants.
- No unnecessary dependencies.
- No dead code.
- No commented-out obsolete code.
- No console.log in production.
- No swallowed exceptions.
- No empty catch blocks.
- No fake placeholder implementations in production features.

## Error handling

- Use consistent error types.
- Validate inputs on the server.
- Return safe API errors.
- Log technical errors without exposing secrets or customer data.
- Handle network failures.
- Handle database failures.
- Handle gateway failures.
- Provide useful UI feedback.
- Implement proper error boundaries.

## Security

- Authentication and authorisation.
- Supabase RLS.
- Server-side permission checks.
- Rate limiting.
- Input validation.
- Output encoding.
- Secure cookies.
- CSRF protections where relevant.
- Upload validation.
- Webhook verification.
- Secrets management.
- Least-privilege access.
- Audit logging.
- Dependency security checks.

Never trust the browser for payment state, booking availability or admin permissions.

## Performance

- Core Web Vitals.
- Optimised images.
- Lazy loading.
- Font optimisation.
- Minimal JavaScript.
- Efficient database queries.
- Pagination for large tables.
- Avoid N+1 queries.
- Avoid unnecessary API requests.
- Cache public content appropriately.
- Avoid caching customer-specific data publicly.

Target good Core Web Vitals:

- LCP ≤ 2.5 seconds.
- INP ≤ 200 milliseconds.
- CLS ≤ 0.1.

---

# 11. RESPONSIVE DESIGN AND ACCESSIBILITY

Develop mobile-first.

Test at:

- 320px.
- 360px.
- 375px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1600px.

Requirements:

- No horizontal overflow.
- Accessible mobile navigation.
- Proper form labels.
- Visible focus states.
- Keyboard navigation.
- Screen-reader-friendly components.
- Accessible dialogs and accordions.
- Adequate touch targets.
- Responsive tables.
- Accessible before/after slider.
- Reduced-motion support.
- WCAG AA contrast where applicable.

Use semantic HTML.

---

# 12. SEO IMPLEMENTATION

Implement technical and on-page SEO.

- Unique title and description for every public page.
- Canonical URLs.
- Open Graph metadata.
- Social sharing metadata.
- Sitemap.xml.
- Robots.txt.
- Breadcrumbs.
- Semantic headings.
- Internal linking.
- Image alt text.
- Optimised image file names.
- Relevant structured data.
- LocalBusiness schema using verified details.
- Product/service structured data only where accurate.
- Search Console integration.
- Google Business Profile link.
- Mobile-first indexing readiness.

Create dedicated product pages and genuinely useful location pages.

Do not keyword-stuff.

Do not invent ratings, prices, availability, warranty or business addresses.

Do not index:

- Admin pages.
- Booking success pages containing private references.
- Internal API endpoints.
- Private customer records.

---

# 13. TESTING STRATEGY

Implement tests throughout development, not just before launch.

Unit tests:
- Validation schemas.
- Price calculations.
- Booking state transitions.
- Payment state transitions.
- Attribution parsing.
- Permission utilities.

Integration tests:
- Supabase repository operations.
- Booking creation.
- Slot capacity.
- Lead submission.
- Payment order creation.
- Webhook verification.
- Analytics event handling.

End-to-end tests:
- Homepage navigation.
- Product detail pages.
- Mobile menu.
- Contact form.
- Dealer enquiry form.
- Booking form.
- Online payment test mode.
- Cash booking.
- Admin login.
- Booking assignment.
- Staff visit report.
- Content publishing.
- Analytics consent.

Include tests for:

- Invalid data.
- Duplicate submissions.
- Network errors.
- Payment failures.
- Webhook retries.
- Concurrent booking requests.
- Unauthorised admin access.

Run lint, typecheck, tests and production build before merging.

---

# 14. GIT AND COMMIT MANAGEMENT — STRICT RULES

Git discipline is mandatory.

Do not build the entire project in one giant commit.

Use meaningful, small and reviewable commits.

## Branch strategy

main = production.

develop = integration, if the team needs it.

feature/<feature-name> = new features.

fix/<issue-name> = bug fixes.

hotfix/<issue-name> = urgent production fixes.

## Commit convention

Use Conventional Commits.

Examples:

chore: initialise Next.js project

feat: add responsive navigation

feat: implement product listing page

feat: add product detail pages

feat: integrate Supabase authentication

feat: implement booking form

feat: add Razorpay checkout

feat: implement analytics tracking

feat: add admin booking dashboard

fix: prevent duplicate booking slots

fix: verify Razorpay webhook signatures

perf: optimise homepage hero images

seo: add product metadata and sitemap

test: add booking workflow tests

docs: document deployment process

refactor: separate booking service from UI

## Mandatory commit workflow

For every meaningful feature:

1. Inspect existing code.
2. Understand related architecture.
3. Create or switch to the correct feature branch.
4. Implement one coherent feature.
5. Run formatting.
6. Run ESLint.
7. Run TypeScript checks.
8. Run relevant unit/integration tests.
9. Run production build when appropriate.
10. Review git diff.
11. Check for secrets and accidental files.
12. Commit with a meaningful message.
13. Push branch.
14. Open/review pull request.
15. Merge only after checks pass.

Never:

- Commit broken code.
- Commit secrets.
- Commit node_modules.
- Commit build outputs.
- Commit unnecessary lockfile changes.
- Use vague messages such as "update", "changes", "final", "fixes".
- Mix unrelated features into one commit.
- Force-push main.
- Skip migrations when database changes are required.

Maintain a CHANGELOG or release notes for production releases.

---

# 15. ENVIRONMENT AND CONFIGURATION

Create:

- .env.example.
- .gitignore.
- README.md.
- CONTRIBUTING.md.
- Deployment documentation.

Environment variables should include appropriate values for:

- Site URL.
- Supabase URL.
- Supabase public/anonymous key.
- Supabase server-only service key, where required.
- Razorpay public key ID.
- Razorpay server secret.
- Razorpay webhook secret.
- Resend API key.
- Notification email.
- GA4 measurement ID.
- Google Tag Manager ID, if used.
- GA4 reporting API credentials, if used.
- Analytics consent configuration.

Never commit actual values.

Use separate development, staging and production environments.

Use Razorpay test mode in development and staging.

---

# 16. DEPLOYMENT AND MAINTENANCE

Deploy through Vercel.

Use:

- Local environment.
- Preview deployments.
- Staging environment.
- Production environment.

Deployment requirements:

- Custom domain.
- HTTPS.
- DNS configuration.
- Production Supabase.
- Database migrations.
- Environment variables.
- Razorpay production setup and KYC.
- Webhook endpoint.
- Email domain verification.
- Analytics.
- Search Console.
- Backups.
- Monitoring.
- Error reporting.
- Redirects and canonical domain.

Do not deploy live payment functionality until test cases pass.

Create a production release checklist and rollback plan.

Document database backup and recovery procedures.

Provide the client with an admin usage guide.

---

# 17. DEVELOPMENT EXECUTION PHASES

Follow this sequence.

PHASE 0 — Discovery and planning

- Inspect supplied catalogue.
- Extract product data.
- Identify unknown business policies.
- Define page architecture.
- Define database entities.
- Define analytics events.
- Document open questions.
- Create project implementation plan.

PHASE 1 — Foundation

- Initialise Next.js.
- Configure TypeScript.
- Configure Tailwind.
- Configure ESLint and formatting.
- Configure Git.
- Configure Supabase.
- Create environment setup.
- Create shared design tokens.
- Create initial documentation.

PHASE 2 — Design system

- Header.
- Footer.
- Buttons.
- Typography.
- Cards.
- Forms.
- Modals.
- Navigation.
- Responsive layouts.
- Reusable sections.

PHASE 3 — Public website

- Homepage.
- Products directory.
- Product detail pages.
- About.
- Projects.
- Service areas.
- Contact.
- Dealer enquiry.
- Blog.
- FAQs.
- Policies.

PHASE 4 — Backend and lead management

- Database migrations.
- Supabase integration.
- Lead submission.
- Notifications.
- Uploads.
- Admin authentication.
- Lead dashboard.

PHASE 5 — Booking platform

- Slot configuration.
- Availability validation.
- Multi-step form.
- Booking creation.
- Customer uploads.
- Booking management.
- Staff assignment.
- Visit reports.

PHASE 6 — Payments

- Razorpay order creation.
- Checkout.
- Payment verification.
- Webhooks.
- Cash collection.
- Payment records.
- ₹500 adjustment tracking.

PHASE 7 — Analytics

- GA4.
- GTM if selected.
- Consent management.
- Event tracking.
- Campaign attribution.
- Internal business events.
- Admin analytics dashboard.
- Conversion reporting.

PHASE 8 — SEO and performance

- Metadata.
- Schema.
- Sitemap.
- Robots.
- Image optimisation.
- Core Web Vitals.
- Search Console.
- Accessibility.

PHASE 9 — QA and UAT

- Automated tests.
- Mobile testing.
- Cross-browser testing.
- Security testing.
- Payment testing.
- Booking concurrency testing.
- Analytics validation.
- Client acceptance.

PHASE 10 — Production launch

- Domain.
- DNS.
- Production database.
- Production secrets.
- Live payment configuration.
- Webhook validation.
- Analytics verification.
- Backups.
- Monitoring.
- Handover.

---

# 18. HOW YOU MUST WORK WITH ME

I am a developer with React and full-stack experience. I want to understand and maintain the code rather than blindly copy generated code.

Follow these collaboration rules:

1. Do not generate the entire application in one response.
2. Start by reviewing the complete requirements.
3. First propose the architecture, database schema, route map and development plan.
4. Explain important architectural decisions briefly.
5. Wait for my approval before starting implementation.
6. Implement one phase at a time.
7. Before coding, explain which files will be created or modified.
8. Show complete, production-ready code for the relevant files.
9. Explain important implementation decisions and trade-offs.
10. Never replace existing working code without inspecting it.
11. Never delete or rename files without explaining why.
12. Maintain consistency with the established architecture.
13. Do not introduce new libraries without explaining their purpose.
14. Run appropriate checks after each implementation phase.
15. Provide exact terminal commands.
16. Tell me when to create Git commits and provide the exact commit message.
17. Update documentation when architecture or functionality changes.
18. Keep a record of completed phases, pending work and known issues.
19. Do not claim a feature is complete until it has been tested.
20. Ask for clarification when business rules or supplied content are missing. Never invent answers.

At the end of every phase, provide:

- What was implemented.
- Files created.
- Files modified.
- Database changes.
- Environment changes.
- Commands executed.
- Tests executed and results.
- Manual verification steps.
- Known limitations.
- Git commit message.
- Next phase.

Maintain a PROJECT_STATUS.md file to track implementation progress.

Maintain an ARCHITECTURE.md file to document important decisions.

Maintain an ANALYTICS_EVENTS.md file documenting every analytics event, trigger, parameters and whether it is sent to GA4 or stored internally.

Maintain a DATABASE.md file documenting tables, relationships, indexes, RLS and migrations.

Maintain a DEPLOYMENT.md file documenting production setup and rollback.

---

# 19. FIRST RESPONSE REQUIRED FROM YOU

Do not start coding yet.

First, analyse this entire project specification and return:

1. Your understanding of the business.
2. Recommended final architecture.
3. Final folder structure.
4. Complete website route map.
5. Database ERD and table relationships.
6. Booking and payment sequence.
7. Analytics architecture and event tracking plan.
8. Admin dashboard modules.
9. Security and permission model.
10. Development phases and dependencies.
11. External accounts and API credentials required.
12. Questions that need client confirmation.
13. Initial Git setup and repository plan.

Identify any conflicts, missing requirements or technical risks.

Separate confirmed business requirements from your implementation recommendations.

Do not start Phase 1 until I approve the architecture.

The objective is to deliver a production-grade, maintainable, secure, responsive, SEO-friendly and analytics-enabled commercial website that the business can operate without depending on a developer for every content update.