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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always render a 1-frame-every-10th-frame ("step-10") preview pass across the full shot before launching final frames; it catches flickering GI, popping sims, and camera clipping at 10% of the cost.
- **3D Asset Exports With Unapplied Scale Breaking Rig Deformation**: Exporting meshes with non-uniform object scale transforms into game engines or animation rigs skews bone rotations, collision shapes, and normal shading unexpectedly. Apply scale and rotation transforms to unit identity before skinning, UV unwrapping, or glTF/FBX export.
- **3D Asset Exported With Non-Unit Scale and Offset Pivot**: When 3D models export to real-time engines with unapplied transforms or world-offset pivots, physics colliders distort and rotation animations orbit off-center; freeze scale to 1.0 and snap pivots to the base center before export.
- **Exporting 3D Meshes With Unapplied Scale Transforms**: Exporting 3D assets to glTF or FBX with unapplied non-uniform object scale or rotation transforms distorts rigged animations and physics colliders in game engines. Freeze and apply all object transforms before skinning or export.
- **3D Model Normal Map Green Channel Inversion Artifact**: Importing DirectX normal maps into OpenGL real-time render engines flips Y-axis lighting and inverts surface detail shading. Invert normal map green Y channels when exporting assets between DirectX and OpenGL pipelines.
- Exporting tiny background props with 4K uncompressed PBR texture sets saturates GPU VRAM rapidly and stalls real-time frame rates on mobile or web targets. Size texture resolutions proportionally to on-screen pixel density and apply mipmapped block compression formats.
- Rendering animation clips at mismatched decimal frame rates before compositing into integer-rate timelines produces uneven frame duplication and visible stutter during camera pans. Standardize one project-wide timebase across modeling, rendering, and editing tools prior to batch renders.

