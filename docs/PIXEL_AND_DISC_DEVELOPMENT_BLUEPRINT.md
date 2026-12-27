# Pixel & Disc — Development Blueprint

**Product:** Pixel & Disc  
**Core promise:** Build your store. Build your legacy.  
**Genre:** Third-person open-world story + CD, music, movie and gaming retail simulation  
**Setting:** Fictional Hyderabad-inspired neighbourhood and city  
**Targets:** Mobile browser first-class, desktop browser supported  
**Current engine:** Three.js 0.170 + Vite + Rapier 0.17  
**Status:** Prototype baseline. This document is a delivery plan, not a claim that the phases are already implemented.

## 1. Product pillars

1. **The shop is the centre of the game.** The player restores and operates a physical CD, movie, music and gaming store. Every major system should feed into store identity, customers, stock, revenue, reputation or expansion.
2. **The city gives the shop context.** Explore the neighbourhood, meet people, discover suppliers and customers, and unlock opportunities.
3. **Story creates purpose.** Main missions and side stories give meaning to business decisions and character relationships.
4. **A living business simulation.** Stock, pricing, demand, customer satisfaction, cash flow, rent, wages, supplier terms and competition must interact consistently.
5. **Mobile and PC share one game.** Touch controls and desktop input must be first-class, with scalable quality settings.

## 2. Technology decisions

| Area | Selected approach | Reason / constraint |
|---|---|---|
| Runtime / 3D | Three.js | Already implemented; supports the current browser build and mobile deployment. |
| Build | Vite | Existing source/build/publish pipeline. |
| Physics | Rapier | Already integrated for character collision and movement; extend for props/vehicles only when needed. |
| Rendering effects | postprocessing | Already present; use selectively to protect mobile frame time. |
| Character assets | Blender + glTF/GLB | Author and validate rigs, materials, LODs and animation clips in a repeatable pipeline. |
| Rigging | UniRig as an optional offline assist | Never trust automatic rigging without skeleton and deformation validation. |
| Animation | Same-skeleton clips first; retarget only with explicit rest-pose conversion and visual tests | Prevents repeating the current broken idle-retarget workflow. |
| Automated testing | Playwright | Browser smoke tests, mission-flow tests, screenshot capture and console/network error checks. |
| Audio | Web Audio initially; Tone.js only if adaptive sequencing materially helps | Avoid adding a dependency before an audio design exists. |
| Particles | Native Three.js first; three.quarks only if GPU particle needs justify it | Keep bundle and mobile GPU load controlled. |
| 3D asset generation | Prefer Blender and permissively licensed assets; local Hunyuan3D only after hardware/runtime assessment | No paid credits or unverified commercial licences by default. |
| UI framework | Keep DOM HUD for now | React Three Fiber/Drei would require a deliberate React migration and provide no immediate benefit to this existing vanilla Three.js project. |
| Alternative engines | Do not migrate to Unity, Godot, Bevy, PlayCanvas or Babylon.js in this production branch | Engine migration would discard working browser foundations and delay gameplay. Reconsider only if a measured technical blocker appears. |
| Agent / MCP workflow | Use available GitHub and browser automation integrations; add local MCP bridges only when the environment can actually run and secure them | A repository link is not an installed or connected tool. |

## 3. Current baseline audit (from the repository source)

### Present in source
- Three.js scene, camera, lighting, fog, shadows and postprocessing.
- Procedurally assembled Hyderabad-inspired street/shop environment in `preview/src/city.js`.
- Store interior with shelves, display tables, posters, lighting and a front door.
- Rapier character controller with a fallback movement path.
- Touch joystick, interaction button, touch camera look and keyboard movement.
- Intro cinematic, first-day mission sequence and Uncle Ravi dialogue.
- A hosted protagonist GLB with walk/run clips and a cloned second skinned instance for Uncle Ravi.
- A simple HUD showing Day 01 and ₹5,000.

### Known gaps that block calling this a complete game
- The current Uncle Ravi character is cloned from the protagonist rig, not a genuinely distinct character asset.
- The idle retarget path has already produced an incorrect pose. It must be replaced with a compatible clip or correctly validated retarget, not patched with arbitrary bone rotations.
- The mission after the Uncle Ravi conversation only changes the task text; it does not yet implement a complete stock-restocking interaction.
- The HUD cash value is static markup; it is not yet backed by a complete economy/state model.
- No complete product catalogue, stock purchasing, pricing, checkout, sales ledger, customer demand or supplier loop is present in the reviewed game flow.
- No complete save/load system or tested progression persistence is present in the reviewed flow.
- City dressing exists, but a full living-city simulation (pedestrian schedules, traffic behaviour, shops, activities and streaming) is not established by the reviewed source.
- The intro and one mission sequence are not equivalent to a full chapter campaign.

## 4. Delivery phases and acceptance gates

### Phase 0 — Production foundation
- Establish a clean source-of-truth build and deploy pipeline.
- Record asset provenance, licences, attribution requirements and file sizes.
- Add automated checks for syntax, build output, runtime errors and broken asset requests.
- Add device profiles: low, medium and high; default conservatively on mobile.
- Define save schema and migration versioning before persistent progression is added.

