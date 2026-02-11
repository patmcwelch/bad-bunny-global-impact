# Bad Bunny Global Impact Visualization

## Project Overview
One-page data visualization website comparing Bad Bunny's unprecedented global success to:
- **Shakira** - Spanish-language crossover benchmark
- **Drake** - Elite global success benchmark

## Indicators
1. **Spotify Streaming** - Monthly listeners, all-time streams, Wrapped rankings
2. **Touring Revenue** - Career gross, peak tour performance
3. **RIAA Certifications** - Diamond certifications, total certified units

## Current Status
- [x] Research data sources
- [x] Collect and normalize datasets
- [x] Build visualizations (Chart.js)
- [x] Create responsive one-page website
- [ ] Initialize git repository
- [ ] Create GitHub repo and push
- [ ] Enable GitHub Pages

## Project Structure
```
bad-bunny-global-impact/
├── index.html          # Main visualization page
├── src/
│   ├── styles.css      # Modern responsive styling
│   └── charts.js       # Chart.js visualizations
├── data/
│   └── artists.json    # Compiled artist metrics
├── assets/             # Images (if needed)
├── README.md           # GitHub documentation
├── LICENSE             # MIT License
└── .gitignore
```

## Data Sources
- **Spotify**: kworb.net, Spotify Newsroom, Wikipedia
- **Touring**: touringdata.org, Billboard Boxscore, Wikipedia
- **RIAA**: riaa.com/gold-platinum, Billboard, Wikipedia

## Key Findings
- Bad Bunny: #1 most-streamed artist globally (85.45B streams)
- First Spanish-only artist to top Spotify globally (4 times)
- 2022 touring: $435M (all-time single-year record)
- Shakira: Guinness Record for highest-grossing Latin tour ($421.6M)
- Drake: 16 Diamond certifications (most ever by any artist)

## Next Steps
1. Test locally: `python -m http.server 8000`
2. Initialize git and push to GitHub
3. Enable GitHub Pages (Settings > Pages > Deploy from main branch)
