---
id: technology/software/mobile/compose-ui-and-state
pillar: technology
subdomain: mobile
tags: ["compose", "android", "kotlin", "ui", "state"]
file_types: ["*.kt"]
---
# Domain Playbook: Jetpack Compose UI & State

*Covers: Compose layouts, recomposition, state hoisting, modifiers, semantics, and animations.*

## Map
- Identify composables holding mutable state, side-effect blocks, and lazy list/grid containers.

## Simulate
- Trace recomposition triggers, configuration changes, and rapid scroll/gesture sequences.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unstable lazy keys | Duplicate or index-based keys | Lost state or crash |
| State write in composition | Backwards write during layout | Infinite recomposition loop |

## Edge Cases
- Verify `rememberSaveable` payload sizes stay well below Binder IPC limits.

## Personas
- **Low-End Device User**: Notices dropped frames and jank during list scrolling and animations.

## Line-Level & Implementation Checks
- Check `Modifier` ordering (`clickable`, `padding`, `graphicsLayer`) and `LaunchedEffect` keys.

## Verification Commands
```bash
./gradlew lintDebug testDebugUnitTest
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Compose `awaitPointerEventScope` Nested Gesture Hijack**: Calling `change.consume()` unconditionally inside `awaitPointerEventScope` blocks parent `HorizontalPager`/`LazyColumn` swipe and scroll gestures -> Consume `PointerInputChange` only after verifying `!change.isConsumed` and exceeding `viewConfiguration.touchSlop`.
- **Baseline Profile Omission Cold-Start Jank**: Shipping a Compose/Coroutines app without an `androidx.baselineprofile` forces ART to JIT-compile critical UI paths during startup and first scroll -> Generate and bundle `baseline-prof.txt` via `androidx.benchmark:benchmark-macro-junit4`.
- **Compose `clearFocus` Detached Node Crash**: Calling `focusManager.clearFocus()` inside an async callback or after state changes remove the target composable throws `IllegalStateException` on the UI thread -> Invoke `clearFocus()` synchronously before removing the node, or guard against detached focus state.
- **AGSL RuntimeShader Per-Frame Allocation**: Allocating `RuntimeShader` or `ShaderBrush` inside Compose `drawWithContent`/`Canvas` triggers per-frame shader recompilation jank and crashes below API 33; `remember` the `RuntimeShader`, update only uniforms, and gate on `TIRAMISU`.
- **Compose LiveLiterals Release Build Bloat**: Forcing `liveLiteralsEnabled = true` or `sourceInformation = true` in release builds bloats APK DEX size and embeds developer file/line paths; gate them on `BuildConfig.DEBUG` or let AGP manage per build type.
- **Compose Modifier.blur API 31 Gate**: Applying `Modifier.blur()` unconditionally on API < 31 silently renders an unblurred UI because `RenderEffect` requires API 31+; gate behind `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` with a scrim/alpha fallback.
- **Compose LazyColumn Duplicate Key Crash**: Providing identical keys to `items(key = { it.id })` in a `LazyColumn` or `LazyRow` throws an `IllegalArgumentException` instead of silently updating -> Ensure data stability and uniqueness in the list passed to Lazy components, or combine the ID with the list index if IDs are not guaranteed to be unique.
- **Compose TextField Cursor State Reset**: Passing a raw `String` to `TextField` while updating it asynchronously can cause cursor jumping or state reset -> Use `TextFieldValue` to explicitly manage the selection/cursor state along with the text content.
- **Compose Focus**: Navigating away from a text input screen without invoking `LocalSoftwareKeyboardController.current?.hide()` -> Leaves the soft keyboard active over the destination screen; invoke hide on submit or exit.
- **Compose touch target shrinkage**: Chaining `Modifier.clickable` before `Modifier.padding` binds the hit area only to the inner content, shrinking targets below the 48dp accessibility minimum; apply `padding` before `clickable` so padding expands the touch target.
- Collecting a Flow in Compose using collectAsState without lifecycle awareness can cause background resource leaks. Fix: Use collectAsStateWithLifecycle() to safely suspend collection when the UI is not visible.
- **Compose `Dialog` `usePlatformDefaultWidth` bounds clip**: Leaving `DialogProperties(usePlatformDefaultWidth = true)` (default) restricts Compose `Dialog` width to ~400dp on tablets and foldables; set `usePlatformDefaultWidth = false` and control width via `Modifier.fillMaxWidth(...)`.
