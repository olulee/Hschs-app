# AlumniConnect — Full Stack Alumni Web App

A production-ready alumni management platform built with Next.js, Express, Prisma, PostgreSQL, and Paystack.

---

## Tech Stack

| Layer      | Technology                                      |
|------------|------------------------------------------------|
| Frontend   | Next.js 14, TypeScript, Tailwind CSS           |
| Forms      | React Hook Form + Zod validation               |
| Backend    | Express + TypeScript                           |
| ORM        | Prisma                                         |
| Database   | PostgreSQL                                     |
| Auth       | JWT (custom) via bcryptjs                      |
| Payments   | Paystack (inline + webhook)                    |
| Hosting    | Vercel (frontend) + Railway/Render (backend)   |

---

## Project Structure

```
alumni-app/
├── frontend/                  # Next.js app
│   ├── app/                   # App Router pages
│   │   ├── page.tsx           # Home page
│   │   ├── about/             # About page
│   │   ├── membership/        # Public membership page
│   │   ├── login/             # Login page
│   │   ├── register/          # Register page
│   │   ├── forgot-password/   # Forgot password
│   │   ├── dashboard/         # Member dashboard
│   │   ├── profile/           # Profile edit
│   │   ├── directory/         # Alumni directory + [id] detail
│   │   ├── membership/
│   │   │   ├── pay/           # Pay membership dues
│   │   │   └── history/       # Payment history
│   │   └── admin/             # Admin panel
│   │       ├── page.tsx       # Admin dashboard
│   │       ├── members/       # Manage members
│   │       ├── payments/      # View + approve payments
│   │       └── plans/         # Manage membership plans
│   ├── components/
│   │   ├── ui/                # Button, Input, Badge, Card, Modal
│   │   ├── layout/            # Navbar, Footer, Layouts
│   │   ├── profile/           # ProfileCard
│   │   ├── membership/        # MembershipStatusCard, PaymentCard
│   │   ├── directory/         # DirectoryFilters
│   │   └── admin/             # AdminStatsCard
│   ├── lib/
│   │   ├── api.ts             # Axios client + all API calls
│   │   ├── auth-context.tsx   # Auth state, login/logout
│   │   └── utils.ts           # Formatting helpers
│   └── types/index.ts         # Shared TypeScript types
│
├── backend/                   # Express API
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Seed data
│   └── src/
│       ├── index.ts           # Server entry point
│       ├── controllers/       # auth, profile, membership, payment, admin
│       ├── routes/            # Route definitions
│       ├── middleware/        # auth.middleware, error.middleware
│       └── utils/             # prisma.ts, jwt.ts
│
└── package.json               # Root monorepo scripts
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL (local or hosted — see Supabase/Railway below)
- A [Paystack](https://paystack.com) account (free test keys)

---

### 1. Clone & Install

```bash
git clone <your-repo-url> alumni-app
cd alumni-app
npm run install:all
```

---

### 2. Configure Environment Variables

#### Backend — `backend/.env`

```env
DATABASE_URL="postgresql://user:password@localhost:5432/alumni_db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=5000
CLIENT_URL="http://localhost:3000"

# Email (optional for MVP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
FROM_EMAIL="noreply@alumniapp.com"

# Paystack (get from https://dashboard.paystack.com/#/settings/developers)
PAYSTACK_SECRET_KEY="sk_test_xxxxxxxxxxxx"
PAYSTACK_PUBLIC_KEY="pk_test_xxxxxxxxxxxx"
```

#### Frontend — `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxx
```

---

### 3. Set Up the Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (dev)
cd backend && npx prisma db push

# OR run migrations (production)
npm run db:migrate

# Seed with sample data
npm run db:seed
```

After seeding, you'll have:

| Role  | Email                    | Password       |
|-------|--------------------------|----------------|
| Admin | admin@alumniapp.com      | Admin@1234     |
| Member | adaeze@example.com      | Password@1234  |
| Member | emeka@example.com       | Password@1234  |

---

### 4. Run the App

```bash
# Run both frontend and backend simultaneously
npm run dev
```

Or separately:

```bash
# Backend only (port 5000)
npm run dev:backend

# Frontend only (port 3000)
npm run dev:frontend
```

Visit:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Prisma Studio**: `npm run db:studio`

---

## API Reference

### Auth
| Method | Endpoint                    | Auth | Description         |
|--------|-----------------------------|------|---------------------|
| POST   | /api/auth/register          | ✗    | Create account      |
| POST   | /api/auth/login             | ✗    | Login               |
| POST   | /api/auth/forgot-password   | ✗    | Request reset link  |
| GET    | /api/auth/me                | ✓    | Get current user    |

