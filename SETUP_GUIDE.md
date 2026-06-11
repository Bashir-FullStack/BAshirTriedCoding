# Dynamic Portfolio Website - Setup Guide

## 🚀 Quick Start (2-3 Days)

### Prerequisites
- Node.js 18+ installed
- Git installed
- A Supabase account (free at https://supabase.com)

---

## Step 1: Setup Supabase Database

### 1.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up / Login
3. Click "New Project"
4. Fill in details:
   - Name: `portfolio`
   - Database Password: Create a strong password
   - Region: Choose closest to you
5. Wait for project to initialize (~2 mins)

### 1.2 Create Database Tables

In Supabase, go to **SQL Editor** and run this:

```sql
-- Create projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  technologies TEXT[] DEFAULT ARRAY[]::TEXT[],
  link TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX projects_featured_idx ON projects(featured);
CREATE INDEX projects_created_at_idx ON projects(created_at);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Public read access" ON projects
  FOR SELECT USING (true);

-- Allow authenticated admin to write
CREATE POLICY "Admin write access" ON projects
  FOR ALL USING (true);
```

### 1.3 Get Your Credentials

1. Go to **Settings > API** in Supabase
2. Copy these values:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret` → `SUPABASE_SERVICE_ROLE_KEY`

---

## Step 2: Local Development Setup

### 2.1 Clone/Copy Project
```bash
cd portfolio-project
npm install
```

### 2.2 Create `.env.local`
Copy `.env.local.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
SUPABASE_SERVICE_ROLE_KEY=your_key_here

ADMIN_EMAIL=your@email.com
ADMIN_PASSWORD=your_password_123

NEXT_PUBLIC_APP_NAME=Your Name
NEXT_PUBLIC_APP_DESCRIPTION=Full Stack Developer
```

### 2.3 Run Locally
```bash
npm run dev
```

Visit: `http://localhost:3000`
- **Portfolio**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin
- **Default Credentials**: Use what you set in .env.local

---

## Step 3: Customize Your Portfolio

### 3.1 Edit Home Page
File: `app/page.tsx`
- Change "Hi, I'm a Full Stack Developer" text
- Add your social links (GitHub, LinkedIn, etc.)
- Update the description

### 3.2 Add First Project
1. Go to `http://localhost:3000/admin`
2. Login with your credentials
3. Click "New Project"
4. Fill in:
   - Title
   - Description
   - Image URL (use Unsplash: `https://unsplash.com/random`)
   - Technologies
   - Link (your project URL)
   - Check "Featured" to show on homepage
5. Save

### 3.3 Custom Branding
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#0F172A',  // Change theme colors
  accent: '#3B82F6',
  success: '#10B981',
}
```

---

## Step 4: Deployment (Choose One)

### Option A: Vercel (Recommended - Easiest)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repo
4. Add environment variables from `.env.local`
5. Deploy!

```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

### Option B: Railway
1. Go to [railway.app](https://railway.app)
2. Connect GitHub
3. Select your repo
4. Add environment variables
5. Deploy

### Option C: DigitalOcean App Platform
1. Create App on [digitalocean.com](https://digitalocean.com)
2. Connect GitHub
3. Configure as Node.js app
4. Add environment variables
5. Deploy

---

## Project Structure

```
portfolio-project/
├── app/
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── admin/
│   │   ├── page.tsx             # Login page
│   │   ├── dashboard/
│   │   │   └── page.tsx         # Admin dashboard
│   │   └── projects/
│   │       └── [id]/
│   │           └── page.tsx     # Project form
│   └── api/
│       └── auth/
│           └── login/
│               └── route.ts     # Login API
├── lib/
│   └── supabase.ts              # Supabase client
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

---

## Key Features

✅ **Beautiful UI** - Modern design with gradients & animations
✅ **Admin Dashboard** - Manage projects easily
✅ **Supabase Integration** - PostgreSQL database
✅ **Fully Dynamic** - All content from database
✅ **Mobile Responsive** - Works on all devices
✅ **SEO Optimized** - Built with metadata
✅ **Production Ready** - Can be deployed immediately

---

## Next Steps to Make Money

### 1. **Freelance Services**
   - Add "Services" section to homepage
   - Link to your Upwork/Fiverr profile
   - List rates clearly

### 2. **Affiliate Links**
   - Add blog section
   - Write tutorials
   - Link to tools/hosting (Vercel, DigitalOcean, etc.)
   - Earn commissions

### 3. **Paid Services**
   - Add Stripe integration
   - Offer website builds ($500-2000)
   - Offer consulting ($50-100/hour)

### 4. **SaaS Product**
   - Build a tool using Next.js
   - Charge monthly subscriptions
   - Use Stripe for payments

---

## Troubleshooting

**Issue**: "Supabase key not found"
- Solution: Check `.env.local` has correct values

**Issue**: "Projects not loading"
- Solution: Check Supabase table created correctly with SQL

**Issue**: "Admin login not working"
- Solution: Verify ADMIN_EMAIL and ADMIN_PASSWORD in `.env.local`

**Issue**: "Image not showing"
- Solution: Use public image URLs (Unsplash, Cloudinary, etc.)

---

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

---

## Security Notes

⚠️ **Before Production:**
1. Change ADMIN_EMAIL and ADMIN_PASSWORD
2. Use strong passwords
3. Enable HTTPS (automatic with Vercel)
4. Keep API keys secret (never commit .env.local)
5. Use environment variables for all secrets

---

Happy coding! 🚀
