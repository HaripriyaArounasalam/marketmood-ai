const DashboardView = {
    async render() {
        const trend = await API.fetchTrend();
        const records = await API.fetchLatest();

        return `
            <div class="dashboard-grid">
                <div class="card stat-card">
                    <div>
                        <div class="stat-label">Positive Sentiment</div>
                        <div class="stat-value" style="color: var(--bullish)">${trend.Positive}</div>
                    </div>
                    <div class="stat-trend trend-up">Bullish</div>
                </div>
                <div class="card stat-card">
                    <div>
                        <div class="stat-label">Negative Sentiment</div>
                        <div class="stat-value" style="color: var(--bearish)">${trend.Negative}</div>
                    </div>
                    <div class="stat-trend trend-down">Bearish</div>
                </div>
                <div class="card stat-card">
                    <div>
                        <div class="stat-label">Neutral Sentiment</div>
                        <div class="stat-value" style="color: var(--neutral)">${trend.Neutral}</div>
                    </div>
                </div>
            </div>

            <div class="dashboard-secondary-grid" style="display: grid; grid-template-columns: 1fr 2fr; gap: 24px;">
                <div class="card chart-container">
                    <h3 style="margin-bottom: 20px">Sentiment Distrubution</h3>
                    <div style="height: 250px; position: relative;">
                        <canvas id="sentimentChart"></canvas>
                    </div>
                </div>
                <div class="card list-container">
                    <h3 style="margin-bottom: 20px">Latest Market Triggers</h3>
                    <div class="records-list">
                        ${records.map(record => `
                            <div class="record-item">
                                <div class="record-icon ${record.sentiment.toLowerCase()}">
                                    <i class="fas ${record.sentiment === 'Positive' ? 'fa-trending-up' : record.sentiment === 'Negative' ? 'fa-trending-down' : 'fa-minus'}"></i>
                                </div>
                                <div class="record-details">
                                    <div class="record-text">${record.text}</div>
                                    <div class="record-meta">${record.source.toUpperCase()} • ${record.stocks_detected.join(', ') || 'Global'}</div>
                                </div>
                                <div class="record-score">${record.score.toFixed(2)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <style>
                .record-item {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    padding: 12px;
                    border-bottom: 1px solid var(--glass-border);
                    transition: var(--transition);
                }
                .record-item:last-child { border-bottom: none; }
                .record-item:hover { background: rgba(255, 255, 255, 0.02); }
                
                .record-icon {
                    width: 36px;
                    height: 36px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                }
                .record-icon.positive { background: rgba(16, 185, 129, 0.1); color: var(--bullish); }
                .record-icon.negative { background: rgba(239, 68, 68, 0.1); color: var(--bearish); }
                .record-icon.neutral { background: rgba(100, 116, 139, 0.1); color: var(--neutral); }

                .record-details { flex: 1; }
                .record-text { font-size: 14px; font-weight: 500; margin-bottom: 4px; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
                .record-meta { font-size: 11px; color: var(--text-dim); }
                .record-score { font-weight: 700; font-family: monospace; }
            </style>
        `;
    },

    init() {
        const ctx = document.getElementById('sentimentChart');
        if (!ctx) return;

        // Fetch again or use passed data? For simplicity we just use the DOM values or element attributes.
        // Better: DashboardView.trend stores it.

        API.fetchTrend().then(trend => {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Positive', 'Negative', 'Neutral'],
                    datasets: [{
                        data: [trend.Positive, trend.Negative, trend.Neutral],
                        backgroundColor: ['#10b981', '#ef4444', '#64748b'],
                        borderWidth: 0,
                        hoverOffset: 10
                    }]
                },
                options: {
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#94a3b8', padding: 20, font: { family: 'Inter', size: 12 } }
                        }
                    },
                    cutout: '70%',
                    maintainAspectRatio: false
                }
            });
        });
    }
};
