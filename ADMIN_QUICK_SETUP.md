# ProTrade Admin Setup - Quick Guide

## Important: Disable Email Confirmation First

**Before creating the admin account, you must disable email confirmation:**

1. Go to: https://supabase.com/dashboard/project/ugbrcafhthzmguqbfqop/auth/providers

2. Find **Email** → Click **Configure** or **Settings**

3. Find **"Confirm email"** setting

4. **Turn it OFF**

5. Click **Save**

---

## Create Admin Account

### Option 1: Use Admin Setup Page (Recommended)

1. Go to: http://localhost:3000/admin-setup.html

2. The form is pre-filled with:
   - Email: `admin@protrade.com`
   - Password: `admin@1234`
   - Name: `Admin`

3. Click **"Create Admin Account"**

4. If successful, click **"Go to Admin Panel"**

---

### Option 2: Manual Creation

If the setup page doesn't work:

1. Go to: https://supabase.com/dashboard/project/ugbrcafhthzmguqbfqop/auth/users

2. Click **Add user**

3. Fill in:
   - Email: `admin@protrade.com`
   - Password: `admin@1234`
   - ✓ Email confirmed: **CHECK THIS**

4. Click **Create user**

5. Then go to SQL Editor and run:
```sql
UPDATE profiles 
SET is_admin = true, is_active = true 
WHERE email = 'admin@protrade.com';
```

---

## Run Admin Schema (Enable All Features)

1. Go to: https://supabase.com/dashboard/project/ugbrcafhthzmguqbfqop/sql/new

2. Copy and paste the contents of `supabase/admin-schema.sql`

3. Click **Run**

---

## Access Admin Panel

1. Go to: http://localhost:3000/admin.html

2. Login with:
   - Email: `admin@protrade.com`
   - Password: `admin@1234`

3. You should see the Admin Dashboard!

---

## Troubleshooting

### "Email confirmation required" error
→ You need to disable email confirmation (Step 1 above)

### "User already exists" error
→ The admin account was already created. Try logging in directly.

### Admin page redirects to login
→ The account exists but `is_admin` flag is not set. Run the SQL update.

### Stats not showing
→ Run the admin-schema.sql to create the database functions.

---

## Files Created

```
ProTrade/
├── admin-setup.html      ← Use this to create admin account
├── admin.html            ← Main admin dashboard
├── admin-users.html      ← User management
├── admin-trades.html     ← Trade history
├── admin-analytics.html  ← Platform analytics
├── styles/admin.css      ← Admin panel styles
├── js/admin.js          ← Admin functions
└── supabase/
    └── admin-schema.sql ← Database setup
```

---

## Admin Features

| Feature | Description |
|---------|-------------|
| Dashboard | Platform overview with stats |
| Users | View, edit, enable/disable, delete users |
| Trades | View all trading activity |
| Analytics | Charts, stats, CSV export |

---

Need help? Check the detailed guide or contact support.
