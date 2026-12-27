---
id: creative-and-media/visual-and-design/data-visualization-and-infographics
pillar: creative-and-media
subdomain: visual-and-design
tags: [dataviz, infographics, charts, analytics, accessibility]
file_types: ["*.svg", "*.vega", "*.vl.json", "*.html"]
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

## Line-Level & Implementation Checks
- **Axis Zero & Scale Honesty**: Inspect bar-chart y-axis domain specs (`zero: true` / `min: 0`) and verify area/bubble encodings scale by area (`r ~ sqrt(v)`), not radius (`r ~ v`).
- **Percentage & Denominator Audit**: Check every percentage label in the chart/caption against its underlying CSV numerator and denominator (`n=...`), flagging missing sample sizes or sums `!= 100%` on part-to-whole charts.
- **Colorblind-Safe Palette & Redundant Encoding**: Verify series do not rely solely on red/green (`#ff0000`/`#00ff00`) and include direct labels, dash patterns, or marker shapes.
- **Label Font Size & Collision Check**: Confirm tick and callout labels remain `>= 11px` at target mobile/report render width with zero overlapping SVG `<text>` bounding boxes.
- **Source & Date Provenance Line**: Verify the footer explicitly names data source, collection/snapshot date range, and exact measurement units.

## Verification Commands
```bash
# Validate Vega-Lite / JSON chart specs
jq empty charts/*.vl.json

# Check CSV data columns for NaN, null, or negative values before plotting
python3 -c "
import csv, glob
for f in glob.glob('data/*.csv'):
    with open(f) as fh:
        print(f, sum(1 for _ in csv.reader(fh)))
"

# Scan SVG charts for tiny font sizes (< 11px) or missing <title>/<desc> accessibility tags
rg -n 'font-size:\s*[0-9](\.[0-9]+)?px' charts/*.svg 2>/dev/null || true
rg -L '<title>' charts/*.svg 2>/dev/null || true
```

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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When one extreme outlier compresses 90% of data points into an unreadable sliver, use a clearly marked broken-axis panel or secondary zoom inset rather than quietly dropping the outlier.
- **Dual-Axis Chart Creating Misleading Visual Crossings**: When a chart overlays two unrelated units on independent left and right Y-axes, arbitrary axis scaling manufactures fake correlations and crossover points; split metrics into stacked small-multiples with aligned time axes.
- **Bar Chart Truncating Y-Axis Zero Baseline**: When a bar chart starts its vertical axis above zero to emphasize small differences, bar lengths visually exaggerate magnitude by orders of magnitude; start bar chart axes at zero or switch to a dot or line plot.
- **Color-Only Chart Encoding Excluding Colorblind Readers**: Distinguishing data series solely by red versus green hues renders charts unreadable for roughly eight percent of male viewers and fails grayscale printouts. Pair colorblind-safe palettes with redundant markers, dash styles, or direct end-of-line series labels.
- **Data Visualization Truncating Bar Chart Y-Axis Baseline**: Starting a bar chart's vertical axis above zero exaggerates minor percentage differences visually because readers compare bar lengths proportionally from the baseline. Always anchor bar charts at zero or switch to dot plots and line charts when narrow delta inspection is intentional.
- **Bar Charts With Truncated Non-Zero Y-Axes**: Starting a bar chart's y-axis above zero visually exaggerates minor differences because bar length encodes magnitude relative to baseline. Anchor bar charts at zero or use a line or dot plot with an explicit axis-break label.
- **Infographic Red-Green Color Vision Deficiency Blindness**: Using red and green as sole distinguishing categorical colors in infographics makes charts indecipherable for colorblind users. Combine colorblind-safe color palettes with distinct line patterns or direct data labels.
- **Infographic Dual-Axis Y-Axis Scale Truncation Distortion**: Plotting trend lines on dual-axis charts with truncated Y-axis baseline scales exaggerates relative metric changes. Start continuous Y-axes at zero baseline or indicate scale breaks prominently.
- Plotting two independent variables on mismatched dual vertical axes encourages viewers to perceive false correlations wherever arbitrary scales cause lines to cross. Split unrelated metrics into aligned small-multiple panels sharing a clean horizontal time axis.
- When a bar chart starts its vertical axis above zero, encoded bar lengths no longer reflect true proportions and exaggerate small gaps; always anchor bar baselines at zero or switch to a dot plot for narrow ranges.
- Cutting the baseline of bar charts above zero exaggerates minor percentage changes because bar lengths imply absolute proportionality. Anchor bar charts at zero or switch to a labeled line chart when showing narrow deltas.
- When charts label axes with bare nouns omitting units or currency codes, stakeholders misread scale magnitudes silently; append explicit units like USD thousands or milliseconds directly into the axis title.
- When multi-series charts park tiny color legends far from plotted lines, readers waste effort matching colors back and forth; label series directly beside the right end of each line whenever space allows.
- When plotting two different units on independent left and right axes, arbitrary scale choices fabricate visual alignment that does not exist; stack two aligned small-multiple charts sharing the same horizontal timeline instead.
- Encoding status or chart series with red and green hues alone drops meaning under color vision deficiency or monochrome print. Pair every hue with a secondary channel such as shape, pattern, dash style, or direct label.
- Starting bar-chart vertical axes above zero exaggerates minor percentage shifts into dramatic visual differences; anchor bar chart baselines at zero and annotate truncated line charts explicitly so magnitude changes remain honest.
- Overlaying two unrelated units on independent Y-axes lets arbitrary axis minimums manufacture fake visual crossovers and exaggerated co-movement. Replace dual-axis plots with stacked small multiples or indexed percent-change charts sharing a common baseline.
- Overlaying two unrelated metrics on independent left and right y-axes lets arbitrary scale stretching force lines to cross anywhere and imply causation that does not exist. Stack separate small-multiple charts sharing a synchronized horizontal time axis or normalize both series to an indexed baseline.
- Pair distinct color hues with redundant direct labels, line dash styles, or marker shapes inside every chart and infographic. Relying strictly on red-versus-green palettes makes critical comparisons unreadable for colorblind viewers.
- Starting a bar chart axis above zero visually inflates tiny percentage differences into dramatic multi-fold gaps because readers judge bar length proportionally. Always anchor bar charts at zero or switch to a dot plot or line chart when showing narrow variation ranges.
- Always start bar chart value axes at zero because viewers compare bar length proportionally rather than reading tick labels closely. Truncating the baseline visually exaggerates trivial percentage shifts and undermines analytical credibility.
- Overlaying two distinct units on independent left and right Y-axes creates misleading intersections purely from arbitrary axis scaling. Stack two aligned small-multiple charts vertically instead.
- Starting vertical bar charts at a non-zero baseline exaggerates tiny differences visually because viewers interpret bar length proportionally from the axis origin. Always anchor bar-chart axes at zero or switch to line plots with clearly marked axis breaks.
- Differentiating adjacent chart series exclusively with red and green hues makes graphs unreadable for color-vision-deficient viewers and grayscale prints; pair colors with distinct dash patterns, markers, or direct inline series labels.
- Anchor every infographic around one dominant focal metric and at most three supporting callouts with generous whitespace. Equal-sized grids of ten competing numbers turn visual summaries into unreadable posters.
- When a pie chart displays more than five slices or near-equal angles, readers cannot judge rankings accurately; switch to a sorted horizontal bar chart with direct value labels.
- Cramming more than five categories into a pie or donut chart forces readers to hunt legend colors and obscures exact rank order. Switch to a sorted horizontal bar chart with direct value labels.
- Charting presets that enable spline interpolation or rolling averages by default conceal sharp operational spikes and dips. Plot raw discrete observations with straight segments and label any smoothing overlay explicitly.
- Auto-generating decimal chart ticks from binary floats creates labels like 0.30000000000000004 or duplicate rounded values that mislead readers on narrow scales. Format axis ticks with fixed decimal precision matched to metric significance and verify step uniqueness.
- When stacked area or bar charts plot cumulative rates or averages across cohorts with unequal sample sizes, larger denominators get masked and headline totals mislead readers; plot raw counts or normalize weights explicitly and annotate `n` per segment.
