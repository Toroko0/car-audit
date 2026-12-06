# Physical World Playbook Router

Routes built-environment, interior layout, public-venue, transit, maintenance, and physical-preparedness plans across 3 subdomains.

| Subdomain | Covers | Router |
| :--- | :--- | :--- |
| **Spaces & Interiors** | Desks, home circulation, storage, acoustics/lighting, kitchens, workshops, micro-living, gardens | `playbooks/physical-world/spaces-and-interiors/_index.md` |
| **Public & Transit** | Retail flow, hospitality ops, crowd safety, offices, classrooms, pop-up booths, commutes, accessibility | `playbooks/physical-world/public-and-transit/_index.md` |
| **Home & Maintenance** | Renovations, preventive schedules, go-bags, off-grid solar, vehicles/roadtrips, pets, winterization, moving | `playbooks/physical-world/home-and-maintenance/_index.md` |

## Cross-Cutting Routing Notes
- Load **1 primary leaf** matching the physical environment under review, plus **1 secondary leaf** when workflows span compliance or construction (e.g., pair a layout plan with `accessible-and-universal-design.md` or `home-renovation-and-contractor-plans.md`).
- If the artifact is an abstract building-agnostic workflow without physical clearances, loads, or spatial bottlenecks, route back to `playbooks/_first-principles-fallback.md`.