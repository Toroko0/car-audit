---
id: technology/games-and-interactive/game-economy-and-balancing
pillar: technology
subdomain: games-and-interactive
tags: [game-economy, balancing, faucets-sinks, inflation, progression-math]
file_types: ["*.json", "*.xlsx"]
---
# Domain Playbook: Game Economy and Balancing

*Covers: Faucet-vs-sink conservation math, inflation control, dominant-strategy elimination, RNG pity timers, and monetization fairness.*

## Map
- **Currency & Resource Ledger**: List every hard, soft, and social currency, conversion paths, caps, and tradeability (soulbound vs player-traded).
- **Faucet Inventory (Sources)**: Map quest rewards, match drops, daily logins, crafting salvage, and real-money packs per active hour.
- **Sink Inventory (Drains)**: Map repairs, consumables, upgrades, auction taxes, cosmetics, and seasonal resets per active hour.
- **Combat & Meta Balance Matrix**: Trace unit/weapon/card cost vs DPS/HP/utility curves and rock-paper-scissors counter triangles.
- **RNG & Pity Mechanics**: Document drop tables, pseudo-random distribution (PRD), duplicate protection, and bad-luck pity counters.

## Simulate
- **Faucet-vs-Sink Steady-State Math**: Compute `Net_Flow = Sum(Faucets/hr) - Sum(Sinks/hr)` for casual (3h/wk), core (15h/wk), and hardcore (45h/wk) cohorts; flag `Net_Flow > +20%` over 6 months without wealth sinks as runaway hyperinflation.
- **Dominant-Strategy / Infinite-Loop Hunt**: Check crafting/vendor buy-sell ratios (`sell_price * craft_yield < raw_input_cost`) and ability cooldown/mana loops; verify zero infinite positive feedback loops (`gain >= cost`).
- **Time-to-Earn (TTE) & Pay-to-Win Audit**: Compute hours required for F2P vs spender to reach competitive parity; if F2P TTE exceeds 150h or paid power yields > 15% win-rate gap, flag pay-to-win churn risk.
- **Drop-Table Tail Pity Check**: For `p = 1%` drop with no pity, `0.99^300 = 4.9%` of players still get 0 drops after 300 tries; verify hard/soft pity cap bounds worst-case tail at `<= 2-3x` expected attempts.
- **Market Tax & Arbitrage Test**: On player-to-player markets, simulate 1,000 automated arbitrage cycles; auction house tax (e.g., 5-15%) must exceed flip margin noise.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Faucets without proportional sinks | Endgame players accumulate 100M gold with nothing to spend on | Player market hyperinflates; new players priced out completely |
| Crafting/salvage positive loop | Crafted item salvages/sells for more mats than recipe cost | Macro bots generate infinite currency overnight |
| Unbounded multiplicative stacking | "+20% dmg" stacks multiplicatively across 8 slots (`1.2^8 = 4.3x`) | Breaks boss HP math and forces extreme power creep |
| Pure RNG without pity cap | 1-in-100 drop with zero bad-luck protection | Bottom 5% unlucky cohort quits in fury while paying/grinding |
| Strict dominant meta build | One weapon/hero beats 95% of matchups with low skill floor | Stale mirror matches; 85% of roster ignored |
| Shared soft/hard currency leak | Gold buys premium items or real money buys ranked power directly | Bot farming explodes or F2P base abandons competitive integrity |

## Edge Cases
- **Legacy hoarding before economy patch**: Announcing a currency sink or nerf 2 weeks early lets veterans stockpile/dump market before patch lands.
- **Integer overflow / negative gold exploit**: Buying `2,147,483,648` cheap arrows overflows signed 32-bit total cost into negative gold gain.
- **Cross-region pricing arbitrage**: Purchasing premium bundles in low-PPP region and gifting/trading items to high-PPP servers.
- **Bot-friendly deterministic node farm**: Static high-value resource spawn with zero anti-bot friction destroys raw material prices.

