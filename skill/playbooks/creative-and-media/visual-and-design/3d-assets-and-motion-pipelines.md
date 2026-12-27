---
id: creative-and-media/visual-and-design/3d-assets-and-motion-pipelines
pillar: creative-and-media
subdomain: visual-and-design
tags: [3d, motion-graphics, pipeline, rendering, optimization]
file_types: ["*.glb", "*.gltf", "*.fbx", "*.usd", "*.usdz", "*.blend", "*.aep"]
---
# Domain Playbook: 3D Assets and Motion Pipelines

*Covers: Real-time/game 3D assets, product renders, motion graphics packages, rigging, and render farm budgets.*

## Map
- **Target Engine & Scale Standards**: Real-world unit scale (1 unit = 1m/1cm), up-axis (`Y-up` vs. `Z-up`), and target FPS (`24/30/60`).
- **Topology & LOD Budgets**: Triangle caps per asset tier (hero vs. prop), clean quad deformation loops, and LOD0-LOD3 chains.
- **UV, Texel Density & PBR Spec**: Texel density (`px/cm`), non-overlapping lightmap UVs, and metallic/roughness channel packing.
- **Color Management Pipeline**: Explicit working space (`ACEScg` vs. `Linear sRGB`) and display transform rules.
- **Render Budget & Naming Hygiene**: Per-frame render time ceiling, layer/AOV splits, and relative asset path discipline.

## Simulate
1. **Render-Time & Budget Math**: Multiply `Total Frames * Avg Frame Render Time / Available Nodes`. Example: 900 frames (30s @ 30fps) at 4 min/frame = 60 GPU-hours. Verify farm capacity and deadline leave >= 25% buffer for re-renders.
2. **Round-Trip Import & Scale Smoke Test**: Export a greybox rigged/static test asset early through the exact target pipeline (`DCC -> FBX/USD/glTF -> Target Engine/Compositor`). Verify scale, pivot origin, normal orientation, and animation FPS before detailing 20 assets.
3. **Texel Density & VRAM Audit**: Measure texture memory footprint at target resolution (`4K RGBA ~ 64-85 MB` uncompressed in VRAM). Cap hero props and pack Roughness/Metalness/AO into RGB channels to fit target GPU memory ceiling.
4. **Deformation & Silhouette Stress Test**: Pose rigged characters/machinery at extreme joint angles (full crouch, 120-degree bend) and inspect in silhouette; verify zero gimbal lock, clipping, or collapsed elbow/knee topology.
5. **30% Render / Scope Cut Simulation**: Identify which volumetric fog passes, caustics, or secondary background assets can drop to baked cards or matte layers to slash render time by 30% without hurting hero readability.

