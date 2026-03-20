# ProTrade Admin Panel - Setup Instructions

## Admin Credentials
- **Email:** admin@protrade.com
- **Password:** admin@1234

---

## Step 1: Run Database Schema

1. Go to: https://supabase.com/dashboard/project/ugbrcafhthzmguqbfqop/sql/new

2. Copy and paste the contents of `supabase/admin-schema.sql`

3. Click **Run**

---

## Step 2: Create Admin User

**Option A - Through the App (Recommended):**

1. Go to your app: http://localhost:3000/login.html
2. Click **Create Account**
3. Fill in:
   - First Name: Admin
   - Last Name: User
   - Email: admin@protrade.com
   - Password: admin@1234
4. Agree to terms and create account
5. Check email for confirmation link (or use the account directly)

**Option B - Direct SQL (If user exists):**

If you already created the admin@protrade.com account, run this SQL:

```sql
UPDATE profiles 
SET is_admin = true, is_active = true 
WHERE email = 'admin@protrade.com';
```

---

## Step 3: Restart Server (if running)

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npx serve . -p 3000
```

---

## Step 4: Access Admin Panel

1. Go to: http://localhost:3000/admin.html
2. Sign in with:
   - Email: admin@protrade.com
   - Password: admin@1234

3. You should see the Admin Dashboard

---

## Admin Panel Pages

| Page | URL | Description |
|------|-----|-------------|
| Dashboard | /admin.html | Overview stats, charts, recent activity |
| Users | /admin-users.html | Manage all users |
| Trades | /admin-trades.html | View all trades |
| Analytics | /admin-analytics.html | Platform analytics & export |

---

## Features

### Dashboard
- Total users, active users, trades, volume stats
- Popular assets chart
- Recent trades list
- User registrations chart

### User Management
- View all users
- Search & filter
- Edit user details (name, buying power)
- Enable/disable users
- Grant/revoke admin privileges
- Delete users
- Export to CSV

### Trade History
- View all trades
- Filter by side, symbol, status
- Search by user email
- Export to CSV

### Analytics
- Trading volume charts
- User registration trends
- Most traded assets
- Most watched assets
- Active price alerts
- Export all data to CSV

---

## Troubleshooting

### "Access denied" on admin pages
1. Make sure you're logged in as admin@protrade.com
2. Check that `is_admin = true` is set in the profiles table

### Stats not showing
1. Run the admin-schema.sql again
2. Make sure RPC functions are created

### Can't create admin user
1. Go to Supabase Dashboard → Authentication → Users
2. Manually create the user
3. Then run: `UPDATE profiles SET is_admin = true WHERE email = 'admin@protrade.com';`

---

## Files Created

```
ProTrade/
├── admin.html              (Dashboard)
├── admin-users.html        (User management)
├── admin-trades.html       (Trade history)
├── admin-analytics.html    (Analytics)
├── styles/
│   └── admin.css          (Light theme styles)
├── js/
│   └── admin.js           (Admin functions)
└── supabase/
    └── admin-schema.sql   (Database setup)
```
