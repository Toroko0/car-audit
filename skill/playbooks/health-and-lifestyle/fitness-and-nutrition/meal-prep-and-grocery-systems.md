---
id: health-and-lifestyle/fitness-and-nutrition/meal-prep-and-grocery-systems
pillar: health-and-lifestyle
subdomain: fitness-and-nutrition
tags: [meal-prep, grocery, batch-cooking, food-safety, budget]
file_types: ["*.csv", "*.md", "*meal*", "*grocery*", "*prep*"]
---
# Domain Playbook: Meal Prep & Grocery Systems

*Covers: Weekly meal planning, grocery list architecture, batch-cooking workflows, shelf-life/food-safety limits, budget control, and low-energy fallback meals.*

## Map
Audit meal-prep and grocery systems as end-to-end kitchen supply chains:
- **Inventory & Menu Coupling**: Check whether weekly menus reuse shared base ingredients (proteins, grains, sauces, produce) or require 30 single-use items.
- **Prep Workflow & Parallelism**: Map oven/stovetop/chopper sequencing, sink/counter space, and total active vs. passive cooking minutes.
- **Cold-Chain, Spoilage & Food Safety**: Verify cooling, container counts, fridge/freezer capacities, and 3–4 day cooked-food shelf-life limits.
- **Macro & Household Alignment**: Check portion scalability across household members with different calorie/allergen needs without cooking three separate dinners.
- **Low-Energy & Travel Fallbacks**: Ensure 5-minute backup meals exist for late workdays when planned cooking fails.

## Simulate
Run quantitative time, spoilage, capacity, and cost checks on a full weekly cycle:
- **Active Prep Time & Kitchen Bottleneck Math**: Sum active chopping, cooking, and cleanup minutes; flag Sunday marathons >120–150 active minutes or plans requiring two simultaneous oven temperatures.
- **Fridge Shelf-Life & Spoilage Audit**: Trace Day 1 through Day 7—any cooked meat/seafood sitting unfrozen past Day 3–4 or delicate greens dressed on Day 1 must move to mid-week mini-prep or freezer portions.
- **Container & Fridge Volume Check**: Count total portions vs. matching leak-proof containers and shelf space (`N_meals * container_footprint`); flag missing freezer-safe labels/dates.
- **Per-Serving Cost & Waste Ratio**: Divide total cart cost by actual consumed meals; flag recipes leaving >30% leftover perishable herbs/specialty sauces unused.
- **Exhausted-Wednesday Stress Test**: Simulate arriving home at 8:00 PM with zero willpower—verify a zero-prep protein+carb+veg fallback exists in pantry/freezer to prevent expensive takeout spirals.

## Line-Level & Implementation Checks
- **Ingredient-to-Grocery Reconciliation**: Cross-check every recipe ingredient and unit (`g`, `oz`, `cup`) against the grocery list; flag missing items, duplicate entries, or unscaled pack sizes.
- **Shelf-Life & Day-Offset Check**: Every cooked protein/seafood meal row must have `Consume_Day - Prep_Day <= 4` (or be explicitly tagged `FREEZE_DAY_1`); flag Day 5–7 unfrozen poultry/fish.
- **Oven/Burner Contention Check**: Inspect parallel prep steps for conflicting oven temperatures (e.g., `180 C` vs `230 C` simultaneously) or >4 simultaneous burners.
- **Allergen & Cooling-Step Presence**: Verify bulk soups/stews include shallow-portion cooling before sealing and allergen-safe prep order when mixed diets share a kitchen.