**Exit gate:** reproducible build; no uncaught startup errors; deployment artifact matches tested source; licence register complete for shipped assets.

### Phase 1 — Character and animation foundation
- Select a final protagonist model with a verified commercial-use licence.
- Acquire or author a separate Uncle Ravi model with a distinct silhouette, face, clothing and rig.
- Standardise skeleton naming/rest pose and animation import conventions.
- Implement idle, walk, run, turn, stop, interact, talk and shopkeeper idle/talk.
- Use same-rig clips where possible. Retarget only with source/target rest-pose matrices, hierarchy mapping and bone-axis validation.
- Add LODs, texture budgets and mobile material limits.

**Exit gate:** captured visual proof of every core animation on both characters; no raised-arm/rest-pose defects; no animation snapping during blend; mobile and desktop frame-time test.

### Phase 2 — First complete playable chapter
- Finish the shop exterior/interior, door states, counter, shelves and interactable objects.
- Implement the full first-day mission chain: arrive, enter, meet Uncle Ravi, inspect the shop, clean/prepare, restock, open the shop and serve the first customer.
- Add dialogue state, mission state and objective markers as data-driven systems.
- Add checkpointing and restart/continue behaviour.

**Exit gate:** a new player can complete Chapter 01 from title screen to first sale without developer tools or manual state resets.

### Phase 3 — Business simulation
- Product catalogue: music CDs, movie discs, retro games, console games, accessories and collectibles.
- Inventory with quantity, purchase cost, selling price, condition and category.
- Supplier ordering, delivery delay, minimum order and payment terms.
- Shelf/display capacity and stock placement.
- Customer profiles, needs, budgets, patience, purchase decisions and satisfaction.
- Checkout, receipts, sales history, cash balance, expenses, rent and profit.
- Price elasticity, demand, reputation and repeat customers.
- Upgrade loop: storage, displays, lighting, signage, security and shop size.

**Exit gate:** every sale is backed by stock and a transaction; cash/inventory reconcile; player can make a profit or loss through understandable decisions; save/load preserves all business state.

### Phase 4 — City and exploration
- Build neighbourhood blocks as modular, optimised chunks.
- Add pedestrians with simple schedules, navigation and interaction.
- Add traffic with deterministic lanes/avoidance before advanced vehicle physics.
- Add supplier locations, markets, repair shops, food stops and story locations.
- Add day/night and weather as gameplay-aware systems, not just visual effects.
- Add map, waypoints, fast travel only if appropriate to the story.

**Exit gate:** city exploration works on mobile at the target performance budget; NPCs and traffic do not overwhelm CPU/GPU; mission locations and shop access remain reliable.

### Phase 5 — Story, progression and expansion
- Chapter and side-mission framework.
- Character relationship and reputation state.
- Competitor shops, price competition and local events.
- New districts and business opportunities.
- Player customisation and unlockable possessions.
- Branch stores or new product categories only after the core shop loop is fun.

**Exit gate:** chapter progression, choices and unlocks persist correctly; new content reuses stable mission/economy systems rather than hard-coded one-offs.

### Phase 6 — Production polish and release
- Audio mix: ambience, footsteps, shop interactions, customer voices/barks, UI feedback and original music.
- Accessibility: text size, subtitles, contrast, remappable desktop controls and touch sensitivity.
- Performance: asset compression, texture budgets, LOD, instancing, culling, dynamic resolution/quality settings.
- QA matrix across iOS Safari, Android Chrome and desktop Chromium/Firefox where supported.
- Privacy, save-data handling, attribution and licence audit.
- Release packaging, versioning, crash/error reporting and rollback plan.

**Exit gate:** release candidate passes the device matrix, no critical progression blockers, no unresolved licence issues and all core gameplay loops are complete.

## 5. Engineering rules

- No claim of completion without a reproducible test or visual evidence.
- No animation fix based only on guessed Euler rotations. Inspect the skeleton, rest pose and rendered result.
- No asset ships without a source URL, licence status, attribution requirement and optimisation record.
- No new engine/framework is adopted without a measured reason and migration plan.
- No feature is called implemented when it is only a UI label, placeholder or mission-text change.
- Keep gameplay state separate from DOM presentation and rendering code as systems grow.
- Prefer small, reviewable commits on feature branches. Do not force-push or rewrite the production branch.
- Every gameplay phase gets automated regression tests and a manual device checklist.

## 6. Immediate implementation order

1. Finish the Pixel & Disc brand rename on the source branch.
2. Stabilise the character pipeline and replace the invalid idle retarget.
3. Separate Uncle Ravi into a distinct licensed character asset.
4. Implement mission objectives and interactables as data-driven state.
5. Build the first real stock, checkout and customer sale loop.
6. Add save/load and transaction consistency.
7. Expand the city and content only after the core loop is playable and tested.

**Important:** The phases above are fully specified as a production plan. They are not represented as completed implementation. Each phase must pass its exit gate before it is marked done.