### Profile
| Method | Endpoint                    | Auth | Description              |
|--------|-----------------------------|------|--------------------------|
| GET    | /api/profile/me             | ✓    | Get own profile          |
| PUT    | /api/profile/me             | ✓    | Update own profile       |
| GET    | /api/profile/members        | ✓    | List members (paginated) |
| GET    | /api/profile/members/:id    | ✓    | Get member by user ID    |

**Query params for GET /members:** `search`, `graduation_year`, `department`, `country`, `page`, `limit`

### Membership
| Method | Endpoint                    | Auth | Description          |
|--------|-----------------------------|------|----------------------|
| GET    | /api/membership/me          | ✓    | Get own membership   |
| GET    | /api/membership/history     | ✓    | Get membership history|
| POST   | /api/membership/pay         | ✓    | Initiate payment     |
| GET    | /api/membership/plans       | ✓    | List active plans    |

### Payments
| Method | Endpoint                        | Auth | Description              |
|--------|---------------------------------|------|--------------------------|
| POST   | /api/payments/webhook           | ✗    | Paystack webhook handler |
| GET    | /api/payments/verify/:reference | ✓    | Verify payment           |
| GET    | /api/payments/my                | ✓    | Get own payments         |

### Admin (requires ADMIN role)
| Method | Endpoint                            | Auth  | Description               |
|--------|-------------------------------------|-------|---------------------------|
| GET    | /api/admin/stats                    | Admin | Dashboard stats           |
| GET    | /api/admin/members                  | Admin | All members (paginated)   |
| PATCH  | /api/admin/members/:id/status       | Admin | Update membership status  |
| POST   | /api/admin/manual-payment           | Admin | Approve offline payment   |
| GET    | /api/admin/payments                 | Admin | All payments              |
| GET    | /api/admin/plans                    | Admin | All membership plans      |
| POST   | /api/admin/plans                    | Admin | Create membership plan    |

---

## Payment Flow (Paystack)

```
Member clicks "Pay Dues"
    → POST /api/membership/pay  (creates pending Membership record)
    → Backend returns: { membership, plan, paystack_public_key }
    → Frontend opens Paystack Inline popup
    → Member completes payment on Paystack
    → Paystack sends webhook → POST /api/payments/webhook
    → Backend verifies HMAC signature
    → Backend creates Payment record (status: SUCCESSFUL)
    → Backend activates Membership (status: ACTIVE, sets start/expiry dates)
    → Member's badge updates to "Active Member"
```

---

## Membership Badge Logic

```
payment_status = 'SUCCESSFUL'
AND current_date >= membership.start_date
AND current_date <= membership.expiry_date
→ Badge: ACTIVE (green)

current_date > membership.expiry_date
→ Badge: EXPIRED (red)

No membership record
→ No badge shown
```

---

## Renewal Reminders

The backend is set up to support renewal reminders at:
- 30 days before expiry
- 7 days before expiry
- 1 day before expiry
- On expiry date

To activate, add a cron job (e.g. using `node-cron`) to `src/index.ts`:

```typescript
import cron from 'node-cron';

// Run daily at 8am
cron.schedule('0 8 * * *', async () => {
  // Query memberships expiring in 30, 7, 1 days
  // Send email reminders via Nodemailer
});
```

---

## Deployment

### Frontend → Vercel

```bash
cd frontend
npx vercel --prod
```

Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_API_URL` → your backend URL
- `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`

### Backend → Railway

1. Create new project on [Railway](https://railway.app)
2. Add a PostgreSQL service
3. Deploy backend from GitHub
4. Set all `.env` variables in Railway dashboard
5. Run `npx prisma migrate deploy` in Railway terminal

### Backend → Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect GitHub repo, set root directory to `backend/`
3. Build command: `npm run build`
4. Start command: `node dist/index.js`
5. Add PostgreSQL via Render's managed DB service

---

## Recommended Next Steps (Post-MVP)

- [ ] Email verification on registration
- [ ] Password reset via email token
- [ ] Profile image upload (Cloudinary integration)
- [ ] Renewal reminder emails (node-cron + Nodemailer)
- [ ] Alumni events module
- [ ] Export member list as CSV (admin)
- [ ] Alumni spotlight / news section
- [ ] Push notifications for renewal reminders
- [ ] OAuth login (Google)
- [ ] Rate limiting (express-rate-limit)
- [ ] Helmet.js for security headers

---

## Scripts Reference

```bash
npm run dev              # Run frontend + backend concurrently
npm run dev:frontend     # Frontend only
npm run dev:backend      # Backend only
npm run build:frontend   # Build frontend for production
npm run build:backend    # Compile backend TypeScript
npm run db:migrate       # Run Prisma migrations
npm run db:generate      # Generate Prisma client
npm run db:studio        # Open Prisma Studio (DB GUI)
npm run db:seed          # Seed database with sample data
```

---

## License

MIT — free to use for your alumni association.

