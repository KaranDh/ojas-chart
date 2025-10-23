// AI Model Performance Dashboard - Exact Match
class AIModelDashboard {
    constructor() {
        this.models = {
            'GPT-5': { color: '#8b5cf6', icon: '🟣', value: 12619.44 },
            'Claude Sonnet 4.5': { color: '#ff6b35', icon: '🟠', value: 8537.88 },
            'Gemini 2.5 Pro': { color: '#4285F4', icon: '🔵', value: 11788.96 },
            'Grok 4': { color: '#000000', icon: '⚫', value: 8065.50 },
            'DeepSeek Chat v3.1': { color: '#4d6bfe', icon: '🔷', value: 3975.38 },
            'Qwen3 Max': { color: '#00ff88', icon: '🟢', value: 2757.90 },
            'BTC Buy & Hold': { color: '#5a5a5a', icon: '₿', value: 10000, dashed: true }
        };
        
        this.currentTimeframe = '72H';
        this.showDollar = true;
        this.chartData = {};
        this.init();
    }

    init() {
        this.generateModelData();
        this.createChart();
        this.startUpdates();
        this.updateLastUpdated();
        this.hideLoadingOverlay();
        this.setupValueToggle();
    }

    generateModelData() {
        const now = new Date();
        const dataPoints = this.getDataPointsForTimeframe();
        
        Object.keys(this.models).forEach(modelName => {
            const data = [];
            const baseValue = 10000; // Starting value
            const model = this.models[modelName];
            
            for (let i = 0; i <= dataPoints; i++) {
                const date = new Date(now.getTime() - (dataPoints - i) * this.getTimeInterval());
                const time = date.getTime();
                
                // Generate realistic performance data for each model based on final values
                const targetValue = model.value;
                const progress = i / dataPoints;
                
                // Create realistic fluctuations with trend toward target
                const volatility = 0.02;
                const trendValue = baseValue + (targetValue - baseValue) * progress;
                const randomChange = (Math.random() - 0.5) * baseValue * volatility;
                const value = trendValue + randomChange;
                
                data.push({ time, value: Math.max(value, baseValue * 0.3) });
            }
            
            this.chartData[modelName] = data;
        });
    }

    getDataPointsForTimeframe() {
        switch (this.currentTimeframe) {
            case '1H': return 12;
            case '24H': return 24;
            case '72H': return 36;
            case 'ALL': return 168;
            default: return 36;
        }
    }

    getTimeInterval() {
        switch (this.currentTimeframe) {
            case '1H': return 5 * 60 * 1000;
            case '24H': return 60 * 60 * 1000;
            case '72H': return 2 * 60 * 60 * 1000;
            case 'ALL': return 60 * 60 * 1000;
            default: return 2 * 60 * 60 * 1000;
        }
    }

    createChart() {
        const svg = document.getElementById('aiModelChart');
        svg.innerHTML = '';
        
        const width = 800;
        const height = 400;
        const margin = { top: 20, right: 120, bottom: 60, left: 80 };
        
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        
        // Create main group
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('transform', `translate(${margin.left}, ${margin.top})`);
        
        const chartWidth = width - margin.left - margin.right;
        const chartHeight = height - margin.top - margin.bottom;
        
        // Get data ranges
        const allValues = Object.values(this.chartData).flat().map(d => d.value);
        const allTimes = Object.values(this.chartData).flat().map(d => d.time);
        
        const minValue = Math.min(...allValues);
        const maxValue = Math.max(...allValues);
        const minTime = Math.min(...allTimes);
        const maxTime = Math.max(...allTimes);
        
        // Create scales
        const xScale = (time) => ((time - minTime) / (maxTime - minTime)) * chartWidth;
        const yScale = (value) => chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight;
        
        // Create grid lines
        this.createGridLines(g, chartWidth, chartHeight, minValue, maxValue, xScale, yScale);
        
        // Create model lines
        Object.entries(this.chartData).forEach(([modelName, data]) => {
            const line = this.createModelLine(data, xScale, yScale, modelName);
            g.appendChild(line);
        });
        
        // Create model icons and values at the end of each line
        Object.entries(this.chartData).forEach(([modelName, data]) => {
            if (data.length > 0) {
                const lastPoint = data[data.length - 1];
                const iconGroup = this.createModelIconGroup(lastPoint, xScale, yScale, modelName);
                g.appendChild(iconGroup);
            }
        });
        
        // Create axes
        this.createAxes(g, chartWidth, chartHeight, minValue, maxValue, minTime, maxTime);
        
        // Add watermark
        this.addWatermark(g, chartWidth, chartHeight);
        
        svg.appendChild(g);
    }

