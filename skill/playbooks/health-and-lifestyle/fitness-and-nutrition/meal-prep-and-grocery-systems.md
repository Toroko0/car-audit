---
id: health-and-lifestyle/fitness-and-nutrition/meal-prep-and-grocery-systems
pillar: health-and-lifestyle
subdomain: fitness-and-nutrition
tags: [meal-prep, grocery, batch-cooking, food-safety, budget]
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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Component Prep Over Identical Boxes**: Prepping 2 proteins, 2 starches, 2 roasted veg, and 3 distinct sauces beats 10 identical boxes—preventing palate fatigue while keeping assembly under 4 minutes.
- **Two-Anchor Weekly Cadence**: Splitting prep into a 60-minute Sunday batch + a 30-minute Wednesday refresh keeps every cooked protein inside a safe 3–4 day fridge window.
