const RankingView = {
    async render() {
        const stocks = await API.fetchTopStocks();

        return `
            <div class="ranking-container" style="max-width: 900px; margin: 0 auto;">
                <div class="card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px">
                        <h3>Stock Sentiment Ranking</h3>
                        <div style="font-size: 12px; color: var(--text-dim)">Based on aggregated latest news & tweets</div>
                    </div>

                    <div class="ranking-header" style="display: grid; grid-template-columns: 80px 1fr 150px 150px; padding: 0 16px 12px 16px; border-bottom: 1px solid var(--glass-border); color: var(--text-dim); font-size: 12px; font-weight: 600; text-transform: uppercase;">
                        <div>Rank</div>
                        <div>Symbol</div>
                        <div>Avg Score</div>
                        <div>Condition</div>
                    </div>

                    <div class="ranking-list" style="margin-top: 8px">
                        ${stocks.map((stock, index) => {
            const condition = stock.avg_score > 0.05 ? 'Bullish' : stock.avg_score < -0.05 ? 'Bearish' : 'Neutral';
            const color = condition === 'Bullish' ? 'var(--bullish)' : condition === 'Bearish' ? 'var(--bearish)' : 'var(--neutral)';

            return `
                                <div class="ranking-item">
                                    <div class="rank-num">#${index + 1}</div>
                                    <div class="stock-info">
                                        <div class="stock-avatar" style="background: ${color}20; color: ${color}">${stock.stock[0]}</div>
                                        <div class="stock-symbol">${stock.stock}</div>
                                    </div>
                                    <div class="stock-score" style="font-family: monospace; font-weight: 700;">${stock.avg_score.toFixed(4)}</div>
                                    <div class="stock-condition">
                                        <span class="badge" style="background: ${color}15; color: ${color}; border: 1px solid ${color}">${condition}</span>
                                    </div>
                                </div>
                            `;
        }).join('')}
                    </div>
                </div>
            </div>

            <style>
                .ranking-item {
                    display: grid;
                    grid-template-columns: 80px 1fr 150px 150px;
                    align-items: center;
                    padding: 16px;
                    transition: var(--transition);
                    border-radius: 12px;
                }
                .ranking-item:hover { background: rgba(255,255,255,0.03); }

                .rank-num { font-weight: 800; color: var(--text-dim); font-size: 18px; }
                .stock-info { display: flex; align-items: center; gap: 16px; }
                .stock-avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; }
                .stock-symbol { font-weight: 700; font-size: 16px; }

                .badge { padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
            </style>
        `;
    },

    init() {
        // No special JS needed for ranking view currently
    }
};
