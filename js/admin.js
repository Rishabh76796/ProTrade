/* ============================================
   ProTrade Admin Panel - JavaScript Functions
   ============================================ */

const AdminPanel = {
    isAdmin: false,
    currentUser: null,
    
    // Initialize admin panel
    async init() {
        await this.checkAuth();
        if (!this.isAdmin) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },
    
    // Check if user is admin
    async checkAuth() {
        try {
            const session = await SupaAuth.getSession();
            if (!session?.user) {
                this.isAdmin = false;
                return false;
            }
            
            const profile = await SupaProfiles.fetch(session.user.id);
            if (profile?.is_admin) {
                this.isAdmin = true;
                this.currentUser = profile;
                return true;
            }
            
            this.isAdmin = false;
            return false;
        } catch (err) {
            console.error('Auth check failed:', err);
            this.isAdmin = false;
            return false;
        }
    },
    
    // Sign out
    async signOut() {
        await SupaAuth.signOut();
        sessionStorage.clear();
        window.location.href = 'login.html';
    }
};

// Create admin user function
const CreateAdminUser = {
    async create(email, password, displayName) {
        try {
            // Step 1: Sign up
            const { data: signUpData, error: signUpError } = await sb.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        display_name: displayName,
                        is_admin: true
                    }
                }
            });
            
            if (signUpError) {
                throw signUpError;
            }
            
            // Step 2: Update profile with admin privileges
            if (signUpData?.user) {
                await this.updateProfile(signUpData.user.id, email, displayName);
            }
            
            return { success: true, user: signUpData?.user };
        } catch (error) {
            console.error('Create admin error:', error);
            return { success: false, error: error.message };
        }
    },
    
    async updateProfile(userId, email, displayName) {
        try {
            const { data, error } = await sb
                .from('profiles')
                .upsert({
                    id: userId,
                    email: email,
                    display_name: displayName,
                    full_name: displayName,
                    is_admin: true,
                    is_active: true,
                    buying_power: 100000,
                    updated_at: new Date().toISOString()
                })
                .select()
                .single();
            
            return { success: !error, data };
        } catch (err) {
            console.error('Profile update error:', err);
            return { success: false, error: err.message };
        }
    }
};

// ============================================
// STATS FUNCTIONS
// ============================================

const AdminStats = {
    async getPlatformStats() {
        try {
            const { data, error } = await sb.rpc('get_platform_stats');
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to get stats:', err);
            return null;
        }
    },
    
    async getDailyRegistrations(days = 30) {
        try {
            const { data, error } = await sb.rpc('get_daily_registrations', { days });
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to get registrations:', err);
            return [];
        }
    },
    
    async getDailyTrades(days = 30) {
        try {
            const { data, error } = await sb.rpc('get_daily_trades', { days });
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to get trades:', err);
            return [];
        }
    },
    
    async getPopularAssets(limit = 10) {
        try {
            const { data, error } = await sb.rpc('get_popular_assets', { limit_count: limit });
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to get popular assets:', err);
            return [];
        }
    }
};

// ============================================
// USER MANAGEMENT
// ============================================

const AdminUsers = {
    async getAllUsers() {
        try {
            const { data, error } = await sb
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false });
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to fetch users:', err);
            return [];
        }
    },
    
    async getUserById(id) {
        try {
            const { data, error } = await sb
                .from('profiles')
                .select('*')
                .eq('id', id)
                .single();
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to fetch user:', err);
            return null;
        }
    },
    
    async updateUser(id, updates) {
        try {
            const { data, error } = await sb
                .from('profiles')
                .update({ ...updates, updated_at: new Date().toISOString() })
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            return { success: true, data };
        } catch (err) {
            console.error('Failed to update user:', err);
            return { success: false, error: err.message };
        }
    },
    
    async toggleUserStatus(id, isActive) {
        return this.updateUser(id, { is_active: isActive });
    },
    
    async setAdmin(id, isAdmin) {
        return this.updateUser(id, { is_admin: isAdmin });
    },
    
    async deleteUser(id) {
        try {
            const { error } = await sb
                .from('profiles')
                .delete()
                .eq('id', id);
            if (error) throw error;
            return { success: true };
        } catch (err) {
            console.error('Failed to delete user:', err);
            return { success: false, error: err.message };
        }
    }
};

// ============================================
// TRADE MANAGEMENT
// ============================================

const AdminTrades = {
    async getAllTrades(limit = 100) {
        try {
            const { data, error } = await sb
                .from('orders')
                .select(`
                    *,
                    profiles:user_id (
                        email,
                        display_name
                    )
                `)
                .order('created_at', { ascending: false })
                .limit(limit);
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to fetch trades:', err);
            return [];
        }
    },
    
    async getTradesByUser(userId, limit = 50) {
        try {
            const { data, error } = await sb
                .from('orders')
                .select('*')
                .eq('user_id', userId)
                .order('created_at', { ascending: false })
                .limit(limit);
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to fetch user trades:', err);
            return [];
        }
    },
    
    async getTradeStats() {
        try {
            const trades = await this.getAllTrades(1000);
            
            const stats = {
                totalTrades: trades.length,
                totalVolume: trades.reduce((sum, t) => sum + (t.amount_usd || 0), 0),
                buyTrades: trades.filter(t => t.side === 'buy').length,
                sellTrades: trades.filter(t => t.side === 'sell').length,
                avgTradeSize: trades.length > 0 ? trades.reduce((sum, t) => sum + (t.amount_usd || 0), 0) / trades.length : 0
            };
            
            return stats;
        } catch (err) {
            console.error('Failed to get trade stats:', err);
            return null;
        }
    }
};

