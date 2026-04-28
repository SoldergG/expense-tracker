# ExpenseTracker — Personal Finance Dashboard

A full-stack personal finance app built with **Next.js 15**, **Supabase**, **Recharts**, and **Tailwind CSS v4**. Track your expenses, visualise spending by category, spot trends over time, and stay on budget — all in a beautiful dark-mode dashboard.

## Features

- **Dashboard Overview** — monthly total, avg/day, transaction count, top category
- **Bar Chart** — 6-month spending trend with Recharts
- **Pie Chart** — breakdown by category with colour coding
- **Recent Expenses** — last 5 transactions at a glance
- **Expense List** — full table with search, filter by category, sort by date/amount
- **Add / Edit / Delete** — modal form with real-time state updates
- **Supabase Ready** — drop in your credentials to persist data in PostgreSQL
- **Demo Mode** — works out of the box with 20 mock expenses (no Supabase needed)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 15](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Charts | [Recharts](https://recharts.org) |
| Database | [Supabase](https://supabase.com) (PostgreSQL) |
| State | React Context + `useState` |
| Fonts | Geist Sans + Geist Mono |

## Project Structure

```
expense-tracker/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── layout.tsx          # Dashboard shell with sidebar
│   │   │   ├── page.tsx            # Overview dashboard with charts
│   │   │   └── expenses/
│   │   │       └── page.tsx        # Full expense list with CRUD
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Redirects to /dashboard
│   │   └── globals.css             # Design tokens + global styles
│   ├── components/
│   │   ├── Sidebar.tsx             # Navigation sidebar
│   │   ├── ExpenseStore.tsx        # React Context state management
│   │   ├── ExpenseModal.tsx        # Add/edit expense modal form
│   │   └── StatCard.tsx            # KPI stat card component
│   ├── lib/
│   │   ├── supabase.ts             # Supabase client + DB types
│   │   └── mock-data.ts            # 20 demo expenses for preview
│   └── types/
│       └── index.ts                # Shared TypeScript types & constants
└── .env.example                    # Environment variables template
```

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/SoldergG/expense-tracker.git
cd expense-tracker
npm install
```

### 2. Configure Environment (optional)

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> Without these, the app runs in **demo mode** using 20 pre-loaded mock expenses.

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to the dashboard.

## Supabase Setup

If you want persistent data, run this SQL in your Supabase project's SQL editor:

```sql
create table expenses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  amount numeric(10,2) not null,
  category text not null,
  date date not null,
  note text,
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table expenses enable row level security;

create policy "Users manage their own expenses"
  on expenses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

Then update `ExpenseStore.tsx` to call Supabase instead of local state.

## Categories

| Category | Icon |
|----------|------|
| Food & Drink | 🍔 |
| Transport | 🚗 |
| Housing | 🏠 |
| Entertainment | 🎮 |
| Health | 💊 |
| Shopping | 🛍️ |
| Education | 📚 |
| Other | 📦 |

## Deployment

### Vercel

```bash
# Push to GitHub, then import at vercel.com
# Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel env vars
```

## Roadmap

- [ ] Supabase Auth (email + magic link)
- [ ] Budget goals per category
- [ ] CSV export
- [ ] Recurring expenses
- [ ] Mobile-responsive sidebar (drawer)

## License

MIT

---

Built by [Lucas Salvador](https://github.com/SoldergG) · Portugal
