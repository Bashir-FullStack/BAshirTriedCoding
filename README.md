# Dynamic Portfolio Website

A beautiful, fully-featured portfolio website with an admin dashboard. Built with Next.js, React, Tailwind CSS, and Supabase.

## Features

- 🎨 **Stunning Design** - Modern gradient UI inspired by codewithantonio.com
- 📊 **Admin Dashboard** - Manage projects without touching code
- 🗄️ **Database** - Supabase PostgreSQL integration
- 🔐 **Authentication** - Secure admin login
- 📱 **Responsive** - Works on all devices
- ⚡ **Fast** - Next.js for performance
- 🌐 **SEO Ready** - Optimized for search engines
- 💅 **Beautiful UI** - Tailwind CSS + Custom components

## Tech Stack

- **Frontend**: React 18 + Next.js 14
- **Styling**: Tailwind CSS + PostCSS
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel (recommended)
- **Language**: TypeScript

## Quick Start

### 1. Clone/Download
```bash
git clone <your-repo>
cd portfolio-project
npm install
```

### 2. Setup Supabase
See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions

### 3. Environment Variables
Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=password123
```

### 4. Run Locally
```bash
npm run dev
```

Visit `http://localhost:3000`

### 5. Admin Panel
Go to `http://localhost:3000/admin`
Login with credentials from `.env.local`

## File Structure

```
app/
├── page.tsx                 # Home page with hero & projects
├── layout.tsx              # Root layout
├── globals.css             # Tailwind + custom styles
├── admin/
│   ├── page.tsx           # Login page
│   ├── dashboard/         # Admin dashboard
│   └── projects/          # Project form
└── api/
    └── auth/              # Authentication API
lib/
└── supabase.ts           # Supabase client
```

## Database Schema

### Projects Table
```sql
- id (UUID primary key)
- title (text)
- description (text)
- image (text URL)
- technologies (text array)
- link (text URL)
- featured (boolean)
- created_at (timestamp)
- updated_at (timestamp)
```

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import on vercel.com
3. Add environment variables
4. Deploy!

### Railway / DigitalOcean
See SETUP_GUIDE.md for detailed steps

## Customization

### Change Colors
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      accent: '#your-color',
    }
  }
}
```

### Change Content
- **Home page**: Edit `app/page.tsx`
- **Admin panel**: Edit `app/admin/dashboard/page.tsx`
- **Styling**: Edit `app/globals.css`

## Monetization Ideas

1. **Freelance Services** - Add service offerings
2. **Affiliate Links** - Recommend tools/services
3. **Paid Services** - Website builds, consulting
4. **SaaS Product** - Build and sell tools
5. **Sponsorships** - Get paid for promoting products

## Security

Before going live:
- ✅ Change admin credentials
- ✅ Use strong passwords
- ✅ Never commit `.env.local`
- ✅ Keep API keys secret
- ✅ Enable HTTPS

## Support

For help:
- Read [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- Check [Next.js Docs](https://nextjs.org/docs)
- Visit [Supabase Docs](https://supabase.com/docs)

## License

Free to use for personal and commercial projects.

---

**Built with ❤️ for makers and developers**
