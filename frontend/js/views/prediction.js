const PredictionView = {
    async render() {
        return `
            <div class="prediction-view">
                <div class="card search-card">
                    <div class="search-container">
                        <input type="text" id="ticker-input" placeholder="Enter Stock Ticker (e.g. AAPL, TSLA)...">
                        <button id="predict-btn" class="btn btn-primary">Analyze & Predict</button>
                    </div>
                </div>

                <div id="prediction-results" style="display: none;">
                    <div class="grid-container">
                        <div class="card prediction-card">
                            <h3>Trend Forecast</h3>
                            <div class="prediction-value" id="trend-value">0.00</div>
                            <div class="prediction-label" id="trend-label">Neutral</div>
                            <div class="recommendation-badge" id="rec-badge">Hold</div>
                        </div>
                        <div class="card price-info-card">
                            <h3>Market Data</h3>
                            <div class="stat-item">
                                <span>Current Price</span>
                                <span id="curr-price">$0.00</span>
                            </div>
                            <div class="stat-item">
                                <span>MA 20</span>
                                <span id="ma-20">$0.00</span>
                            </div>
                            <div class="stat-item">
                                <span>MA 50</span>
                                <span id="ma-50">$0.00</span>
                            </div>
                        </div>
                    </div>

                    <div class="card insight-card">
                        <h3><i class="fas fa-robot"></i> AI Analysis</h3>
                        <p id="ai-insight-text">Loading insights...</p>
                    </div>

                    <div class="card chart-card">
                        <h3>Price History (Last 30 Days)</h3>
                        <canvas id="priceChart"></canvas>
                    </div>
                </div>

                <div id="empty-state" class="empty-state">
                    <i class="fas fa-chart-line"></i>
                    <p>Enter a ticker symbol to see price predictions and AI-driven trends.</p>
                </div>
            </div>
        `;
    },

    init() {
        const predictBtn = document.getElementById('predict-btn');
        const tickerInput = document.getElementById('ticker-input');

        predictBtn.addEventListener('click', () => {
            const ticker = tickerInput.value.trim().toUpperCase();
            if (ticker) {
                this.loadPrediction(ticker);
            }
        });

        tickerInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const ticker = tickerInput.value.trim().toUpperCase();
                if (ticker) {
                    this.loadPrediction(ticker);
                }
            }
        });
    },

    async loadPrediction(ticker) {
        const resultsArea = document.getElementById('prediction-results');
        const emptyState = document.getElementById('empty-state');
        const predictBtn = document.getElementById('predict-btn');

        predictBtn.disabled = true;
        predictBtn.innerText = 'Analyzing...';

        const data = await API.fetchPrediction(ticker);

        predictBtn.disabled = false;
        predictBtn.innerText = 'Analyze & Predict';

        if (!data || data.error) {
            alert('Error fetching data for ' + ticker);
            return;
        }

        emptyState.style.display = 'none';
        resultsArea.style.display = 'block';

        // Update UI
        const pred = data.prediction;
        document.getElementById('trend-value').innerText = pred.trend_score.toFixed(2);
        document.getElementById('trend-label').innerText = this.getTrendLabel(pred.trend_score);
        document.getElementById('curr-price').innerText = `$${pred.current_price}`;
        document.getElementById('ma-20').innerText = pred.ma20 ? `$${pred.ma20}` : 'N/A';
        document.getElementById('ma-50').innerText = pred.ma50 ? `$${pred.ma50}` : 'N/A';

        const badge = document.getElementById('rec-badge');
        badge.innerText = pred.recommendation;
        badge.className = 'recommendation-badge ' + pred.recommendation.toLowerCase();

        document.getElementById('ai-insight-text').innerText = data.ai_insight;

        this.renderChart(data.history);
    },

    getTrendLabel(score) {
        if (score > 0.5) return 'Strong Bullish';
        if (score > 0.1) return 'Bullish';
        if (score < -0.5) return 'Strong Bearish';
        if (score < -0.1) return 'Bearish';
        return 'Neutral';
    },

    renderChart(history) {
        const ctx = document.getElementById('priceChart').getContext('2d');
        if (window.myChart) {
            window.myChart.destroy();
        }

        const labels = history.map(h => h.Date);
        const prices = history.map(h => h.Close);

        window.myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Close Price',
                    data: prices,
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: false },
                    x: { ticks: { maxRotation: 45, minRotation: 45 } }
                }
            }
        });
    }
};
