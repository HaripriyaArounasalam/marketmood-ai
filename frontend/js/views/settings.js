const SettingsView = {
    async render() {
        return `
            <div class="settings-container" style="max-width: 800px; margin: 0 auto;">
                <div class="card" style="margin-bottom: 24px;">
                    <h3 style="margin-bottom: 24px; font-family: 'Syne', sans-serif;">User Profile Settings</h3>
                    
                    <div style="display: grid; grid-template-columns: 100px 1fr; gap: 32px; align-items: center;">
                        <div class="avatar" style="width: 80px; height: 80px; font-size: 32px;">HP</div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: var(--text-main); margin-bottom: 4px;">Haripriya</div>
                            <div style="font-size: 13px; color: var(--text-dim); margin-bottom: 16px;">Professional Market Analyst</div>
                            <button class="icon-btn" style="width: auto; padding: 0 16px; font-size: 12px;">Change Avatar</button>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <h3 style="margin-bottom: 24px; font-family: 'Syne', sans-serif;">System Configuration</h3>
                    
                    <div class="setting-row" style="display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--glass-border);">
                        <div>
                            <div style="font-weight: 700; font-size: 14px;">Real-Time Data Polling</div>
                            <div style="font-size: 12px; color: var(--text-dim);">Update dashboard every 30 seconds</div>
                        </div>
                        <input type="checkbox" checked style="width: 40px; height: 20px; accent-color: var(--accent-blue);">
                    </div>

                    <div class="setting-row" style="display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--glass-border);">
                        <div>
                            <div style="font-weight: 700; font-size: 14px;">Desktop Notifications</div>
                            <div style="font-size: 12px; color: var(--text-dim);">Alert on significant shifts in stock sentiment</div>
                        </div>
                        <input type="checkbox" checked style="width: 40px; height: 20px; accent-color: var(--accent-blue);">
                    </div>

                    <div class="setting-row" style="display: flex; justify-content: space-between; align-items: center; padding: 16px 0;">
                        <div>
                            <div style="font-weight: 700; font-size: 14px;">API Endpoint</div>
                            <div style="font-size: 12px; color: var(--text-dim);">Current: http://localhost:5000/api</div>
                        </div>
                        <button class="icon-btn" style="width: auto; padding: 0 16px; font-size: 12px;">Modify</button>
                    </div>

                    <div style="margin-top: 32px; text-align: right;">
                        <button id="logout-btn" style="background: rgba(255, 77, 106, 0.1); color: var(--bearish); border: 1px solid rgba(255, 77, 106, 0.2); padding: 12px 24px; border-radius: 6px; font-weight: 800; font-size: 12px; cursor: pointer; text-transform: uppercase; letter-spacing: 0.1em; transition: var(--transition);">
                            Terminate Session (Logout)
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    init() {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('marketmood_auth');
                window.location.reload();
            });
        }
    }
};
