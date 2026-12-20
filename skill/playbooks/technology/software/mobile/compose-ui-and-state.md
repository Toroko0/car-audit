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
- **[Baseline Profile Omission Cold-Start Jank]**: Shipping a Compose/Coroutines app without an `androidx.baselineprofile` forces ART to JIT-compile critical UI paths during startup and first scroll -> Generate and bundle `baseline-prof.txt` via `androidx.benchmark:benchmark-macro-junit4`.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[BottomSheetBehavior Callback Leak on DestroyView]**: Calling `BottomSheetBehavior.addBottomSheetCallback()` in a `Fragment` without calling `removeBottomSheetCallback()` in `onDestroyView()` retains destroyed view bindings when the `CoordinatorLayout` outlives the fragment view -> Store the `BottomSheetCallback` reference and call `behavior.removeBottomSheetCallback(callback)` in `onDestroyView()`.
- **[Preview Surface]**: SurfaceProvider is reset on configuration change -> Rebind surface provider inside Compose AndroidView update block
- Use `PreviewView.ImplementationMode.COMPATIBLE` (`TextureView`) instead of `ImplementationMode.PERFORMANCE` (`SurfaceView`) when applying rounded-corner clipping, animations, or `HorizontalPager` transitions to a CameraX preview.
- **[Compose CombinedClickable Accessibility Semantics]**: Using Jetpack Compose's Modifier.combinedClickable to handle onLongClick without defining onLongClickLabel causes accessibility services (like TalkBack) to omit instructions for the long-click action, reducing discoverability -> Always pass a descriptive string to onLongClickLabel to ensure screen readers announce "Double tap and hold to [Label]".
- **[Compose Semantics]**: Custom clickable elements missing Role.Button -> Screen readers announce them incorrectly; always append semantics { role = Role.Button }.
- Add `Modifier.semantics { hideFromAccessibility() }` (or remove the Composable from composition) when hiding elements visually with `Modifier.alpha(0f)`.
- **[Compose AnchoredDraggableState Offset Crash Without Anchors or requireOffset() Guard]**: Calling `AnchoredDraggableState.requireOffset()` before `DraggableAnchors` are populated during layout/measurement throws `IllegalStateException`, and reading `offset` directly in composition causes extra recompositions -> Read `state.requireOffset().roundToInt()` inside the `Modifier.offset { IntOffset(...) }` lambda (deferring reads to layout) and initialize `DraggableAnchors` in `onSizeChanged` or `AnchoredDraggableState` constructor.
- **[Compose `AndroidView` legacy component leak]**: - **Compose `AndroidView` legacy component leak**: Embedding stateful Views (`MapView`, `PlayerView`, `AdView`) in `AndroidView` without `onRelease` leaves native listeners and hardware decoders alive after leaving composition; implement `onRelease = { it.onDestroy() }` to clean up.
- Provide both `onReset` and `onRelease` callbacks when using `AndroidView` inside `LazyColumn` or `LazyRow` so views are reused across scroll recycling and cleaned up on permanent disposal.
- Always provide stable `key` lambdas in `LazyColumn` or `LazyRow` `items(key = ...)` when using `Modifier.animateContentSize()` on item containers.
- **[Compose LazyColumn animateItem Without Stable Keys]**: Using `Modifier.animateItem()` (which replaces deprecated `animateItemPlacement()` in Compose 1.7.0+) inside `LazyColumn` / `LazyRow` without providing a unique, stable `key = { ... }` to `items(...)` causes Compose to track items by index, snapping items instantly instead of animating appearance, disappearance, or reordering -> Always pass a unique, `Bundle`-saveable `key` to `items()` alongside `Modifier.animateItem()`.
- **[Compose `animateScrollToItem` job queue thrashing]**: - **Compose `animateScrollToItem` job queue thrashing**: Triggering `animateScrollToItem()` repeatedly without cancelling the prior scroll job causes conflicting animations and jerky scrolling; cancel the previous scroll `Job` or conflate commands.
- **[Compose `animateScrollToItem` out-of-bounds crash]**: - **Compose `animateScrollToItem` out-of-bounds crash**: Calling `animateScrollToItem(index)` or `scrollToItem(index)` without checking `index in 0 until layoutInfo.totalItemsCount` throws `IndexOutOfBoundsException` when lists are empty or stale; always bounds-check before scrolling.
- **[Compose Autofill Semantics via ContentType and LocalAutofillManager.commit()]**: Compose `TextField`s do not participate in system Autofill or credential saving unless semantic `contentType` is set, and single-screen/in-place login flows may not trigger save prompts without explicit commit -> Annotate fields with `Modifier.semantics { contentType = ContentType.Password }` (or `ContentType.EmailAddress + ContentType.UserName`) and call `LocalAutofillManager.current?.commit()` on form submission.
- **[Compose `awaitPointerEventScope` Nested Gesture Hijack]**: - **Compose `awaitPointerEventScope` Nested Gesture Hijack**: Calling `change.consume()` unconditionally inside `awaitPointerEventScope` blocks parent `HorizontalPager`/`LazyColumn` swipe and scroll gestures -> Consume `PointerInputChange` only after verifying `!change.isConsumed` and exceeding `viewConfiguration.touchSlop`.
- **[Compose basicMarquee WhileFocused Mode Requires Focusable Modifier]**: Setting `Modifier.basicMarquee(animationMode = MarqueeAnimationMode.WhileFocused)` on a `Text` without `.focusable()` or `maxLines = 1` prevents the marquee animation from ever triggering -> Ensure `maxLines = 1` is set and add `.focusable()` (or use `MarqueeAnimationMode.Immediately`) when using `Modifier.basicMarquee()`.
- **[Compose BlendMode.Clear Black Artifact Without CompositingStrategy.Offscreen]**: Using `BlendMode.Clear` or `BlendMode.DstOut` in Compose `Canvas` / `drawWithContent` without `Modifier.graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }` clears pixels all the way to the window buffer, rendering black or corrupting background layers -> Set `compositingStrategy = CompositingStrategy.Offscreen` on the `graphicsLayer` enclosing the blend operation so it composites into an isolated offscreen buffer.
- **[Compose BoxWithConstraints / SubcomposeLayout Scroll Jank in Lazy Lists]**: Using `BoxWithConstraints` or `SubcomposeLayout` inside `LazyColumn` / `LazyRow` items defers child composition to the measurement pass, incurring subcomposition overhead on every recycled or prefetched item and causing scroll jank -> Use `Modifier.fillMaxSize(fraction)`, `Modifier.layout`, or `LayoutModifierNode` for constraint-based sizing, and reserve `BoxWithConstraints` strictly for structural tree branching.
- Invoke `bringIntoViewRequester.bringIntoView()` inside a `LaunchedEffect` (or after layout/attachment) rather than synchronously during composition or before the target Composable is attached.
- **[Compose `bringIntoViewRequester` Uncomposed Item Failure]**: Calling `bringIntoViewRequester.bringIntoView()` on an off-screen `LazyColumn`/`LazyRow` item silently does nothing because uncomposed items have no layout node -> Call `lazyListState.animateScrollToItem(index)` first to compose the item, then invoke `bringIntoView()`.
- Wrap `scrollState.canScrollForward` and `scrollState.canScrollBackward` reads in `remember { derivedStateOf { ... } }` when driving UI state in Compose.
- Add `Modifier.semantics { text = AnnotatedString(...) }` to custom text-rendering Composables that draw text via `Canvas.drawText` instead of `Text` or `BasicText`.
- **[Compose `Canvas` OpenGL texture limit crash]**: - **Compose `Canvas` OpenGL texture limit crash**: Drawing onto a Compose `Canvas`/`drawBehind` larger than the GPU max texture size (`4096x4096` / `8192x8192`) throws `IllegalArgumentException` or crashes OpenGL; tile/chunk drawing to the visible viewport with `clipRect`.
- **[Compose `clearFocus` Detached Node Crash]**: Calling `focusManager.clearFocus()` inside an async callback or after state changes remove the target composable throws `IllegalStateException` on the UI thread -> Invoke `clearFocus()` synchronously before removing the node, or guard against detached focus state.
- Use `LocalIndication.current` or a custom `Indication` instead of `indication = null` on `Modifier.clickable()` so touch, keyboard, and D-pad users retain visual feedback.
- Pass an explicit `role` (such as `Role.Button`, `Role.Tab`, or `Role.Switch`) to `Modifier.clickable(role = ...)` on custom interactive Composables.
- **[Compose Overflowing Child Content Not Clipped Without Modifier.clipToBounds()]**: Compose layouts do not clip overflowing child drawing or translated/animated elements to their parent bounds by default, causing visual bleed outside containers -> Apply `Modifier.clipToBounds()` for rectangular bounds clipping (or `Modifier.graphicsLayer { clip = true; shape = ... }` when combining clipping with `alpha`, `scale`, or `shadowElevation`).
- **[Compose Compiler 2.0 stability blindness]**: - **Compose Compiler 2.0 stability blindness**: Migrating to Kotlin 2.0 `composeCompiler` without a `stabilityConfigurationFile` treats external types (`java.time.*`, `kotlinx.collections.immutable.*`) as unstable and disables skipping; configure `stabilityConfigurationFile` in `composeCompiler { }`.
- **[Compose Compiler Cross-Module Unstable Poisoning]**: Passing DTOs from pure Kotlin domain/data modules without the Compose compiler enabled causes Compose to treat them as unstable and skip strong-skipping optimizations -> Declare those packages in `compose-stability.conf` via `composeCompiler { stabilityConfigurationFile = ... }`.
- **[Compose Compiler Metrics Build Gate]**: Unconditionally setting `reportsDestination` and `metricsDestination` in `composeCompiler` slows builds and bloats CI artifacts; gate compiler reports behind an on-demand Gradle property.
- **[Compose `composed {}` modifier allocation churn]**: - **Compose `composed {}` modifier allocation churn**: Using legacy `Modifier.composed { remember { ... } }` inside `LazyColumn` items allocates a new state context per item on every recomposition; migrate to `Modifier.Node` (`ModifierNodeElement`).
- **[Compose Crossfade Content Key Reuse]**: Animating between states with identical UI structures in `Crossfade`/`AnimatedContent` reuses stale `remember` state across transitions; provide an explicit `contentKey` or wrap in `key(targetState) { ... }`.
- Pass `contentDescription = null` (rather than `contentDescription = ""`) on decorative `Icon` or `Image` Composables.
- **[Compose Derived State Infinite Loop Hazard]**: Improper handling of compose-derived-state-infinite-loop configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for compose-derived-state-infinite-loop.
- **[derivedStateOf Dependency]**: Missing state reads inside derivedStateOf body breaks invalidation -> Ensure the state object is actively read inside the derived block
- **[Compose derivedStateOf Without remember or With Snapshot Key]**: Calling `derivedStateOf { ... }` without wrapping it in `remember { ... }` allocates a new derived state object on every recomposition, while passing the read snapshot state as a `remember(key)` parameter defeats threshold filtering and triggers redundant recompositions -> Always wrap `derivedStateOf` in a keyless `remember { derivedStateOf { ... } }` so Compose tracks internal state reads automatically and only recomposes downstream consumers when the derived output changes.
- Handle back presses inside Compose `Dialog` via `onDismissRequest` with `DialogProperties(dismissOnBackPress = true)` rather than placing a `BackHandler` inside the `Dialog` content.
- **[Compose Dialog Fullscreen Insets Ignoring]**: Setting `usePlatformDefaultWidth = false` on a Compose `Dialog` makes it full-screen but ignores system window insets, causing content to overlap the status/navigation bars -> Use `Modifier.windowInsetsPadding` or a custom `Window` with `DialogProperties(decorFitsSystemWindows = false)`.
- **[Compose `Dialog` `usePlatformDefaultWidth` bounds clip]**: - **Compose `Dialog` `usePlatformDefaultWidth` bounds clip**: Leaving `DialogProperties(usePlatformDefaultWidth = true)` (default) restricts Compose `Dialog` width to ~400dp on tablets and foldables; set `usePlatformDefaultWidth = false` and control width via `Modifier.fillMaxWidth(...)`.
- **[Compose Modifier.draggable Offset Recomposition via rememberDraggableState]**: Reading a `rememberDraggableState`-updated offset directly in `Modifier.offset(x = ...)` triggers full recomposition on every drag frame -> Defer the read to the layout phase using `Modifier.offset { IntOffset(offsetX.roundToInt(), 0) }` alongside `rememberDraggableState { delta -> offsetX += delta }`.
- **[Compose Per-Frame Path / Brush Allocation in drawBehind vs drawWithCache]**: Allocating `Path`, `Brush.linearGradient`, or `ShaderBrush` inside `Modifier.drawBehind` or `Modifier.drawWithContent` re-allocates objects on every animation frame, causing GC churn and jank -> Use `Modifier.drawWithCache { val brush = ...; onDrawBehind { ... } }` so size/density-dependent graphics objects are cached until layout bounds change.
- Pass `MenuAnchorType.PrimaryEditable` for editable dropdown text fields or `MenuAnchorType.PrimaryNotEditable` for read-only pickers to `menuAnchor(type, enabled)` in Compose Material 3 `ExposedDropdownMenuBox`.
- **[Compose Focus Properties Trapping]**: Relying on default 2D spatial focus routing in nested Compose TV/tablet/foldable layouts traps D-Pad/Tab focus; define explicit routes with `Modifier.focusProperties { ... }` or `Modifier.focusGroup()`.
- **[Compose FocusRequester.requestFocus() IllegalStateException Before Attachment]**: Calling `focusRequester.requestFocus()` directly during composition, when the target composable is hidden (`if (visible)`), or when `Modifier.focusRequester()` is placed after `.focusable()`, throws `IllegalStateException: FocusRequester is not initialized` -> Place `Modifier.focusRequester(focusRequester)` before `.focusable()`, and invoke `requestFocus()` inside `LaunchedEffect` or an event callback only when the node is attached.
- **[cameraDistance Rotation]**: Default cameraDistance during 3D rotation causes extreme perspective distortion -> Increase cameraDistance in graphicsLayer before rotatingX/Y
- **[graphicsLayer Alpha]**: Animating alpha with multiple children causes overlapping transparency rendering -> Apply graphicsLayer { alpha = x } on the parent container
- Use `Modifier.offset { IntOffset(...) }` instead of `Modifier.graphicsLayer { translationX/Y = ... }` when layout, touch, or parent `Modifier.clip()` bounds must move with the translated Composable.
- **[Compose heterogeneous `LazyColumn` thrashing]**: - **Compose heterogeneous `LazyColumn` thrashing**: Omitting `contentType = { it.type }` in mixed-item `LazyColumn` or `LazyVerticalGrid` lists prevents node reuse across differing layouts and causes scroll jank; always pass `contentType`.
- **[Compose `ImeAction.Done` ghost keyboard]**: - **Compose `ImeAction.Done` ghost keyboard**: Setting `KeyboardOptions(imeAction = ImeAction.Done)` on a `TextField` clears focus without hiding the software keyboard; call `LocalSoftwareKeyboardController.current?.hide()` inside `KeyboardActions(onDone = { ... })`.