// ============================================
// WATCHLIST MANAGEMENT
// ============================================

const AdminWatchlist = {
    async getAllWatchlistItems() {
        try {
            const { data, error } = await sb
                .from('watchlist')
                .select(`
                    *,
                    profiles:user_id (
                        email,
                        display_name
                    )
                `)
                .order('added_at', { ascending: false });
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to fetch watchlist:', err);
            return [];
        }
    },
    
    async getPopularWatchedAssets() {
        try {
            const { data, error } = await sb
                .from('watchlist')
                .select('symbol');
            if (error) throw error;
            
            const counts = {};
            data.forEach(item => {
                counts[item.symbol] = (counts[item.symbol] || 0) + 1;
            });
            
            return Object.entries(counts)
                .map(([symbol, count]) => ({ symbol, count }))
                .sort((a, b) => b.count - a.count);
        } catch (err) {
            console.error('Failed to get popular assets:', err);
            return [];
        }
    }
};

// ============================================
// ALERTS MANAGEMENT
// ============================================

const AdminAlerts = {
    async getAllAlerts() {
        try {
            const { data, error } = await sb
                .from('price_alerts')
                .select(`
                    *,
                    profiles:user_id (
                        email,
                        display_name
                    )
                `)
                .order('created_at', { ascending: false });
            if (error) throw error;
            return data;
        } catch (err) {
            console.error('Failed to fetch alerts:', err);
            return [];
        }
    }
};

// ============================================
// EXPORT FUNCTIONS
// ============================================

const AdminExport = {
    toCSV(data, filename) {
        if (!data || data.length === 0) {
            AdminUI.showToast('No data to export', 'error');
            return;
        }
        
        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => 
                headers.map(header => {
                    let cell = row[header];
                    if (cell === null || cell === undefined) cell = '';
                    if (typeof cell === 'string' && cell.includes(',')) {
                        cell = `"${cell.replace(/"/g, '""')}"`;
                    }
                    return cell;
                }).join(',')
            )
        ].join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        
        AdminUI.showToast('Export successful!', 'success');
    },
    
    exportUsers() {
        AdminUsers.getAllUsers().then(users => {
            const exportData = users.map(u => ({
                id: u.id,
                email: u.email,
                display_name: u.display_name,
                full_name: u.full_name,
                buying_power: u.buying_power,
                is_admin: u.is_admin,
                is_active: u.is_active,
                created_at: u.created_at
            }));
            this.toCSV(exportData, 'users');
        });
    },
    
    exportTrades() {
        AdminTrades.getAllTrades(1000).then(trades => {
            const exportData = trades.map(t => ({
                id: t.id,
                user_email: t.profiles?.email || 'N/A',
                symbol: t.symbol,
                side: t.side,
                order_type: t.order_type,
                quantity: t.quantity,
                price_at_order: t.price_at_order,
                amount_usd: t.amount_usd,
                status: t.status,
                created_at: t.created_at
            }));
            this.toCSV(exportData, 'trades');
        });
    }
};

// ============================================
// UI HELPERS
// ============================================

const AdminUI = {
    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer') || this.createToastContainer();
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                ${type === 'success' 
                    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>'
                    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>'}
            </svg>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },
    
    createToastContainer() {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    },
    
    showLoading(element) {
        element.innerHTML = '<div class="loading"><div class="spinner"></div><span style="margin-left: 12px;">Loading...</span></div>';
    },
    
    showEmpty(element, message = 'No data available') {
        element.innerHTML = `
            <div class="empty-state">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                <h3>No Data</h3>
                <p>${message}</p>
            </div>
        `;
    },
    
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount || 0);
    },
    
    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    confirmDelete(message) {
        return confirm(message || 'Are you sure you want to delete this item?');
    }
};

// ============================================
// MODAL HELPERS
// ============================================

const AdminModal = {
    show(id) {
        document.getElementById(id)?.classList.add('active');
    },
    
    hide(id) {
        document.getElementById(id)?.classList.remove('active');
    },
    
    init() {
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    overlay.classList.remove('active');
                }
            });
        });
        
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.closest('.modal-overlay').classList.remove('active');
            });
        });
    }
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    AdminModal.init();
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideOut {
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Export to window
window.AdminPanel = AdminPanel;
window.AdminStats = AdminStats;
window.AdminUsers = AdminUsers;
window.AdminTrades = AdminTrades;
window.AdminWatchlist = AdminWatchlist;
window.AdminAlerts = AdminAlerts;
window.AdminExport = AdminExport;
window.AdminUI = AdminUI;
window.AdminModal = AdminModal;
