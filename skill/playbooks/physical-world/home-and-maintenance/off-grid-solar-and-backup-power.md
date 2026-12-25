---
id: physical-world/home-and-maintenance/off-grid-solar-and-backup-power
pillar: physical-world
subdomain: home-and-maintenance
tags: [solar, battery-backup, inverter, off-grid, electrical-load]
file_types: ["*.csv", "*.xlsx", "*solar*", "*load*"]
risk_domain: life-safety
---

# Domain Playbook: Off-Grid Solar & Backup Power

*Covers: Critical-load Wh budgets, inverter surge vs continuous watts, LiFePO4 battery sizing and cold-temp limits, PV winter solar harvest, transfer switches, and generator backup.*

## Map
- **Scope Boundary**: Sizing and load-budget audit only—never replaces a licensed master electrician, AHJ, or utility interconnect inspector for NEC compliance, transfer switches, or high-voltage wiring.
- **Critical Load Panel / Circuits**: Fridge/freezer, well/sump pump, furnace blower (`not electric heat`), internet/router, medical devices, and select LED lights/outlets.
- **PV Array & Charge Controller**: Panel `Voc`/`Isc` string voltage, MPPT cold-weather `Voc` headroom, roof/ground tilt angle, and shading isolation (`bypass diodes` / microinverters).
- **Battery Bank & BMS**: Chemistry (`LiFePO4` preferred for cycle life/safety), usable depth-of-discharge (`80–90%`), continuous C-rate discharge, and low-temp charge cutoff (`< 0°C`).
- **Inverter & Surge Capacity**: Pure sine wave continuous rating (`W`), 2–3× motor locked-rotor surge rating, idle self-consumption (`tare loss W`), and 120V/240V split-phase needs.
- **Transfer Switch & Grounding**: Interlocked breaker or manual/automatic transfer switch (zero illegal backfeed!), DC fuses/breakers (`Class T` on LiFePO4), and bonding neutrality.

## Simulate
1. **24-Hour Critical-Load Wh Budget (Including Inverter Tare Loss)**:
   - Sum `watts × hours/day` for every backed-up load: e.g., modern fridge (`150 W × 8 hr = 1200 Wh`), router/ONT (`25 W × 24 = 600 Wh`), furnace blower (`500 W × 6 = 3000 Wh`), CPAP (`60 W × 8 = 480 Wh`), LEDs/laptops (`300 Wh`) = `5,580 Wh/day`.
   - Add inverter idle tare + conversion loss (`~12–15%` + `30–60 W × 24 hr = ~1,000 Wh/day`) -> real daily draw = `~7,200 Wh/day` (`7.2 kWh`), NOT `5.5 kWh`!
2. **Inductive Motor Surge & 240V Split-Phase Check**:
   - Well pumps (`1 HP`), sump pumps, and fridge compressors pull `3–5×` running watts for `0.5–2 s` on startup. A `2,000 W` inverter running a `600 W` space heater + fridge trips instantly when the sump pump (`1,800 W` surge) kicks on.
   - Check voltage: well pumps and central AC require `240V` split-phase; a single `120V` portable power station cannot power a hardwired 240V well pump regardless of kWh capacity!
3. **Winter Worst-Month Solar Harvest Math**:
   - Never size PV off July peak sun hours (`6.5 PSH`). Size off December/cloudy autonomy: `1,200 W` of panels in a `2.0 PSH` winter week yields `1200 × 2.0 × 0.78 derating = ~1,870 Wh/day` — only 25% of a `7.2 kWh` daily budget! Verify either `2–3 days` battery autonomy (`~15–20 kWh` usable) OR dual-fuel inverter generator charge input (`30A` charger).
4. **Cold-Temp `Voc` Spike & LiFePO4 Freeze Protection**:
   - Solar panel open-circuit voltage (`Voc`) rises `~0.3%/°C` below `25°C`: at `-20°C` (`45°C` drop), a `135 V` string jumps `+13.5%` to `153 V`, smoking a `150 V` MPPT controller! Always compute `Voc_cold` at record low temperature.
   - Charging `LiFePO4` cells below `0°C` causes permanent lithium plating; verify self-heating batteries or insulated heated enclosure.

## Line-Level & Implementation Checks
- **Load-Table Wh & Surge Arithmetic**: Verify every load row computes `Running_W * Hours_Per_Day`, adds inverter tare/conversion loss (`+15%` + `24 * Idle_W`), and checks `Sum(Peak_Surge_W) <= Inverter_Surge_Rating`.
- **Cold-Temp `Voc` Margin**: Compute `String_Voc_STC * (1 + 0.003 * (25 - Min_Temp_C))`; verify `Voc_cold < MPPT_Max_Input_V` with `>= 10%` headroom.
- **Wire Gauge, Fuse & Transfer Safety**: Check BOM rows for `Class T` DC main fuse on LiFePO4 banks, wire ampacity matching continuous `A`, and an interlocked breaker/transfer switch (flag any `"male-to-male"` backfeed cord).
- **Thermal & CO Placement**: Confirm `LiFePO4` low-temp charge protection (`<0°C`) and generator placement `>= 6 m` downwind from windows/soffits with indoor CO alarms.

