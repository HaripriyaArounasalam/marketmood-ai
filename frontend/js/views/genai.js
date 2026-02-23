const GenAIView = {
    async render() {
        return `
            <div class="genai-view">
                <div class="card intro-card">
                    <div class="ai-header">
                        <i class="fas fa-robot"></i>
                        <h2>Market Intelligence Assistant</h2>
                    </div>
                    <p>Get AI-powered summaries of recent market sentiment and news across all major stock mentions.</p>
                </div>

                <div class="card summary-card">
                    <div class="card-header">
                        <h3><i class="fas fa-bullseye"></i> Current Market Mood</h3>
                        <button id="regenerate-btn" class="btn btn-secondary btn-sm">
                            <i class="fas fa-sync-alt"></i> Regenerate
                        </button>
                    </div>
                    <div id="ai-summary-content" class="ai-response-container">
                        <div class="loading-placeholder">
                            <div class="shimmer"></div>
                            <div class="shimmer short"></div>
                        </div>
                    </div>
                </div>

                <div class="grid-container">
                    <div class="card info-card">
                        <h3>How it works</h3>
                        <ul class="feature-list">
                            <li><i class="fas fa-check-circle"></i> Aggregates sentiment scores from the last 24 hours.</li>
                            <li><i class="fas fa-check-circle"></i> Correlates news keywords with stock price movements.</li>
                            <li><i class="fas fa-check-circle"></i> Generates a natural language summary using Gemini Pro.</li>
                        </ul>
                    </div>
                    <div class="card info-card">
                        <h3>Key Insights</h3>
                        <div id="top-drivers" class="drivers-list">
                            <p class="text-muted">Loading top drivers...</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    init() {
        this.loadSummary();
        this.loadTopDrivers();

        const regenBtn = document.getElementById('regenerate-btn');
        regenBtn.addEventListener('click', () => this.loadSummary());
    },

    async loadSummary() {
        const container = document.getElementById('ai-summary-content');
        container.innerHTML = `
            <div class="loading-placeholder">
                <div class="shimmer"></div>
                <div class="shimmer short"></div>
            </div>
        `;

        const data = await API.fetchMarketSummary();

        // Simple markdown to HTML conversion for common cases
        const html = data.summary
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');

        container.innerHTML = `<div class="ai-text">${html}</div>`;
    },

    async loadTopDrivers() {
        const container = document.getElementById('top-drivers');
        const stocks = await API.fetchTopStocks();

        if (!stocks || stocks.length === 0) {
            container.innerHTML = '<p class="text-muted">No data available yet.</p>';
            return;
        }

        container.innerHTML = stocks.slice(0, 5).map(s => `
            <div class="driver-item">
                <span class="ticker">${s.stock}</span>
                <span class="score ${s.avg_score > 0 ? 'positive' : 'negative'}">${s.avg_score.toFixed(2)}</span>
            </div>
        `).join('');
    }
};
