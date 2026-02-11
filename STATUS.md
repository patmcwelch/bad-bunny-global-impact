# Bad Bunny Global Impact Visualization

## Project Overview
One-page data visualization website comparing Bad Bunny's unprecedented global success to:
- **Shakira** - Spanish-language crossover benchmark
- **Drake** - Elite global success benchmark

## Narrative Focus
**Thesis:** Bad Bunny achieved elite global success *faster* than any predecessor—without language crossover.

## Key Metrics (Revised Feb 2026)

### Section 1: Speed to Success
- **Years to 100B Streams:** Bad Bunny (9 yrs) vs Drake (13 yrs)
- **Yearly Streaming Trajectory:** Line chart 2020-2025
- **Spotify Wrapped #1:** 4× Bad Bunny, 3× Drake

### Section 2: Peak Album Impact (Album-Equivalent Units)
Normalizes across eras (1,500 streams = 1 album unit):
- Un Verano Sin Ti (2022): 16M AEU - streaming era
- Laundry Service (2001): 13M AEU - physical era
- Views (2016): 10M AEU - hybrid era

### Section 3: Touring Velocity
- **Career Gross:** Bad Bunny $1.3B (8 yrs), Drake $800M (17 yrs), Shakira $550M (30 yrs)
- **Revenue Per Year:** Bad Bunny $162M, Drake $47M, Shakira $18M
- **Years to $1B:** Bad Bunny 7 yrs (achieved 2025)

### Section 4: Career at Year 6
Comparing achievements 6 years post-breakthrough:
- Bad Bunny (2024): 75B streams, $750M touring, 3× Spotify #1, Spanish only
- Drake (2015): 15B streams, $150M touring, 1× Spotify #1
- Shakira (2007): 50M albums, $130M touring, crossed to English

### Section 5: Timeline
Key milestones 2016-2026 including Super Bowl

## Current Status
- [x] Research and collect updated data (Feb 2026)
- [x] Revise data model with velocity metrics
- [x] Implement new chart types (trajectory, milestone speed)
- [x] Add Album-Equivalent Units section
- [x] Update touring data ($1.3B career total)
- [x] Add Career Velocity comparison
- [x] Initialize git repository
- [ ] Create GitHub repo and push
- [ ] Enable GitHub Pages

## Git History
- `0bb8416` - Initial version (static comparisons)
- Current - Revised version (velocity/trajectory focus)

## Data Sources
- **Spotify:** kworb.net, Spotify Newsroom, Wikipedia, Music Metrics Vault
- **Touring:** Billboard Boxscore, Pollstar, touringdata.org, Live Nation, Guinness World Records
- **Album Units:** Billboard/RIAA Album-Equivalent Unit methodology

## Testing
```bash
cd bad-bunny-global-impact
python -m http.server 8000
# Open http://localhost:8000
```
