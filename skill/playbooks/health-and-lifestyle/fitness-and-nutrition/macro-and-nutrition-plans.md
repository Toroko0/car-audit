---
id: health-and-lifestyle/fitness-and-nutrition/macro-and-nutrition-plans
pillar: health-and-lifestyle
subdomain: fitness-and-nutrition
tags: [nutrition, macros, calories, protein, hydration]
file_types: ["*.csv", "*.xlsx", "*macro*", "*nutrition*", "*meal*"]
risk_domain: medical
---
# Domain Playbook: Macro & Nutrition Plans

*Covers: Energy balance targets, macronutrient distribution, fiber/micronutrient floors, hydration/electrolytes, dining-out buffers, and medical/eating-disorder safety gates.*

## Map
Audit nutrition and macro plans structurally for math accuracy, physiological sustainability, and lifestyle fit—never diagnose medical conditions or treat eating disorders:
- **Energy Target & Rate of Change**: Map estimated maintenance (TDEE) to surplus/deficit size and expected weekly bodyweight trend (accounting for normal water/glycogen noise).
- **Macro & Micronutrient Floors**: Check protein (g/kg), essential dietary fat floor, carbohydrate support for training output, and daily fiber/produce diversity.
- **Meal Timing & Satiety Architecture**: Verify meal frequency, pre/post-training fueling, and protein/fiber spacing align with work shifts and hunger peaks.
- **Social, Travel & Adherence Flexibility**: Audit whether weekend dining, family meals, or travel have calorie/macro flexibility rules instead of rigid all-or-nothing perfection.
- **Clinical & Safety Boundaries**: Screen for dangerously steep deficits, extreme food-group elimination without medical indication, or disordered-eating warning signs requiring registered dietitian or physician care.

## Simulate
Run quantitative energy, macro, and adherence math checks:
- **Calorie-to-Macro Cross-Check**: Compute `(Protein_g * 4) + (Carbs_g * 4) + (Fat_g * 9) + (Alcohol_g * 7)` and verify it equals stated daily calories within +/-25 kcal.
- **Safe Rate & Minimum Floor Audit**: Verify fat-loss deficits stay around 10–25% below maintenance (~0.25–0.75% bodyweight/week), dietary fat stays >= 0.6–0.7 g/kg for hormone health, protein hits ~1.6–2.2 g/kg for active targets (or adjusted for lean mass), and fiber hits ~14 g per 1,000 kcal.
- **Weekend Surplus Spillover Math**: Test a 5-day weekday deficit (-400 kcal/day = -2,000 kcal) against 2 unplanned weekend restaurant days (+1,100 kcal/day = +2,200 kcal)—confirm weekly average, not just Monday–Friday targets, matches the goal.
- **Hydration & Electrolyte Check**: Verify baseline fluid (~30–35 mL/kg + sweat losses) and sodium/potassium scaling on heavy sweat or low-carb transitions.
- **Scale-Noise & Adjustment Lag**: Require a 14-day rolling weight average before cutting calories further so normal menstrual, sodium, or carb-refeed water swings do not trigger knee-jerk drops.

## Line-Level & Implementation Checks
- **Macro-to-Calorie Arithmetic**: For every day/meal row, verify `4*P + 4*C + 9*F` matches the stated `kcal` column within `±25 kcal` (daily) or `±10 kcal` (per meal).
- **Raw vs. Cooked Weight Consistency**: Check ingredient lines for mixed raw/cooked conventions (e.g., raw rice vs. cooked chicken breast without conversion factor); lock one explicit convention across the sheet.
- **Daily Protein, Fat & Fiber Floors**: Verify summed daily protein (`>= 1.4–2.2 g/kg` active target), fat (`>= 0.6 g/kg`), and fiber (`>= 14 g / 1,000 kcal`) never dip below physiological floors.
- **Weekly Energy Average Check**: Sum all 7 day rows (including refeed/weekend days) and divide by `7`; flag plans where 2 untracked weekend days erase the 5-day deficit.

