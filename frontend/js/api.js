const API = {
    baseUrl: 'http://localhost:5000/api',

    async fetchLatest() {
        try {
            const response = await fetch(`${this.baseUrl}/sentiment/latest`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching latest records:', error);
            return [];
        }
    },

    async fetchTrend() {
        try {
            const response = await fetch(`${this.baseUrl}/sentiment/trend`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching trend:', error);
            return { Positive: 0, Negative: 0, Neutral: 0 };
        }
    },

    async fetchTopStocks() {
        try {
            const response = await fetch(`${this.baseUrl}/sentiment/stocks/top`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching top stocks:', error);
            return [];
        }
    },

    async analyzeText(text) {
        try {
            const response = await fetch(`${this.baseUrl}/sentiment/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            return await response.json();
        } catch (error) {
            console.error('Error analyzing text:', error);
            return null;
        }
    }
};
