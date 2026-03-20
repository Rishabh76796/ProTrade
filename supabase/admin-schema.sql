-- Admin Panel Database Schema for ProTrade
-- Run this SQL in your Supabase SQL Editor

-- ============================================
-- ADD COLUMNS TO PROFILES TABLE
-- ============================================
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT false;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS last_login TIMESTAMPTZ;

-- ============================================
-- UPDATE RLS POLICIES FOR ADMIN
-- ============================================

-- Drop existing policies and recreate with admin access
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

-- Admin can view all profiles
CREATE POLICY "Admins can view all profiles" ON profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND is_admin = true
        )
        OR auth.uid() = id
    );

-- Admin can update all profiles
CREATE POLICY "Admins can update all profiles" ON profiles
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND is_admin = true
        )
        OR auth.uid() = id
    );

-- Users can insert own profile
CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Admin can delete profiles
DROP POLICY IF EXISTS "Admins can delete profiles" ON profiles;
CREATE POLICY "Admins can delete profiles" ON profiles
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- ============================================
-- STATISTICS FUNCTIONS
-- ============================================

-- Function to get platform statistics
CREATE OR REPLACE FUNCTION get_platform_stats()
RETURNS TABLE (
    total_users BIGINT,
    active_users BIGINT,
    total_trades BIGINT,
    total_volume DECIMAL,
    total_watchlist_items BIGINT,
    total_alerts BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        (SELECT COUNT(*) FROM profiles)::BIGINT,
        (SELECT COUNT(*) FROM profiles WHERE is_active = true)::BIGINT,
        (SELECT COUNT(*) FROM orders)::BIGINT,
        COALESCE((SELECT SUM(amount_usd) FROM orders), 0)::DECIMAL,
        (SELECT COUNT(*) FROM watchlist)::BIGINT,
        (SELECT COUNT(*) FROM price_alerts)::BIGINT;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get daily registrations
CREATE OR REPLACE FUNCTION get_daily_registrations(days INTEGER DEFAULT 30)
RETURNS TABLE (
    date DATE,
    count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        DATE(created_at)::DATE,
        COUNT(*)::BIGINT
    FROM profiles
    WHERE created_at >= NOW() - (days || ' days')::INTERVAL
    GROUP BY DATE(created_at)
    ORDER BY date;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get daily trades
CREATE OR REPLACE FUNCTION get_daily_trades(days INTEGER DEFAULT 30)
RETURNS TABLE (
    date DATE,
    count BIGINT,
    volume DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        DATE(created_at)::DATE,
        COUNT(*)::BIGINT,
        COALESCE(SUM(amount_usd), 0)::DECIMAL
    FROM orders
    WHERE created_at >= NOW() - (days || ' days')::INTERVAL
    GROUP BY DATE(created_at)
    ORDER BY date;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get popular assets
CREATE OR REPLACE FUNCTION get_popular_assets(limit_count INTEGER DEFAULT 10)
RETURNS TABLE (
    symbol TEXT,
    trade_count BIGINT,
    total_volume DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        symbol,
        COUNT(*)::BIGINT,
        COALESCE(SUM(amount_usd), 0)::DECIMAL
    FROM orders
    GROUP BY symbol
    ORDER BY COUNT(*) DESC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- GRANTS
-- ============================================
GRANT EXECUTE ON FUNCTION get_platform_stats() TO anon;
GRANT EXECUTE ON FUNCTION get_daily_registrations TO anon;
GRANT EXECUTE ON FUNCTION get_daily_trades TO anon;
GRANT EXECUTE ON FUNCTION get_popular_assets TO anon;

-- ============================================
-- CREATE ADMIN USER
-- First, signup via the app with admin@protrade.com / admin@1234
-- Then run this UPDATE to make them admin:
-- ============================================

-- Run this AFTER the admin user has signed up through the app:
-- UPDATE profiles SET is_admin = true, is_active = true WHERE email = 'admin@protrade.com';
