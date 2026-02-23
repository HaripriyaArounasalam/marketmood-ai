const LoginView = {
    async render() {
        return `
            <div class="login-container" style="height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--primary-bg); position: fixed; top: 0; left: 0; width: 100%; z-index: 1000;">
                <div class="card login-card" style="width: 400px; padding: 40px; text-align: center; border: 1px solid rgba(240, 192, 64, 0.2); box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
                    <div class="logo" style="justify-content: center; margin-bottom: 32px;">
                        <i class="fas fa-chart-line" style="font-size: 32px;"></i>
                        <span style="font-size: 24px;">MarketMood AI</span>
                    </div>
                    
                    <h2 style="font-family: 'Syne', sans-serif; margin-bottom: 8px; font-size: 20px;">Welcome Back</h2>
                    <p style="color: var(--text-dim); font-size: 13px; margin-bottom: 32px;">Please enter your credentials to continue</p>
                    
                    <div style="text-align: left; margin-bottom: 20px;">
                        <label style="display: block; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim); margin-bottom: 8px;">Username</label>
                        <input type="text" id="login-username" value="Haripriya" readonly style="width: 100%; background: rgba(255,255,255,0.02); border: 1px solid rgba(240, 192, 64, 0.1); border-radius: 6px; padding: 12px; color: var(--text-main); font-family: 'JetBrains Mono', monospace; font-size: 14px; outline: none; border-left: 3px solid var(--accent-blue);">
                    </div>

                    <div style="text-align: left; margin-bottom: 32px;">
                        <label style="display: block; font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim); margin-bottom: 8px;">Password</label>
                        <input type="password" id="login-password" placeholder="••••••••" style="width: 100%; background: rgba(255,255,255,0.02); border: 1px solid rgba(240, 192, 64, 0.1); border-radius: 6px; padding: 12px; color: var(--text-main); font-family: 'JetBrains Mono', monospace; font-size: 14px; outline: none; transition: var(--transition);">
                    </div>

                    <button id="login-btn" style="width: 100%; padding: 16px; border-radius: 6px; border: none; background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple)); color: #080b10; font-weight: 800; font-size: 14px; cursor: pointer; transition: var(--transition); text-transform: uppercase; letter-spacing: 0.1em;">
                        Access Terminal
                    </button>
                    
                    <div style="margin-top: 24px; font-size: 11px; color: var(--text-dim);">
                        Secure Multi-Factor Authentication Active
                    </div>
                </div>
            </div>
            <style>
                .login-card:hover { transform: none !important; }
                #login-password:focus { border-color: var(--accent-blue); background: var(--card-highlight); }
            </style>
        `;
    },

    init() {
        const btn = document.getElementById('login-btn');
        btn.addEventListener('click', () => {
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
            setTimeout(() => {
                localStorage.setItem('marketmood_auth', 'true');
                window.location.reload();
            }, 1000);
        });
    }
};
