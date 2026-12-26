# Creative and Media Playbook Router

Routes creative production, storytelling, visual design, audio-video, and publishing artifacts to subdomain routers.

| Subdomain | Scope | Router Path |
| :--- | :--- | :--- |
| Narrative & Worldbuilding | Fiction plots, characters, lore, scripts, webnovels, IF, nonfiction books | `playbooks/creative-and-media/narrative-and-worldbuilding/_index.md` |
| Visual & Design | Brand systems, slide decks, wireframes, charts, print, shoots, 3D/motion | `playbooks/creative-and-media/visual-and-design/_index.md` |
| Audio & Video | YouTube scripts, short-form hooks, podcasts, livestreams, music, mixing | `playbooks/creative-and-media/audio-and-video/_index.md` |
| Publishing | Newsletters, devrel blogs, book launches, sponsorships, portfolios, L10n | `playbooks/creative-and-media/publishing/_index.md` |

## Cross-Cutting Routing Notes
- Load **1 primary leaf** matching the media format, plus **1 secondary leaf** when production spans physical spaces, live events, or game engines:
  - Pair `live-streams-and-broadcast-setups.md` with `playbooks/operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events.md` for event ops; pair `interactive-fiction-and-branching.md` with `playbooks/technology/games-and-interactive/` for engine/state-machine implementation; pair `audio-and-video/` leaves with `playbooks/physical-world/spaces-and-interiors/studios-acoustics-and-lighting.md` for room acoustics and lighting.
- If the artifact is an early brainstorm without format constraints, distribution channels, or production specs, route back to `playbooks/_first-principles-fallback.md`.