## Verification Commands
```bash
# Check grocery/meal CSVs for missing quantities/units or unresolved placeholders
rg -n "(TBD|TODO|PLACEHOLDER|#REF!|#VALUE!)" *meal* *grocery* *prep* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*meal*.csv')+glob.glob('*grocery*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Pinterest Recipe Overload | 5 unrelated gourmet recipes/week | 40+ ingredients, $180 waste, 4-hour Sunday burnout by Week 2 |
| Day-5 Mystery Meat | Cooking 7 days of chicken/fish on Sunday | Food safety risk and taste fatigue trigger Thursday takeout |
| Modular-Zero Monotony | 10 identical dry chicken-rice Tupperware | Palate exhaustion causes plan abandonment mid-week |
| Unbudgeted Cleanup Load | 6 pots, blender, and sheet pans used at once | Sink overflow derails weeknight cooking before dinner starts |
| Missing Pantry Floor | Zero frozen veg, canned beans, or quick eggs | One missed grocery run forces 3 days of restaurant spending |
| Store-First Planning | Shopping hungry without checking fridge/pantry | Duplicate spices/oils bought while core proteins are forgotten |

## Edge Cases
- **Allergen & Cross-Contact Households**: Shared cutting boards, toasters, or bulk bins require dedicated prep order and labeled allergen-safe zones.
- **Power Outage / Commute Delay**: Cold packs or insulated bags are mandatory if lunches sit >2 hours unrefrigerated during commutes or job sites.
- **Food-Safety Cooling Lag**: Sealing steaming-hot bulk stews in deep containers traps heat in the bacterial danger zone (4–60 C); portion shallowly before sealing.
- **Seasonal Price Spikes**: Fixed produce/protein lists without seasonal or frozen swaps blow budgets during off-season inflation.

## Personas
- **Solo Apartment Cook (Tiny Fridge/Freezer)**: Has 1 mini-freezer shelf and 2 burners; breaks bulk 14-meal batch plans.
- **8:00 PM Exhausted Commuter**: Zero energy for 40-minute weeknight chopping; needs pre-portioned or 5-minute assembly meals.
- **Mixed-Diet Household**: One high-protein lifter, one vegetarian/low-FODMAP partner; tests modular base + add-on architecture.
- **Budget-Constrained Student**: Needs <$60–80/week protein density without losing micronutrients.
- **Texture/Leftover Averse Eater**: Refuses reheated soggy vegetables or Day-3 fish; requires component prep over pre-assembled boxes.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Cool cooked batch-prep meals in shallow containers and refrigerate at 40 F or below within 2 hours (1 hour above 90 F ambient), then consume or freeze within 3 to 4 days; sitting in the 40-140 F danger zone accelerates rapid bacterial growth.
- Thawing frozen chicken or beef loosely on warm counters leaves outer surfaces in unsafe temperature zones for hours while centers stay frozen. Move proteins to the refrigerator bottom shelf 24 hours ahead.
- Switching abruptly from restaurant food to completely unsalted home-cooked meal prep while exercising heavily drops sodium below recovery needs. Season meals moderately to match daily sweat losses.
- **Component Prep Over Identical Boxes**: Prepping 2 proteins, 2 starches, 2 roasted veg, and 3 distinct sauces beats 10 identical boxes—preventing palate fatigue while keeping assembly under 4 minutes.
- **Two-Anchor Weekly Cadence**: Splitting prep into a 60-minute Sunday batch + a 30-minute Wednesday refresh keeps every cooked protein inside a safe 3–4 day fridge window.
- Pouring cooking oils, dressings, and nut butters visually instead of weighing container tare silently adds substantial untracked calories across weekly prep. Weigh calorie-dense liquids on a digital scale.
- Shopping from an unsorted recipe list causes repeated backtracking through aisles, lengthening errands and increasing skipped items. Group weekly lists by store zone such as produce, cold dairy, and dry goods.
- Filling batch-cooked soups or broths to the brim before freezing causes liquid expansion to crack glass jars or burst plastic lids at zero degrees Celsius. Leave at least two centimeters of vertical headspace in every freezer container and cool contents before sealing.
- Leaving deep pots of cooked rice, stew, or poultry on kitchen counters to cool slowly for hours lets bacteria multiply across the temperature danger zone before refrigeration. Divide hot batches into shallow containers and chill promptly within safe time limits.
- Packing identical low-carb lunches for both sedentary desk days and intense long-run training days leaves athletes under-fueled during recovery windows; pair base protein preps with scalable carb sides matched to daily workload.
