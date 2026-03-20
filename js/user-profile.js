/* ============================================
   ProTrade — User Profile Utilities
   ============================================ */

const UserProfile = {
  // Get cached profile from sessionStorage
  get() {
    const data = sessionStorage.getItem('userProfile');
    return data ? JSON.parse(data) : null;
  },

  // Set profile in sessionStorage
  set(profile) {
    sessionStorage.setItem('userProfile', JSON.stringify(profile));
  },

  // Get current user ID
  async getUserId() {
    const profile = this.get();
    if (profile && profile.id) return profile.id;
    
    const session = await SupaAuth.getSession();
    return session?.user?.id || null;
  },

  // Refresh profile from server
  async refresh() {
    const userId = await this.getUserId();
    if (!userId) return null;
    
    const profile = await SupaProfiles.fetch(userId);
    if (profile) this.set(profile);
    return profile;
  },

  // Get display name
  getDisplayName() {
    const profile = this.get();
    return profile?.display_name || profile?.full_name || profile?.email || 'User';
  },

  // Get buying power
  getBuyingPower() {
    const profile = this.get();
    return profile?.buying_power || 0;
  },

  // Update buying power locally
  updateBuyingPower(amount) {
    const profile = this.get();
    if (profile) {
      profile.buying_power = amount;
      this.set(profile);
    }
  }
};

// Export to window
window.UserProfile = UserProfile;
