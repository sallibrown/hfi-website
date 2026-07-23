# Healthy Futures Initiative — Website

Full-stack MVP scaffold built from the HFI Website PRD.

- **Frontend**: Next.js 14 (App Router) + React + TypeScript + Tailwind CSS
- **Backend**: Spring Boot 3 (Java 17) + Spring Security (JWT) + Spring Data JPA
- **Database**: PostgreSQL (Flyway migrations, MVP + Phase 2/3 tables)
- **Payments**: Flutterwave (cards + mobile money) for donations
- **Deployment target**: Vercel (frontend) + Render (backend) + Neon or Supabase (Postgres)

## What's implemented (MVP / Phase 1)

| Module | Backend | Frontend |
|---|---|---|
| Auth (JWT, roles) | ✅ register/login/refresh | ✅ Youth Community login/register |
| Health Learning Hub | ✅ topics, articles, FAQs, myth-vs-fact | ✅ topic + article pages, myth-vs-fact game |
| Ask HFI | ✅ submit + published archive | ✅ form + (wire up archive page as needed) |
| Events | ✅ list/detail/register (+ waitlisting) | ✅ list/detail/register |
| Volunteer Portal | ✅ application intake | ✅ application form |
| Donations | ✅ Flutterwave initiate/verify/webhook | ✅ donate + thank-you pages |
| Sponsorships | ✅ inquiry intake | — (extend partnerships page or add a form) |
| Partnerships | ✅ current partners + inquiry | ✅ page with inquiry form |
| Success Stories | ✅ list/detail (published only) | ✅ list/detail pages |
| Resource Library | ✅ list + gated download tracking | ✅ list + gated download UI |
| Blog | ✅ list/detail + moderated comments | ✅ list/detail + comments |
| Contact | ✅ intake | ✅ form |
| Newsletter | ✅ subscribe | ✅ footer/homepage form |
| Interactive Tools | ✅ anonymous usage logging | ✅ BMI calculator, water calculator, myth-vs-fact |

### Database is ready for Phase 2/3 (tables created, endpoints not yet built)

Youth Community (learning paths, quizzes, certificates, forums), AI Health Assistant, Media Centre, Impact
Dashboard, multilingual content (`article_translations`, `supported_languages`). See
`backend/src/main/resources/db/migration/V2__phase2_phase3_schema.sql`.

## Project structure

```
hfi-website/
├── backend/    Spring Boot API (Maven)
└── frontend/   Next.js app
```

## Local development

### Backend

```bash
cd backend
# requires a local Postgres, or point DATABASE_URL at Neon/Supabase
cp .env.example .env   # then export the vars, or set them in your IDE run config
mvn spring-boot:run
```

The API starts on `http://localhost:8080`. Flyway runs migrations automatically on boot, and `DataSeeder` seeds
the initial Health Learning Hub topics and roles.

### Frontend

```bash
cd frontend
cp .env.local.example .env.local   # set NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
npm install
npm run dev
```

The site starts on `http://localhost:3000`.

## Deployment

### 1. Database — Neon or Supabase

1. Create a new Postgres project/database.
2. Copy the connection string. Convert it into JDBC form for Spring:
   `jdbc:postgresql://<host>:5432/<database>?sslmode=require`
3. Flyway will create all tables automatically on first backend boot — no manual schema setup needed.

### 2. Backend — Render

1. Push this repo to GitHub.
2. In Render: **New → Web Service**, connect the repo, set root directory to `backend`.
3. Render will detect the `Dockerfile` and build it (or use the "Native Environment" with a Java runtime + `mvn
   clean package` as the build command and `java -jar target/*.jar` as the start command — Dockerfile is simpler).
4. Set environment variables from `backend/.env.example` in the Render dashboard (`DATABASE_URL`, `JWT_SECRET`,
   `FLW_SECRET_KEY`, `CORS_ALLOWED_ORIGINS`, etc). Set `CORS_ALLOWED_ORIGINS` and `FRONTEND_BASE_URL` to your
   Vercel domain once you have it.
5. Deploy. Note the resulting URL, e.g. `https://hfi-backend.onrender.com`.

### 3. Frontend — Vercel

1. In Vercel: **New Project**, import the repo, set root directory to `frontend`.
2. Framework preset: Next.js (auto-detected).
3. Set environment variable `NEXT_PUBLIC_API_BASE_URL` to your Render backend URL.
4. Deploy. Note the resulting URL, e.g. `https://hfi-website.vercel.app`.
5. Go back to Render and update `CORS_ALLOWED_ORIGINS` / `FRONTEND_BASE_URL` to this Vercel URL, then redeploy
   the backend so CORS and donation redirect links work correctly.

### 4. Flutterwave

1. Create a Flutterwave account and get your **Test** API keys first (`FLW_PUBLIC_KEY`, `FLW_SECRET_KEY`).
2. In the Flutterwave dashboard, set your webhook URL to `https://<your-backend>/api/donations/webhook` and set a
   secret hash — put that same value in `FLW_WEBHOOK_HASH`.
3. Test the full donate flow using Flutterwave's test cards / test mobile money numbers before switching to Live
   keys.

## Security notes

- Passwords are hashed with BCrypt; JWT access tokens are short-lived (1h default) with longer-lived refresh
  tokens (30d default) — rotate `JWT_SECRET` and store it as a real secret, not in source control.
- The Flutterwave webhook always re-verifies the transaction server-side (`/transactions/verify_by_reference`)
  rather than trusting the webhook payload or client redirect alone.
- Minors (`isMinor=true`) require `parentalConsentGiven=true` to register — enforce this on the frontend as well
  as the backend if you extend registration flows.
- Blog comments and Ask HFI answers are held for moderation (`approved=false` / staff-only endpoints) — build out
  the admin moderation UI before opening these to the public at scale.

## Next steps / suggested build order

1. **Admin/CMS UI** — none of the staff-facing screens (article editor, event manager, donation dashboard,
   moderation queues) are built yet; all the backend endpoints they'd need mostly exist as repositories — add
   `/api/admin/**` controllers guarded by the existing role checks in `SecurityConfig`.
2. **File uploads** — CVs, article images, resource PDFs currently expect a `fileUrl`/`cvFileUrl` string; wire up
   an S3-compatible upload service (e.g. Cloudflare R2, Supabase Storage) and an upload endpoint.
3. **Transactional email** — confirmation emails, donation receipts, and status-change notifications are marked
   with `// TODO` in the relevant controllers/services; `spring-boot-starter-mail` is already a dependency.
4. **Phase 2 modules** — Youth Community (quizzes/certificates/forums), AI Health Assistant, Media Centre, and
   Impact Dashboard have database tables ready (`V2__phase2_phase3_schema.sql`) but no entities/endpoints yet.
# hfi-website
