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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Uncapped Currency Faucets Without Matching Sinks**: Adding repeatable soft-currency rewards without proportional sinks or daily decay causes exponential balance accumulation among veteran players and devalues marketplace pricing for newcomers. Track net currency velocity per cohort and pair every new faucet with an intentional recurring sink.
- **Client-Side Economy Timers Allowing System Clock Manipulation**: Gating daily rewards, energy refills, or idle crafting timers against the player's local device clock lets users advance system dates to bypass cooldowns and duplicate premium payouts. Authoritatively compute all reward cooldowns and claim timestamps on a synchronized game server clock.
- **Game Economy IAP Receipt Replay Double-Claim**: Validating app store purchase receipts on game client without server-side transaction ID deduplication enables duplicate currency grants. Store consumed transaction IDs in relational database with unique constraint.
- **Vertical Power Creep Monetization Emptying Matchmaking**: Releasing paid seasonal gear with strictly higher combat stats than existing items creates pay-to-win power creep that drives away non-paying players and starves matchmaking queues. Limit monetization to cosmetics or horizontal sidegrades within a fixed power budget.
- **Unbounded Currency Faucets Without Sinks**: Adding repeatable currency faucets without proportional recurring sinks causes player-driven economies to hyperinflate and devalue progression. Pair repeatable rewards with tuned sinks such as repair costs, crafting fees, or marketplace taxes.
- **Virtual Economy With Unbounded Currency Faucets**: When a live game adds repeatable currency rewards without proportional sinks, player balances inflate and auction-house prices spiral out of reach for new players; pair every new faucet with a recurring sink.
- Charging full bundle prices to players who already own several included cosmetics discourages loyal collectors and triggers refund complaints. Prorate bundle prices dynamically based on unowned items or grant equivalent soft-currency rebates automatically upon purchase.
- Introducing repeatable currency faucets without proportional sinks drives steady inflation that prices out newer players; monitor net currency minted minus burned per active cohort weekly and pair end-game faucets with recurring sinks.
- Operating player marketplaces with zero deposit or transaction fee invites automated undercutting loops that clog listings and inflate virtual currency. Add small non-refundable listing fees plus final sale taxes.
- Pair every renewable in-game currency faucet with proportional, appealing currency sinks and monitor net per-player balance velocity weekly. Unchecked faucets accumulate excess wealth across veteran accounts and collapse marketplace pricing for new players.
- Provide transparent drop-rate disclosures and deterministic pity thresholds or direct-purchase alternatives for randomized cosmetic rewards. Unbounded bad-luck streaks frustrate paying players and trigger regulatory scrutiny across regions.
- Allowing limitless oversupply without NPC vendor buyback floors lets common resources collapse to zero value and invalidates crafting loops. Set reasonable vendor floors to stabilize base material worth.
- Adding repeatable reward faucets without proportional recurring currency sinks steadily inflates player wallets and collapses tradeable item prices. Track net faucet-to-sink ratios per cohort and tie recurring maintenance, crafting, or fee sinks to active supply.
- Introducing new daily reward faucets without scaling proportional currency sinks inflates virtual money supply and breaks item pricing. Track net daily faucet-to-sink ratio across every liveops patch.
- Updating buyer and seller inventories in separate writes opens a race window where timed disconnects duplicate currency or items. Wrap every player trade in one atomic server transaction with unique request IDs.
- Limiting core reward earners strictly to rigid daily resets locks busy players out of weekly parity even when they play equal total hours on weekends. Use rolling weekly caps to respect varied schedules.
- Letting players convert discounted vendor bundles directly into auctionable currencies without binding or trade-fee friction creates automated arbitrage loops that drain rare-item pricing. Apply transfer taxes and bind promotional rewards to originating accounts.
- Allowing free player-to-player currency transfers without transaction taxes or new-account cooldowns lets automated bot farms launder exploited gold across fresh accounts; add transfer velocity limits and auction-house sinks.
- Simulate vendor buy-sell loops and crafting conversion ratios automatically before releasing seasonal items or discounts. Unchecked price deltas let players print unlimited currency through repeatable buy-craft-sell arbitrage.
- Relying on pure independent random rolls for rare progression drops leaves an unlucky tail of players stuck repeating content far past expected attempt counts. Add deterministic pity counters or pseudo-random distribution escalation so rare rewards stay bounded and predictable.
- Storing high-inflation virtual currency in signed 32-bit integers causes balances exceeding 2.14 billion to wrap negative or fail transactions. Use 64-bit integers with explicit upper cap checks and atomic balance clamping before crediting rewards.
- When percentage transaction fees or crafting taxes are computed with integer floor truncation on tiny unit quantities, players split bulk trades into single-item sales to pay zero fee; enforce a minimum non-zero fee unit or round fractional fees upward before settling.
- When a live-service reward table hotfix goes out without storing the prior baseline tuning version and transaction timestamp, a misconfigured multiplier cannot be rolled back cleanly or audited for clawbacks. Version every economy table and tag currency grants with the active tuning revision.
- Storing virtual currency balances or percentage multipliers as raw binary floats silently leaks rounding pennies across thousands of micro-transactions. Represent all currencies as exact integer minor units and apply deterministic rounding rules at each step.
- Allowing two-way currency exchanges with round-to-nearest math at small batch sizes lets players repeatedly convert tiny amounts to manufacture free value. Always apply floor rounding in favor of the house on conversions and enforce minimum trade lot sizes.
