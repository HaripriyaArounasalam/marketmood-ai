const AnalysisView = {
    async render() {
        return `
            <div class="analysis-container" style="max-width: 800px; margin: 0 auto;">
                <div class="card">
                    <h3 style="margin-bottom: 24px">Manual Sentiment Analysis</h3>
                    <textarea id="analysis-text" placeholder="Paste stock news, tweets, or market commentary here..." style="width: 100%; height: 200px; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); border-radius: 12px; padding: 16px; color: white; font-family: inherit; font-size: 16px; outline: none; margin-bottom: 20px; resize: none;"></textarea>
                    
                    <button id="analyze-btn" style="width: 100%; padding: 16px; border-radius: 12px; border: none; background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple)); color: white; font-weight: 700; font-size: 16px; cursor: pointer; transition: var(--transition);">
                        Analyze Sentiment
                    </button>
                    
                    <div id="analysis-result" style="margin-top: 32px"></div>
                </div>
            </div>
        `;
    },

    init() {
        const btn = document.getElementById('analyze-btn');
        const text = document.getElementById('analysis-text');
        const result = document.getElementById('analysis-result');

        btn.addEventListener('click', async () => {
            if (!text.value.trim()) return;

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
            btn.disabled = true;

            const res = await API.analyzeText(text.value);

            btn.innerHTML = 'Analyze Sentiment';
            btn.disabled = false;

            if (res) {
                const color = res.sentiment === 'Positive' ? 'var(--bullish)' : res.sentiment === 'Negative' ? 'var(--bearish)' : 'var(--neutral)';

                result.innerHTML = `
                    <div class="result-card" style="animation: slideUp 0.5s ease-out">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px">
                            <h4 style="font-size: 18px">Analysis Results</h4>
                            <span style="padding: 4px 12px; border-radius: 20px; background: ${color}20; color: ${color}; font-weight: 700; border: 1px solid ${color}">${res.sentiment}</span>
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px">
                            <div class="res-item" style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 10px;">
                                <div style="font-size: 12px; color: var(--text-dim)">Sentiment Score</div>
                                <div style="font-size: 20px; font-weight: 700">${res.score.toFixed(4)}</div>
                            </div>
                            <div class="res-item" style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 10px;">
                                <div style="font-size: 12px; color: var(--text-dim)">Stocks Detected</div>
                                <div style="font-size: 20px; font-weight: 700; color: var(--accent-blue)">${res.stocks_detected.join(', ') || 'None'}</div>
                            </div>
                        </div>

                        <div style="font-size: 14px; margin-bottom: 8px; color: var(--text-dim)">Text Preview:</div>
                        <div style="font-style: italic; color: var(--text-main); font-size: 14px; background: rgba(255,255,255,0.02); padding: 16px; border-radius: 12px; border-left: 4px solid var(--accent-blue)">
                            ${res.cleaned_text}
                        </div>
                    </div>

                    <style>
                        @keyframes slideUp {
                            from { opacity: 0; transform: translateY(20px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                    </style>
                `;
            } else {
                result.innerHTML = '<div style="color: var(--bearish)">Analysis failed. Please check backend.</div>';
            }
        });
    }
};