## Verification Commands
```bash
# Check macro/nutrition CSVs for formula errors, missing values, or calorie-macro mismatches
rg -n "(#REF!|#VALUE!|#DIV/0!|NaN|TBD)" *macro* *nutrition* *meal* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*macro*.csv')+glob.glob('*nutrition*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Macro Math Mismatch | Calories say 1,800; macros sum to 2,150 | Silent 2,450 kcal/week surplus stalls fat loss despite "perfect" tracking |
| Crash 1,000-kcal Deficit | Steep cut paired with 6x/week intense training | Lean-mass loss, hormonal disruption, sleep crash, and binge rebound |
| Weekday Saint / Weekend Wipeout | Rigid 1,500 kcal Mon–Fri; untracked Sat–Sun | Weekly energy average sits at maintenance or surplus; zero progress |
| Sub-Floor Protein & Fiber | High-fat/snack plan with 60 g protein, 10 g fiber | Constant hunger, GI constipation, and poor training recovery |
| Zero-Margin Tracking Burden | Weighing every gram of lettuce and spice indefinitely | Decision fatigue leads to complete tracking abandonment by Week 3 |
| Unsupervised Medical Restriction | Eliminating major food groups without labs/MD | Micronutrient deficiencies (iron, B12, calcium, D) and fatigue |

## Edge Cases
- **Chronic Conditions & Medications**: Diabetes/insulin therapy, kidney disease, pregnancy/lactation, GI disorders, or eating-disorder history require immediate physician or Registered Dietitian oversight—halt aggressive macro/fasting edits.
- **Shift Work & Night Eating**: Inverted schedules shift circadian glucose tolerance; anchor daily intake to waking hours rather than midnight-to-midnight calendar resets.
- **High-Calorie Hardgainer / Endurance Athlete**: Reaching 3,500–4,500 kcal/day strictly on ultra-high-fiber whole foods causes GI fullness before energy needs are met; include energy-dense liquids/refined peri-workout carbs.
- **Restaurant & Untracked Meals**: Require visual portion heuristics (palm protein, cupped carb, thumb fat) or a 15–20% restaurant oil buffer when dining out.

## Personas
- **All-or-Nothing Dieter**: Eats 1,400 kcal until one cookie triggers a 3,000-kcal "ruined day" spiral; breaks plans without weekly averaging.
- **Macro-Blind Foodie**: Logs dry weight vs. cooked weight inconsistently and forgets cooking oils (+250 kcal/day hidden error).
- **High-Output Endurance Athlete**: Copies a sedentary keto/low-carb template onto 12 hours/week of running and crashes mid-build.
- **Frequent Business Traveler**: Eats 40% of meals at airports and client dinners; breaks kitchen-scale-only plans.
- **Scale-Obsessed Tracker**: Panics at a +1.2 kg morning jump after salty sushi and slashes another 300 kcal unnecessarily.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Raw vs. Cooked Weight Drift**: Mixing raw and cooked entries for meat/rice creates 25–40% macro errors; plans must lock one convention (prefer raw/dry for prep or consistently cooked entries).
- **Diet-Break & Refeed Gate**: Prolonged deficits (>8–12 weeks) benefit from planned 1–2 week maintenance phases rather than endlessly compounding calorie cuts into metabolic adaptation.
- **Macronutrient Rounding Discrepancy**: Calculate daily caloric totals from raw gram macronutrients before applying rounding rules to prevent cumulative rounding discrepancies.
- **Fat Loss Caloric Deficit Lean Mass Degradation**: Cutting daily caloric intake by over 30 percent below total daily energy expenditure accelerates lean muscle mass loss. Limit caloric deficits to 15-20 percent and maintain high daily protein intake.
- **Untracked Cooking Oils Stalling Calorie Deficits**: Estimating calorie-dense cooking oils, dressings, and nut butters by eye instead of weighing them adds hundreds of untracked kilocalories per day and stalls fat-loss phases. Weigh energy-dense fats with a digital food scale.
- **Caloric Deficit Plan Without Minimum Protein Floor**: When a fat-loss diet cuts total calories sharply without setting a daily protein floor and resistance stimulus, lean muscle mass drops alongside fat; anchor protein intake per kilogram of target body weight.
- **Hydration Plan Drinking Plain Water Without Electrolytes**: When prolonged heat training or sauna sessions replace heavy sweat loss with large volumes of plain water alone, sodium dilution causes cramping and headaches; pair fluid intake with balanced sodium and electrolytes.
- **Macro Targets Set From Raw Label Calories Ignoring Fiber**: Tracking aggressive calorie deficits solely with processed meal-replacement macros without setting minimum fiber, micronutrient, and hydration floors triggers early satiety loss and gastrointestinal fatigue. Anchor nutrition plans with whole-food fiber and protein minimums before optimizing secondary ratios.
- **Nutrition Plan Raw vs Cooked Food Weight Macro Skew**: When calculating daily macronutrient targets from raw food weight database entries, logging cooked food weights without applying hydration adjustment factors causes significant calorie tracking errors; explicitly specify raw versus cooked state in nutrition logging guidelines.
- Logging weighed meats and grains carefully while omitting tablespoons of olive oil, dressings, or sauces poured freehand hides hundreds of uncounted calories daily and stalls body-composition progress. Measure liquid fats and calorie-dense condiments with a spoon or digital scale during tracking phases.
- Switching abruptly to ultra-clean whole-food diets while training heavily in hot weather strips dietary sodium drastically and triggers dizziness, headaches, and cramping despite high plain-water intake. Pair water consumption with targeted electrolyte sodium replacement around sweaty sessions.
- Lowering calories indiscriminately across protein, carbs, and fats during weight loss weakens satiety and erodes lean strength retention. Hold daily protein steady while trimming surplus carbs and fats.
- When heading straight into morning or afternoon workouts dry, early dehydration raises perceived effort sharply before mid-session sips catch up; drink a steady glass of water 30 to 60 minutes ahead of training.
- Maintain an adequate minimum daily dietary fat floor alongside protein and calorie goals rather than cutting fats near zero during fat-loss phases. Extreme low-fat restriction impairs fat-soluble vitamin absorption and hormone production over multi-week cuts.
- When meal tracking watches only protein and total calories, low-fiber food choices erode fullness and make nutrition plans tough to sustain; set a simple daily fiber floor alongside core macros.
- Optimizing strictly for headline macronutrient grams allows ultra-processed meal plans to hit targets while missing daily fiber and fluid baselines. Add minimum fiber and hydration floors beside macro goals.
- Tracking exclusively calories and protein-carb-fat totals allows highly refined meal plans to hit macro targets while falling far short on dietary fiber and micronutrients, causing digestive sluggishness and energy dips. Include minimum daily fiber and produce servings alongside macro targets.
- Pair elevated protein goals with an explicit daily dietary fiber floor of roughly 25 to 35 grams from vegetables, legumes, berries, or whole grains alongside adequate water. Focusing exclusively on protein crowds out digestive balance.
- Weighing cooked staples and logging them under raw nutrition database entries introduces large systematic calorie and protein errors. Standardize whether each meal entry uses raw or cooked weight consistently.
- When strict weekday nutrition tracking stops on Friday night, unlogged restaurant meals and drinks erase the cumulative weekly deficit; budget flexible weekend calories into the seven-day average rather than aiming for perfection only Monday through Friday.
- Logging dining-out entrees under lean homemade database entries misses generous butter, sauces, and frying oils added in commercial kitchens. Apply a conservative calorie buffer when eating unmeasured restaurant meals.
- Hold daily protein intake steady or slightly higher during caloric deficits while pulling reductions mainly from excess carbohydrates or fats. Cutting all macros proportionally accelerates lean muscle loss and increases hunger.
- When heavy sweaters hydrate long hot workouts with plain water alone, low sodium causes lightheadedness and muscle cramps; add measured electrolytes to fluids for sessions exceeding 60 minutes in heat.
- Account for poured cooking oils, dressings, sauces, and sweetened beverages when logging daily energy intake during targeted nutrition phases. Unmeasured condiments easily add hundreds of unlogged calories daily.
- Hitting daily protein targets almost exclusively in one heavy dinner leaves earlier meals under-dosed and increases evening cravings; spread protein evenly across three to four daily meals for steadier satiety and muscle synthesis.
- Tracking solid meals meticulously while omitting sweetened coffees, smoothies, and cooking oils undercounts daily energy intake by hundreds of calories; weigh poured oils and log caloric beverages alongside solid meals.
- Raising daily fiber intake abruptly without matching water increases causes digestive cramping that drives dieters back to old habits. Step fiber up gradually by five grams per week alongside fluid intake.
- Recording plates accurately while skipping sweetened lattes, recovery juices, and smoothies adds substantial untracked energy with minimal fullness. Log every calorie-containing drink alongside meals.
- When eating nearly all daily protein at dinner, morning hunger spikes and recovery distribution suffers; spread protein evenly across three or four anchor meals starting with breakfast.
- Weighing cooked grains or meats while selecting raw database entries (or vice versa) skews tracked calorie totals sharply because cooking shifts water weight dramatically. Standardize food logging exclusively to either raw or cooked entries matching the actual weighing state.
- Cutting total daily calories drastically while letting protein intake drop accelerates lean muscle loss, flattens training performance, and intensifies rebound hunger. Maintain a moderate sustainable deficit paired with high protein intake around 1.6 to 2.2 grams per kilogram of target body weight.
- Pouring olive oil, nut butter, or dressings straight from bottles into pans easily adds hundreds of untracked calories daily and explains stalled fat-loss plateaus despite clean ingredient choices. Measure calorie-dense fats briefly with spoons or a kitchen scale to calibrate portion intuition.

