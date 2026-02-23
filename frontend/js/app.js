document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const viewTitle = document.getElementById('view-title');
    const contentArea = document.getElementById('content-area');
    const refreshBtn = document.getElementById('refresh-btn');
    const appContainer = document.querySelector('.app-container');

    const views = {
        dashboard: DashboardView,
        analysis: AnalysisView,
        ranking: RankingView,
        settings: SettingsView,
        login: LoginView
    };

    let currentView = 'dashboard';

    function switchView(viewName) {
        if (!views[viewName]) return;

        // Update Nav
        navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.view === viewName);
        });

        // Update Title
        viewTitle.innerText = viewName.charAt(0).toUpperCase() + viewName.slice(1);
        currentView = viewName;

        // Render View
        renderCurrentView();
    }

    async function renderCurrentView() {
        // Authenticated check
        const isAuthenticated = localStorage.getItem('marketmood_auth') === 'true';
        if (!isAuthenticated && currentView !== 'login') {
            currentView = 'login';
            appContainer.style.display = 'none'; // Hide main UI
            const html = await views.login.render();
            document.body.insertAdjacentHTML('beforeend', html);
            views.login.init();
            return;
        }

        if (isAuthenticated) {
            appContainer.style.display = 'flex';
            const loginLayer = document.querySelector('.login-container');
            if (loginLayer) loginLayer.remove();
        }

        contentArea.innerHTML = '<div class="loader-container"><div class="loader"></div></div>';
        const html = await views[currentView].render();
        contentArea.innerHTML = html;

        if (views[currentView].init) {
            views[currentView].init();
        }
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(item.dataset.view);
        });
    });

    refreshBtn.addEventListener('click', () => {
        renderCurrentView();
    });

    // Initial load
    renderCurrentView();
});
