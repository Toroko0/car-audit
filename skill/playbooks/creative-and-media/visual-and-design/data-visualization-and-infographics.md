---
id: creative-and-media/visual-and-design/data-visualization-and-infographics
pillar: creative-and-media
subdomain: visual-and-design
tags: [dataviz, infographics, charts, analytics, accessibility]
---
# Domain Playbook: Data Visualization and Infographics

*Covers: Executive charts, editorial infographics, interactive dashboards, and report figures.*

## Map
- **Primary Analytical Question**: Exact comparison, trend, distribution, composition, or spatial insight the visual answers.
- **Chart Encoding Choice**: Position/length (bars, lines, dots) prioritized over angle/area (pies, bubbles, 3D).
- **Scale & Baseline Honesty**: Axis zeroing rules, dual-axis justification, bin widths, and uncertainty/error bars.
- **Annotation & Takeaway Layer**: Direct data labels, callout arrows, and headline stating the insight—not the metric name.
- **Provenance & Footnote Block**: Exact source, date range, sample size (`n`), and unit definitions.

## Simulate
1. **3-Second Squint & Hierarchy Test**: Blur or squint at the figure for 3 seconds. Verify the viewer immediately spots the main trend/anomaly via color accent and direct callouts before reading axis ticks.
2. **Lie-Factor & Scale Distortion Audit**: Check bar charts for truncated non-zero baselines (`y_min > 0`), area charts encoding radius instead of surface area (`2x value = 4x area`), and mismatched dual y-axes. Fix any visual ratio distorting numeric ratio by > 5%.
3. **Colorblind & Grayscale Print Check**: Convert the chart to deuteranopia simulation and monochrome grayscale. Verify series remain 100% distinguishable via direct labels, line dashes, or marker shapes—never red/green color alone.
4. **Sparsity / Overload Stress Test**: Test the chart with 0 data points, 1 outlier 10x larger than the median, and 2x the expected categories (long labels). Ensure labels don't collide or require 45-degree neck-strain rotation.
5. **Chartjunk Removal Cut**: Delete gridlines, 3D shadows, redundant legends (when direct labels fit), and repeating units (`$10M, $20M, $30M` -> `USD (Millions)`). Verify clarity increases.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Truncated Bar Baseline | Bar chart starts at 90% to exaggerate a 2% gain | Misleads audience; destroys analytical credibility |
| Spaghetti Line Chart | 9+ overlapping colored lines with legend box | Unreadable tangle; viewer cannot trace single series |
| Dual-Axis Correlation Trick | Two unrelated y-axes scaled to intersect dramatically | Implies false causation; confuses unit reading |
| 12-Slice Rainbow Pie Chart | Categorical breakdown shown as tiny wedges | Viewer cannot compare wedge sizes within +/- 15% |
| Missing Sample Size / Units | Percentages shown without `n` or denominator | "Up 200%" (from 1 to 3) deceives decision-makers |
| Red/Green-Only Encoding | Good/bad status relies purely on red vs. green fills | ~8% of male viewers cannot distinguish categories |

## Edge Cases
- **Logarithmic Scales**: Allowed for exponential/multi-order-of-magnitude data, but must be prominently labeled in both axis title and subtitle callout so linear readers don't misread slope.
- **Small Multiples vs. Stacked Bars**: When comparing > 3 categories over time, switch from stacked bars (where middle series lack a shared baseline) to small-multiple panels.
- **Mobile Responsive Charts**: Tall infographics and wide desktop dashboards must reflow to stacked vertical cards (`<= 375px` width) rather than shrinking 8px text into illegibility.

## Personas
- **Skeptical Data Reviewer**: Immediately checks axis zero, denominators, sample sizes, and outlier distortion.
- **Colorblind Executive**: Needs direct labels, pattern/shape redundancy, and high-contrast palettes (Okabe-Ito/Viridis).
- **3-Second News Skimmer**: Reads title + highlighted callout only; ignores dense footnote tables.
- **Mobile Report Reader**: Views embedded PNG/SVG on phone; fails if labels drop below 11px equivalent.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When one extreme outlier compresses 90% of data points into an unreadable sliver, use a clearly marked broken-axis panel or secondary zoom inset rather than quietly dropping the outlier.