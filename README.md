# AI Model Performance Dashboard

A modern, interactive dashboard for tracking AI model performance with a chart design inspired by nof1.ai.

## Features

- **Interactive SVG Chart**: Real-time AI model performance tracking
- **Multiple AI Models**: GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro, Grok 4, DeepSeek Chat v3.1, Qwen3 Max, and BTC Buy & Hold
- **Timeframe Controls**: Switch between 1H, 24H, 72H, and ALL timeframes
- **Value Toggle**: Switch between dollar ($) and percentage (%) views
- **Real-time Updates**: Data updates every 15 seconds with realistic performance fluctuations
- **Professional Design**: Light gray background with professional trading-style interface
- **Model Rankings**: Sidebar showing current performance rankings

## Getting Started

### Prerequisites

- Python 3.x (for local development server)
- Modern web browser

### Installation

1. Clone the repository:
```bash
git clone https://github.com/KaranDh/ojas-chart.git
cd ojas-chart
```

2. Start the local development server:
```bash
python3 -m http.server 8080
```

3. Open your browser and navigate to:
```
http://localhost:8080
```

## Project Structure

```
ojas-chart/
├── index.html          # Main HTML file with dashboard layout
├── script.js           # JavaScript for chart functionality and interactions
├── package.json        # Project dependencies and scripts
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## Chart Features

### AI Models Tracked
- **GPT-5**: Purple line with highest performance
- **Claude Sonnet 4.5**: Orange line with strong performance
- **Gemini 2.5 Pro**: Blue line with consistent performance
- **Grok 4**: Black line with moderate performance
- **DeepSeek Chat v3.1**: Light blue line with variable performance
- **Qwen3 Max**: Green line with growth potential
- **BTC Buy & Hold**: Dashed gray line as benchmark

### Interactive Elements
- **Hover Effects**: Model lines highlight on hover
- **Timeframe Buttons**: Switch between different time periods
- **Value Toggle**: Switch between dollar and percentage views
- **Model Icons**: Each model has a unique icon and color
- **Performance Values**: Real-time dollar values displayed for each model

## Customization

The dashboard is built with vanilla JavaScript and SVG, making it easy to customize:

- **Model Data**: Modify the `models` object in `script.js` to add/remove models
- **Colors**: Change model colors in the `models` configuration
- **Update Frequency**: Adjust the update interval in the `startUpdates()` method
- **Styling**: Modify CSS in `index.html` to change the visual appearance

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Inspired by the nof1.ai trading dashboard design
- Built with vanilla JavaScript and SVG for maximum compatibility
- Chart design matches professional trading interfaces
