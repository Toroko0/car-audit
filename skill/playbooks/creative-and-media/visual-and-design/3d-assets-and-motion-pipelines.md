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
| Hardcoded Absolute Texture Paths | `C:\path\to\project\Desktop\wood.png` in scene file | Farm nodes or teammates render pink missing-texture errors |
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
- When exporting rigged or physics-enabled 3D assets with unapplied non-uniform scale, downstream engines distort normals, animations, and colliders; freeze transforms and apply scale to 1 before export.
- Exporting modeled geometry with flipped polygon normals causes back-face culling to render invisible holes inside game engines; enable face-orientation overlay checks and recalculate normals outward prior to export.
- Exporting meshes with inverted face winding looks fine in two-sided authoring viewports yet renders see-through inside backface-culled real-time engines. Recalculate outward normals and inspect with backface culling enabled.
- Exporting meshes from authoring tools with mismatched unit scales forces manual rescaling and breaks rigging or lighting falloff downstream. Standardize meters and apply scale transforms before export.
- Assigning arbitrary UV texture resolutions across neighboring meshes wastes VRAM on background props while hero objects look soft up close. Standardize target texel density per meter across asset packs.
- Exporting meshes with unapplied non-uniform scale or mismatched centimeter-vs-meter unit conventions causes physics colliders, rigging bones, and lighting rigs to misbehave upon import. Apply transforms to unity scale and enforce a single documented scene unit standard before every DCC export.
- Exporting rigged or animated 3D meshes with non-uniform unapplied object scale causes skewed child joints and broken physics colliders inside target engines; apply all scale and rotation transforms before skinning and export.
- Exporting meshes or skeletal rigs offset from world origin makes snapping, orbiting, and physics colliders behave unpredictably downstream. Zero pivot transforms to floor center before final export.
- Exporting rigged 3D meshes with non-uniform unapplied object scale transforms produces skewed bone rotations and mismatched collision bounds inside real-time game engines. Freeze and apply transforms uniformly before binding armatures or exporting interchange files.
- Freeze and apply object scale, rotation, and pivot origin transforms before exporting 3D meshes or handing assets to rigging and game-engine teams. Non-uniform unapplied scale distorts animations, normal shading, and collision bounds downstream.
- When scattering un-decimated closeup assets across distant backgrounds, vertex load stalls real-time scenes with zero visual payoff; generate simplified LOD meshes for background instances before assembly.
- Exporting meshes after negative-scale mirroring without recalculating face normals flips polygon winding inward so backface-culled game engines render holes across walls or characters. Enable face-orientation overlays and recalculate outward normals before exporting FBX or glTF assets.
- Baking character animations at 30 fps while importing them into a 60 fps compositor timeline without explicit retiming produces jittery playback or halved clip durations. Standardize project frame rate across modeling, rigging, and rendering stages before export.
- When meshes contain interior stray faces, inverted normals, or unmerged seam vertices, texture bakers and 3D slicers produce dark blotches; run manifold cleanup and recalculate normals outward before export.
- When unrelated faces share overlapping UV space on a baked texture atlas, shadows and decals overwrite each other across surfaces; pack unique non-overlapping UV islands with texel padding before baking.
- When exporting 3D props with world-space origins left far from the mesh base, objects float or orbit erratically when placed in scenes; center the pivot at the logical floor contact or hinge before export.
- Approve low-resolution playblast animatics covering full timing, camera cuts, and pacing before starting expensive final lighting or path-traced renders. Polishing final frames before locking editorial cuts wastes hours of compute on discarded shots.
- Shipping raw high-poly sculpting meshes directly into interactive web viewers stalls mobile GPUs and spikes bundle download size. Decimate geometry, bake normal maps, and compress textures before publish.
- Standardize one consistent project frame rate (such as 24, 30, or 60 fps) before importing screen recordings, B-roll, or rendered 3D shots into editing timelines. Mixing mismatched frame rates introduces stuttered motion judder on final export.
- When a motion pipeline pulls stock models, fonts, or shaders from local libraries without recording commercial license scope, client deliverables can ship restricted assets that trigger takedown notices. Attach a license metadata manifest to every imported asset and block unlicensed items during final packaging.
- Updating project color management settings partway through rendering causes early and late frames to shift hue inconsistently. Lock a single color profile per shot sequence and re-render all frames from frame one if altered.
- Exporting non-color data textures such as roughness and metallic maps with the default sRGB color profile silently shifts lighting response and breaks material parity across engines. Explicitly tag data textures as linear non-color before baking or packaging exports.
- Pairing a tiny near-clip distance with a huge far-clip plane exhausts depth-buffer precision across distant geometry, causing visible surface flickering and shadow acne. Tighten both camera clipping bounds to match the actual scene scale.