## Verification Commands
```bash
# Check solar/load CSVs for formula errors or missing wattage/voltage columns
rg -n "(#REF!|#VALUE!|#DIV/0!|TBD|TODO|backfeed)" *solar* *load* *bom* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*solar*.csv')+glob.glob('*load*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Ignoring inverter idle/tare draw** | Large 5,000 W inverter running 24/7 for 40 W load | Inverter burns `1.2–1.8 kWh/day` idling, draining battery in 3 days with everything "off" |
| **Male-to-male "suicide cord" dryer backfeed** | DIY cord plugged into wall outlet | Energizes utility lines (electrocuting linemen) or dead-shorts split-phase grid return |
| **Sizing PV from STC watts & summer sun** | 400 W portable panel expected to run fridge all winter | Cloudy winter yield drops to 150 Wh/day; food spoils by Day 3 of storm |
| **Charging bare LiFePO4 below 0°C** | Unheated garage/shed battery in January | Internal metallic plating destroys cells permanently or BMS locks out charging |
| **Skipping Class-T / high-AIC DC fuse** | Standard automotive ANL fuse on 48V LiFePO4 | Short circuit delivers >5,000 A; cheap fuse arcs continuously and ignites wiring |
| **Mixing 120V inverter with MWBC shared neutrals** | Multi-wire branch circuits in home panel | Shared neutral carries `2×` current (sum instead of difference), overheating neutral wire |
| **No generator fuel stabilizer / test run** | Gas generator stored 18 months wet | Carburetor gums solid with ethanol varnish; refuses to start during actual blackout |

## Edge Cases
- **Portable Power Station "Solar Input Max Voc" Limit**: Plugging two `24V` panels (`Voc 45 V × 2 = 90 V`) in series into a station rated `60 V max` immediately blows the internal DC-DC board.
- **Modified Sine Wave vs Medical / Variable-Speed Motors**: Cheap modified-sine inverters overheat ECM furnace blowers, CPAP humidifiers, and inductive tool chargers; mandate pure sine wave (`THD < 3%`).
- **Carbon Monoxide & Generator Exhaust Drift**: Running an inverter generator inside an open garage or `< 6 m` from soffit vents/windows pushes lethal CO into living spaces; require `>= 6 m` clear downwind placement + battery CO alarms inside.
- **24-Hour Dual-Fuel Propane Storage**: Propane never gums carburetors and stores indefinitely outdoors (never indoors!), delivering reliable multi-day charge backup when sun disappears for 5+ storm days.

## Personas
- **Suburban Blackout-Resilient Homeowner**: Wants interlocked `30A/50A` generator/battery inlet powering fridge, furnace fan, sump, Wi-Fi, and select outlets safely in `< 5 min`.
- **Vanlife / Overland Traveler**: Needs alternator DC-DC charger (`30–60A`) + roof solar MPPT, vibration-proof Anderson/busbar lugs, and `12V` DC fridge to avoid inverter tare loss.
- **Off-Grid Cabin Owner**: Needs `Voc_cold` MPPT safety margin, self-heating 48V LiFePO4 bank (`>= 3 days` autonomy), and auto-start dual-fuel generator backup.
- **Apartment Renter (Zero Panel Wiring)**: Needs `1–2 kWh` quiet LiFePO4 indoor portable station charged via wall + balcony foldout panels, feeding fridge + router via heavy 12 AWG cords.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always calculate solar string `Voc` at the site's record-low winter temperature (roughly +15% to +20% above STC Voc) before selecting MPPT charge controllers or portable power stations.
- **Backup Generator Backfeeding Without Transfer Switch Interlock**: Connecting a portable generator directly to a home circuit without an approved transfer switch or mechanical interlock risks energizing utility lines during outages and electrocuting lineworkers or destroying the generator on grid restoration. Always install a code-compliant transfer switch or listed interlock kit.
- **Whole-Home Battery Backup Without Critical-Loads Subpanel**: Wiring a residential battery system to the entire main panel without a critical-loads subpanel allows central HVAC or electric dryers to deplete backup reserves within an hour. Isolate refrigeration, lighting, and internet circuits on a dedicated subpanel.
- **Solar Backup Battery Max Depth of Discharge Cell Degradation**: Discharging lithium iron phosphate solar backup batteries below 10 percent state-of-charge during power outages accelerates battery capacity degradation. Configure inverter battery management systems with a 15 percent minimum reserve threshold.
- **Inverter Surge vs Inductive Motor Startup**: When sizing a backup inverter for compressors, pumps, or power tools, verify the peak surge rating for 3x to 6x locked-rotor startup draw rather than continuous running watts; otherwise the inverter trips on startup even under light nominal load.
- **Off-Grid Solar Arrays Sized Without Winter Insolation Margin**: Sizing battery banks and solar panels strictly from annual average sun hours leaves off-grid systems chronically undercharged during cloudy winter weeks. Calculate array wattage and days of autonomy against worst-month solar insolation and include a secondary backup charging source.
- **Backup Power Sizing Ignoring Motor Starting Surge Watts**: When backup battery or generator sizing sums only running wattage of refrigerators and sump pumps without inductive starting surge amps, the inverter trips on startup; size peak inverter output for locked-rotor surge loads.
- Charging lithium iron phosphate backup batteries below freezing without integrated cell heating triggers permanent lithium plating and severe capacity loss. Install battery banks inside temperature-controlled spaces or select heated enclosures with low-temperature charge cutoffs enforced by the BMS.
- Specifying backup inverters strictly from steady-state appliance wattage ignores brief inductive startup surges on refrigerators and sump pumps. Size peak surge rating above simultaneous motor startup loads.
- Feeding a backup generator or inverter into a wall outlet without a certified transfer switch or interlock backfeeds energized power onto utility lines. Route backup loads through an approved transfer switch or dedicated extension cords.
- Leaving untreated gasoline inside a standby generator tank for months gums carburetors and prevents starting during actual outages; add fuel stabilizer, test-run under load quarterly, and rotate stored fuel annually.
- Plugging backup generators or battery inverters directly into wall outlets via illegal double-male cords energizes upstream utility lines and endangers line crews repairing storm outages. Install a code-compliant interlock kit or automatic transfer switch isolating grid feeds completely during backup mode.
- Sizing backup generators or battery inverters solely by running appliance wattage trips overload protection immediately whenever refrigerators, sump pumps, or air compressors draw brief startup surge loads. Size inverter continuous and surge ratings above combined peak motor starts.
- Size off-grid backup batteries and solar arrays for worst-case overcast winter irradiance and surge starting wattage of inductive appliances like refrigerators or sump pumps. Peak noon-sun label ratings leave critical loads dead during storms.
- Operating portable fuel generators inside attached garages, basements, or near open windows allows odorless carbon monoxide to enter living quarters rapidly. Always place generators outdoors at least six meters downwind from openings and install battery-backed CO alarms on every floor.
- Expecting rated nameplate output across dusty dry seasons overlooks fine grime layers that cut daily battery recharge noticeably. Inspect and rinse accessible panel glass periodically when yields dip.
- Model winter solstice sun angles and nearby tree or chimney shadows before finalizing rooftop solar panel placement. Summer overhead clearance misses low winter arcs that shade entire string inverters for months.
- Placing series-wired rooftop solar panels where a single chimney, vent pipe, or winter tree branch casts partial afternoon shadow pulls down output across the entire string disproportionately. Run year-round sun-path shading checks before bolting mounting rails.
- House lithium backup batteries inside temperature-moderated insulated spaces because charging LFP cells below freezing causes permanent internal plating damage. Unheated garages require low-temp cutoff BMS guards or self-heating packs.
- Assuming grid-tied rooftop solar panels automatically power home outlets during neighborhood blackouts leaves households completely dark because safety anti-islanding shuts inverters down; add a dedicated battery backup transfer switch if outage backup is needed.

- Operate portable generators strictly outdoors at least 20 feet from doors, windows, and vents (never inside garages, basements, or sheds even with doors open) and pair them with battery-backed carbon monoxide detectors inside living areas.
- Installing standard AC-rated or low-interrupt breakers on lithium battery banks lets short-circuit fault currents weld contacts shut and start an electrical fire; size a DC-rated high-interrupt fuse as close as possible to the positive battery terminal.
- Factory-default inverter settings may ship at the wrong regional AC frequency, causing motors and transformers to overheat during backup operation. Verify output voltage and frequency configuration against site standards before energizing loads.
- Sizing low-voltage battery-to-inverter cables strictly for ampacity without calculating round-trip voltage drop triggers nuisance inverter shutdowns under heavy load despite healthy battery charge. Size conductors using total positive-plus-negative run length to keep peak voltage drop under three percent.
- Opening the battery breaker while live solar panels remain connected drives open-circuit array voltage straight into the charge controller, destroying regulation stages. Always isolate PV input breakers before disconnecting battery banks and reconnect in reverse order.
- When off-grid solar charge controllers use default short absorption windows on cloudy winter days, lead-acid backup banks repeatedly drop to float before reaching full charge and lose capacity prematurely. Match absorption duration and voltage limits to the battery chemistry sheet and inspect monthly rest voltage.
- Running twelve-volt battery-to-inverter cables across long distances using undersized wire causes excessive voltage drop under heavy loads and forces premature low-voltage shutdowns even with full batteries. Keep DC runs short and size copper gauge for under two percent round-trip drop at peak current.
