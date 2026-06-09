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
- [x] Create GitHub repo and push
- [x] Enable GitHub Pages (automated deploy via `.github/workflows/pages.yml`)

## Git History
- `0bb8416` - Initial version (static comparisons)
- `8eec025` - Revised version (velocity/trajectory focus)

## Process Reflections

Notes on working with an AI coding partner on data visualization projects.

### What worked: front-loading the thinking
Spending ~20 minutes before the first prompt—clarifying the thesis, identifying artist comparisons, framing the language angle—paid dividends. That upfront thinking yielded the Spanish-only vs. crossover framing that gave the first draft its coherence. The quality of the output is bounded by the quality of the prompt.

### What became clear on first review: visualization is deeply layered
The number of design decisions embedded in a visualization like this is easy to underestimate: choice of comparison artists, which indicators to use, how to sequence them narratively, color scheme, what the charts omit as much as what they include. Each choice carries an implicit argument. It's too much freedom to let the AI make all those decisions without my input, so I need to have a more fine-grained idea of what decisions are involved. That comes through experience.

### A recurring risk: additive bias
The second commit improved things, but also illustrates a gravitational pull toward addition. The model is inclined to add; as a coding novice, I'm inclined to let it. Feedback on a chart section tended to produce more chart content rather than replacement or removal. Parsimony requires active, deliberate pressure—it doesn't emerge naturally from the dynamic.

### Path dependence
Early decisions can quietly constrain later ones. Touring revenue was included in the first draft, but it never told the story cleanly—Bad Bunny's data was incomplete, Shakira's career span made comparison awkward. Rather than reconsidering the indicator, revision rounds layered on more touring data. The original choice calcified. The lesson: exploratory work—surveying possible indicators, testing different artist comparisons, assembling datasets—belongs *before* the first HTML file, not after.

### A suggested workflow for future data viz projects
1. **Explore first** — Build out candidate datasets and indicators before touching any markup
2. **Articulate the thesis** — What is the single thing this visualization should prove?
3. **Identify the minimum set of indicators** — What's the fewest charts that support the thesis?
4. **Only then build** — With scope defined, implementation is much faster and more coherent

### Open questions
- Is it more economical to do exploration with Sonnet, rather than Claude?
- Currently revising the STATUS.md doc manually, this is a bit of time that should be billed to the project as well
- Are there "wireframes" that are less token intensive for the model to build for me to evaluate?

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
