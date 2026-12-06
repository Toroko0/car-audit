---
id: technology/games-and-interactive/game-economy-and-balancing
pillar: technology
subdomain: games-and-interactive
tags: [game-economy, balancing, faucets-sinks, inflation, progression-math]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