    createGridLines(g, chartWidth, chartHeight, minValue, maxValue, xScale, yScale) {
        // Horizontal grid lines
        const yTicks = 7; // $2K increments
        for (let i = 0; i <= yTicks; i++) {
            const value = minValue + (maxValue - minValue) * (i / yTicks);
            const y = yScale(value);
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', '0');
            line.setAttribute('y1', y);
            line.setAttribute('x2', chartWidth);
            line.setAttribute('y2', y);
            line.setAttribute('stroke', 'rgba(0, 0, 0, 0.1)');
            line.setAttribute('stroke-width', '0.5');
            line.setAttribute('stroke-dasharray', '1,3');
            g.appendChild(line);
        }
        
        // Vertical grid lines
        const xTicks = 6;
        for (let i = 0; i <= xTicks; i++) {
            const x = (chartWidth / xTicks) * i;
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x);
            line.setAttribute('y1', '0');
            line.setAttribute('x2', x);
            line.setAttribute('y2', chartHeight);
            line.setAttribute('stroke', 'rgba(0, 0, 0, 0.1)');
            line.setAttribute('stroke-width', '0.5');
            line.setAttribute('stroke-dasharray', '1,3');
            g.appendChild(line);
        }
    }

    createModelLine(data, xScale, yScale, modelName) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const model = this.models[modelName];
        
        let pathData = '';
        data.forEach((point, index) => {
            const x = xScale(point.time);
            const y = yScale(point.value);
            
            if (index === 0) {
                pathData += `M ${x},${y}`;
            } else {
                pathData += ` L ${x},${y}`;
            }
        });
        
        path.setAttribute('d', pathData);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', model.color);
        path.setAttribute('stroke-width', '2');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        
        if (model.dashed) {
            path.setAttribute('stroke-dasharray', '5,5');
        }
        
        return path;
    }

    createModelIconGroup(point, xScale, yScale, modelName) {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const model = this.models[modelName];
        
        const x = xScale(point.time) + 20; // Offset to the right
        const y = yScale(point.value);
        
        // Create icon circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', '12');
        circle.setAttribute('fill', model.color);
        circle.setAttribute('stroke', '#fff');
        circle.setAttribute('stroke-width', '2');
        
        // Create icon text
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y + 4);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '10');
        text.setAttribute('fill', '#fff');
        text.setAttribute('font-weight', 'bold');
        text.textContent = model.icon;
        
        // Create value text
        const valueText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        valueText.setAttribute('x', x + 25);
        valueText.setAttribute('y', y + 4);
        valueText.setAttribute('font-size', '12');
        valueText.setAttribute('fill', '#000');
        valueText.setAttribute('font-weight', '600');
        valueText.setAttribute('font-family', 'Courier New, monospace');
        valueText.textContent = `$${model.value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        
        group.appendChild(circle);
        group.appendChild(text);
        group.appendChild(valueText);
        
        return group;
    }

    createAxes(g, chartWidth, chartHeight, minValue, maxValue, minTime, maxTime) {
        // Y-axis with $2K increments
        const yTicks = 7;
        for (let i = 0; i <= yTicks; i++) {
            const value = minValue + (maxValue - minValue) * (i / yTicks);
            const y = chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight;
            
            // Tick line
            const tickLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            tickLine.setAttribute('x1', '-8');
            tickLine.setAttribute('y1', y);
            tickLine.setAttribute('x2', '0');
            tickLine.setAttribute('y2', y);
            tickLine.setAttribute('stroke', 'rgba(0, 0, 0, 0.6)');
            tickLine.setAttribute('stroke-width', '1.5');
            g.appendChild(tickLine);
            
            // Tick label
            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', '-12');
            label.setAttribute('y', y + 4);
            label.setAttribute('text-anchor', 'end');
            label.setAttribute('font-size', '10');
            label.setAttribute('fill', 'rgba(0, 0, 0, 0.8)');
            label.setAttribute('font-family', 'Courier New, monospace');
            label.setAttribute('font-weight', '600');
            label.textContent = `$${(value / 1000).toFixed(0)}K`;
            g.appendChild(label);
        }
        
        // X-axis
        const xTicks = 4;
        for (let i = 0; i <= xTicks; i++) {
            const time = minTime + (maxTime - minTime) * (i / xTicks);
            const x = (chartWidth / xTicks) * i;
            
            // Tick line
            const tickLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            tickLine.setAttribute('x1', x);
            tickLine.setAttribute('y1', chartHeight);
            tickLine.setAttribute('x2', x);
            tickLine.setAttribute('y2', chartHeight + 8);
            tickLine.setAttribute('stroke', 'rgba(0, 0, 0, 0.6)');
            tickLine.setAttribute('stroke-width', '1.5');
            g.appendChild(tickLine);
            
            // Tick label
            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', x);
            label.setAttribute('y', chartHeight + 18);
            label.setAttribute('text-anchor', 'middle');
            label.setAttribute('font-size', '8');
            label.setAttribute('fill', 'rgba(0, 0, 0, 0.8)');
            label.setAttribute('font-family', 'IBM Plex Mono, monospace');
            label.setAttribute('font-weight', '600');
            label.textContent = new Date(time).toLocaleDateString('en-US', { 
                month: 'short', 
                day: '2-digit', 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            g.appendChild(label);
        }
    }

    addWatermark(g, chartWidth, chartHeight) {
        // Add nof1.ai watermark in bottom right
        const watermark = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        watermark.setAttribute('x', chartWidth - 10);
        watermark.setAttribute('y', chartHeight - 10);
        watermark.setAttribute('text-anchor', 'end');
        watermark.setAttribute('font-size', '12');
        watermark.setAttribute('fill', 'rgba(0, 0, 0, 0.3)');
        watermark.setAttribute('font-family', 'Courier New, monospace');
        watermark.setAttribute('font-weight', 'bold');
        watermark.textContent = 'nof1.ai';
        g.appendChild(watermark);
    }

    setupValueToggle() {
        const dollarBtn = document.getElementById('dollar-btn');
        const percentBtn = document.getElementById('percent-btn');
        
        dollarBtn.addEventListener('click', () => {
            dollarBtn.classList.add('active');
            percentBtn.classList.remove('active');
            this.showDollar = true;
            this.createChart();
        });
        
        percentBtn.addEventListener('click', () => {
            percentBtn.classList.add('active');
            dollarBtn.classList.remove('active');
            this.showDollar = false;
            this.createChart();
        });
    }

    updateChart(timeframe) {
        this.currentTimeframe = timeframe;
        this.generateModelData();
        this.createChart();
    }

    startUpdates() {
        // Update data every 15 seconds
        setInterval(() => {
            this.generateModelData();
            this.createChart();
            this.updateLastUpdated();
        }, 15000);
    }

    updateLastUpdated() {
        const lastUpdatedElement = document.getElementById('last-updated');
        if (lastUpdatedElement) {
            lastUpdatedElement.textContent = new Date().toLocaleTimeString();
        }
    }

    hideLoadingOverlay() {
        setTimeout(() => {
            const loadingOverlay = document.getElementById('loadingOverlay');
            if (loadingOverlay) {
                loadingOverlay.style.display = 'none';
            }
        }, 2000);
    }
}

// Global functions for button interactions
function changeTimeframe(timeframe) {
    // Update button states
    document.querySelectorAll('.timeframe-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update chart
    if (window.dashboard) {
        window.dashboard.updateChart(timeframe);
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new AIModelDashboard();
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to crypto cards
    const cryptoCards = document.querySelectorAll('.crypto-card');
    cryptoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
});

// Add some additional visual effects
document.addEventListener('DOMContentLoaded', () => {
    // Create floating particles effect
    createFloatingParticles();
});

function createFloatingParticles() {
    const container = document.body;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 2px;
            height: 2px;
            background: rgba(0, 255, 136, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        
        container.appendChild(particle);
    }
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}