## Personas
- **Infinite-Loop Arbitrageur**: Multiplies buy price, craft yield, vendor sell price, and mana refunds looking for `output > input`.
- **Unlucky 1st-Percentile Grinder**: Runs 400 attempts on a 1% drop to test whether pity caps actually prevent despair.
- **Spreadsheet Theorycrafter**: Stacks every multiplicative buff to break damage caps and prove 1 build dominates all alternatives.
- **Gold-Selling Botter**: Farms low-effort faucets 24/7 to test inflation sinks and trade restrictions.

## Line-Level & Implementation Checks
- **Crafting & salvage conservation**: Check every recipe row in economy tables/scripts satisfies `salvage_value < sum(input_costs)` and `vendor_sell < vendor_buy` so no arbitrage loop exists.
- **64-bit / checked integer currency math**: Verify currency additions/multiplications use `int64` / checked arithmetic (`checked_add`, `BigInt`) and reject negative quantities (`qty > 0`) before multiplying `qty * unit_price`.
- **Pity counter persistence & bounds**: Confirm drop-table code increments `pity_counter` atomically on miss, resets to `0` on hit, and guarantees `p == 1.0` at `pity_counter >= pity_cap`.
- **Stacking formula caps**: Verify buff/modifier aggregators clamp multiplicative stacks or use additive diminishing returns rather than unbounded `pow(1 + bonus, n)`.

## Verification Commands
- `pytest -q tests/economy/` — runs faucet-vs-sink steady-state, salvage-arbitrage, and overflow unit tests.
- `python3 -c "import json, glob; [json.load(open(f)) for f in glob.glob('data/**/*.json', recursive=True)]"` — validates economy/drop-table JSON syntax.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- When percentage transaction fees or crafting taxes are computed with integer floor truncation on tiny unit quantities, players split bulk trades into single-item sales to pay zero fee; enforce a minimum non-zero fee unit or round fractional fees upward before settling.
- Allowing two-way currency exchanges with round-to-nearest math at small batch sizes lets players repeatedly convert tiny amounts to manufacture free value. Always apply floor rounding in favor of the house on conversions and enforce minimum trade lot sizes.
- Storing virtual currency balances or percentage multipliers as raw binary floats silently leaks rounding pennies across thousands of micro-transactions. Represent all currencies as exact integer minor units and apply deterministic rounding rules at each step.
- Provide transparent drop-rate disclosures and deterministic pity thresholds or direct-purchase alternatives for randomized cosmetic rewards. Unbounded bad-luck streaks frustrate paying players and trigger regulatory scrutiny across regions.
- **Client-Side Economy Timers Allowing System Clock Manipulation**: Gating daily rewards, energy refills, or idle crafting timers against the player's local device clock lets users advance system dates to bypass cooldowns and duplicate premium payouts. Authoritatively compute all reward cooldowns and claim timestamps on a synchronized game server clock.
- Relying on pure independent random rolls for rare progression drops leaves an unlucky tail of players stuck repeating content far past expected attempt counts. Add deterministic pity counters or pseudo-random distribution escalation so rare rewards stay bounded and predictable.
- Pair every renewable in-game currency faucet with proportional, appealing currency sinks and monitor net per-player balance velocity weekly. Unchecked faucets accumulate excess wealth across veteran accounts and collapse marketplace pricing for new players.
- Updating buyer and seller inventories in separate writes opens a race window where timed disconnects duplicate currency or items. Wrap every player trade in one atomic server transaction with unique request IDs.
- Limiting core reward earners strictly to rigid daily resets locks busy players out of weekly parity even when they play equal total hours on weekends. Use rolling weekly caps to respect varied schedules.
- Charging full bundle prices to players who already own several included cosmetics discourages loyal collectors and triggers refund complaints. Prorate bundle prices dynamically based on unowned items or grant equivalent soft-currency rebates automatically upon purchase.