## Line-Level & Implementation Checks
- **Transform & Scale Freeze Check**: Inspect mesh/rig roots for non-identity transforms (`scale != 1.0`, unapplied rotation) and verify unit scale matches target engine (`1m` vs `1cm`).
- **Hardcoded Absolute Texture Path Sweep**: Scan `.gltf`/`.usd`/scene manifests for `C:\`, `/Users/`, or `/home/` paths instead of relative `./textures/` URIs.
- **Triangle & Draw-Call Budget per LOD**: Verify `LOD0..LOD3` triangle counts, material slot counts, and KTX2/Draco payload size (`< 5-10 MB` for web/AR `glTF`/`USDZ`).
- **UV Overlap & Normal Orientation**: Check lightmap UV islands for overlaps or zero-area faces and verify outward-facing normals (no inverted backfaces).
- **AOV & Color-Space Tagging**: Confirm render output specs explicitly set `ACEScg`/`Linear sRGB` working space and include `Cryptomatte`/Z-Depth passes for compositing.

## Verification Commands
```bash
# Validate glTF/GLB assets with Khronos glTF-Validator
gltf_validator -r assets/*.glb assets/*.gltf

# Check USD/USDZ asset compliance (OpenUSD)
usdchecker assets/hero.usdz

# Scan ASCII glTF/USDA/scene manifests for hardcoded local user paths
rg -n 'C:\\ 2>/dev/null |/Users/|/home/' assets/*.gltf assets/*.usda || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Unbounded Render Settings | High bounce GI + 4K volumetrics on deadline eve | 45-min/frame render misses client delivery by days |
| Scale & Axis Mismatch | Assets modeled in cm imported into meter engine | Characters spawn 100x giant or rotated 90 degrees |
| Hardcoded Absolute Texture Paths | `C:\Users\Artist\Desktop\wood.png` in scene file | Farm nodes or teammates render pink missing-texture errors |
| High-Poly Unbaked Game Asset | 400k-tri sculpt exported raw to WebGL/mobile | Viewport drops to 4 FPS; mobile browser crashes |
| Bake-Free Motion Comp | Beauty pass rendered flat without Cryptomatte/AOVs | Tiny color tweak forces full 12-hour 3D re-render |
| Dirty Rig / Unfrozen Transforms | Non-zero scale/rotation left on mesh roots | Skinning explodes or animation retargeting breaks |

## Edge Cases
- **WebGL / AR / E-Commerce 3D (`glTF/USDZ`)**: Keep total payload `< 5-10 MB` with Draco/KTX2 compression and baked AO; avoid alpha-blended transparency sorting bugs on overlapping glass layers.
- **Motion Graphics Broadcast Templates (MOGRT/After Effects)**: Lock responsive time-stretching on intro/outro keyframes and clamp dynamic text boxes so editors swapping long headlines don't overlap lower-thirds.
- **Physics / Cloth / Fluid Sims**: Cache simulations to Alembic/VDB *before* network rendering so different farm machines never compute divergent random seeds across adjacent frames.

## Personas
- **Technical Artist / Pipeline TD**: Audits naming conventions, relative paths, unit scale, and shader budgets.
- **Compositor / Motion Editor**: Demands clean AOVs (Diffuse, Specular, Z-Depth, Cryptomatte) and 16/32-bit EXRs.
- **Real-Time Engine Integrator**: Enforces draw-call caps, clean LODs, and zero-error `glTF/FBX` imports.
- **Producer / Client**: Guards render-farm cost ceilings and late-stage revision turnaround time.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Baking character animations at 30 fps while importing them into a 60 fps compositor timeline without explicit retiming produces jittery playback or halved clip durations. Standardize project frame rate across modeling, rigging, and rendering stages before export.
- Exporting meshes from authoring tools with mismatched unit scales forces manual rescaling and breaks rigging or lighting falloff downstream. Standardize meters and apply scale transforms before export.
- Standardize one consistent project frame rate (such as 24, 30, or 60 fps) before importing screen recordings, B-roll, or rendered 3D shots into editing timelines. Mixing mismatched frame rates introduces stuttered motion judder on final export.
- Pairing a tiny near-clip distance with a huge far-clip plane exhausts depth-buffer precision across distant geometry, causing visible surface flickering and shadow acne. Tighten both camera clipping bounds to match the actual scene scale.
- Exporting non-color data textures such as roughness and metallic maps with the default sRGB color profile silently shifts lighting response and breaks material parity across engines. Explicitly tag data textures as linear non-color before baking or packaging exports.
- Exporting meshes with unapplied non-uniform scale or mismatched centimeter-vs-meter unit conventions causes physics colliders, rigging bones, and lighting rigs to misbehave upon import. Apply transforms to unity scale and enforce a single documented scene unit standard before every DCC export.
- When scattering un-decimated closeup assets across distant backgrounds, vertex load stalls real-time scenes with zero visual payoff; generate simplified LOD meshes for background instances before assembly.
- Updating project color management settings partway through rendering causes early and late frames to shift hue inconsistently. Lock a single color profile per shot sequence and re-render all frames from frame one if altered.
- When unrelated faces share overlapping UV space on a baked texture atlas, shadows and decals overwrite each other across surfaces; pack unique non-overlapping UV islands with texel padding before baking.
- When meshes contain interior stray faces, inverted normals, or unmerged seam vertices, texture bakers and 3D slicers produce dark blotches; run manifold cleanup and recalculate normals outward before export.
