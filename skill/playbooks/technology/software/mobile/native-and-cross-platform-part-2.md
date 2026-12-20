---
id: technology/software/mobile/native-and-cross-platform-part-2
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Native And Cross Platform (Part 2)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
./gradlew lintDebug testDebugUnitTest
```

## Learned Edge Cases
- **[`bindService` connection leak]**: - **`bindService` connection leak**: Calling `bindService(..., BIND_AUTO_CREATE)` without symmetric `unbindService()` in `onStop()`/`onDestroy()` throws `ActivityHasLeakedServiceConnection` and leaks the bound service; pair `bindService()` in `onStart()` with `unbindService()` in `onStop()`.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[ChipGroup Programmatic Check Triggers Listener]**: Calling `chipGroup.check(id)` or `clearCheck()` while `OnCheckedStateChangeListener` is attached fires the listener synchronously as if the user tapped a chip, triggering redundant network/state updates or infinite loops -> Guard state updates by temporarily detaching the listener, checking `chip.isPressed`, or comparing against the current state before dispatching side effects.
- **[LightingColorFilter]**: Multiplicative alpha channel overflow corrupts output -> Ensure alpha channel in color is properly masked (0xFF)
- **[ComponentCallbacks2 onTrimMemory Deprecated Levels]**: Relying on `TRIM_MEMORY_RUNNING_*` or `TRIM_MEMORY_COMPLETE` in `ComponentCallbacks2.onTrimMemory(int)` on Android 14+ (API 34) misses memory-pressure signals because non-UI trim levels were deprecated in favor of `TRIM_MEMORY_UI_HIDDEN` and `TRIM_MEMORY_BACKGROUND` -> Handle `TRIM_MEMORY_UI_HIDDEN` and `TRIM_MEMORY_BACKGROUND` to release caches, and use `ActivityManager.getMyMemoryState()` or `OnLowMemory` rather than deprecated running/complete constants.
- **[Compose imeNestedScroll Modifier Ordering and API 30+ Requirement]**: Applying `Modifier.imeNestedScroll()` on a scrollable container without `Modifier.imePadding()` or without edge-to-edge / `adjustResize` leaves the list covered by the keyboard or disables interactive IME drag-dismissal on Android 11+ (API 30+) -> Pair `Modifier.imePadding()` and `Modifier.imeNestedScroll()` on the scrollable container alongside `enableEdgeToEdge()`.
- **[Compose imePadding Silent No-Op Without Edge-to-Edge or adjustResize]**: Applying `Modifier.imePadding()` in Compose without configuring `enableEdgeToEdge()` (or `WindowCompat.setDecorFitsSystemWindows(window, false)`) and `android:windowSoftInputMode="adjustResize"` causes IME insets to evaluate to zero, making `imePadding()` a silent no-op and leaving bottom inputs or action buttons covered by the soft keyboard -> Call `enableEdgeToEdge()` before `setContent { ... }` in `onCreate()` and set `windowSoftInputMode="adjustResize"` in the manifest.
- **[Compose `IntrinsicSize` exponential measurement loop]**: - **Compose `IntrinsicSize` exponential measurement loop**: Using `IntrinsicSize.Min`/`Max` inside `LazyColumn` items or deeply nested layouts triggers exponential speculative pre-measurement passes and frame drops; use `weight()`/`fillMaxWidth()` or hoist dimensions.
- **[Compose Screen Dimming During Media Playback Without Modifier.keepScreenOn()]**: Relying on `window.addFlags(FLAG_KEEP_SCREEN_ON)` imperatively in `onCreate()` keeps the screen awake even when playback pauses, whereas `Modifier.keepScreenOn()` (Compose UI 1.9.0+) ties wakefulness to composition -> Apply `Modifier.keepScreenOn()` conditionally (`if (isPlaying) Modifier.keepScreenOn() else Modifier`) so the screen stays awake only while media is actively playing.
- **[Compose Focus]**: Navigating away from a text input screen without invoking `LocalSoftwareKeyboardController.current?.hide()` -> Leaves the soft keyboard active over the destination screen; invoke hide on submit or exit.
- **[Compose Double KeyEvent Firing Without KeyEventType.KeyDown Check]**: Handling hardware keyboard or D-pad events in `Modifier.onKeyEvent` / `Modifier.onPreviewKeyEvent` without checking `keyEvent.type == KeyEventType.KeyDown` fires actions twice (on both `KeyDown` and `KeyUp`) -> Always guard with `keyEvent.type == KeyEventType.KeyDown` and use `onPreviewKeyEvent` for parent-level shortcut interception before focused children consume the event.
- **[Compose `LaunchedEffect(Unit)` stale state trap]**: - **Compose `LaunchedEffect(Unit)` stale state trap**: Passing `Unit` or `true` to `LaunchedEffect` when internal dependencies (e.g., `userId`) can change prevents the effect from restarting and freezes stale UI; pass dynamic keys (`LaunchedEffect(userId)`).
- **[Compose Custom Layout Intrinsic Measurement Recursion]**: Querying child composable intrinsic dimensions inside Layout measure policy calculations without checking measurement pass constraints -> Cache intrinsic measurement results and avoid circular parent-child dimension dependencies in custom layout composables.
- **[Compose LazyColumn Duplicate Key Crash]**: Providing identical keys to `items(key = { it.id })` in a `LazyColumn` or `LazyRow` throws an `IllegalArgumentException` instead of silently updating -> Ensure data stability and uniqueness in the list passed to Lazy components, or combine the ID with the list index if IDs are not guaranteed to be unique.
- **[Compose `LazyColumn` deletion state bleed]**: - **Compose `LazyColumn` deletion state bleed**: Using `SwipeToDismissBox` or `AnimatedVisibility` inside `LazyColumn` without `key = { it.id }` reuses stale `remember` state on remaining items after deletion; always supply unique `key = { it.id }` in `items()`.
- Key `LazyColumn` or `LazyRow` `items` and `itemsIndexed` on a stable, unique item ID rather than the list `index`.
- **[LazyColumn Duplicate Item Key Collision]**: Providing non-unique keys in LazyColumn items block causes UI recomposition state corruption, incorrect scroll position jumps, and runtime IllegalArgumentException. -> Ensure all item keys supplied to LazyColumn are globally unique stable identifiers.
- **[Compose LazyColumn Inside verticalScroll Column Infinite Height Crash]**: Nesting a `LazyColumn` or `LazyVerticalGrid` inside a `Column(Modifier.verticalScroll(...))` or same-orientation lazy list passes infinite height constraints, throwing `IllegalStateException: Vertically scrollable component was measured with an infinity maximum height constraints` -> Remove the outer `verticalScroll` and place headers/footers directly inside the `LazyColumn` using `item { ... }`.
- **[Compose `LazyColumn` zero-pixel infinite recomposition]**: - **Compose `LazyColumn` zero-pixel infinite recomposition**: Placing `0.dp` height items (`Spacer(height(0.dp))` or empty `Box`) inside `LazyColumn` breaks viewport offset math and triggers infinite recomposition ANRs; omit the item conditionally (`if (...)`) or use >= `1.dp`.
- **[LazyVerticalGrid Span]**: Item span exceeding max grid columns throws exception -> Clamp item span to maxLineSpan in span closure
- Use `LazyItemScope.fillParentMaxSize()` (or `fillParentMaxHeight()` / `fillParentMaxWidth()`) instead of `Modifier.fillMaxSize()` when sizing an item to the viewport along the scroll axis of a `LazyColumn` or `LazyRow`.
- **[LazyList Padding]**: Standard padding modifier clips scrolling content -> Use the contentPadding parameter for padding that scrolls with content
- Wrap `lazyListState.layoutInfo.totalItemsCount` reads in `remember { derivedStateOf { ... } }` when driving UI state in Compose.
- Key `LaunchedEffect` on `items.isNotEmpty()` (or `lazyListState.layoutInfo.totalItemsCount`) before calling `lazyListState.scrollToItem(index)` when list data loads asynchronously.
- **[Compose LazyVerticalGrid Span Allocation]**: Computing `GridItemSpan` dynamically inside `LazyVerticalGrid` `items(span = { ... })` with heavy lookups runs on the UI thread every scroll frame; precompute span counts in the UI state model.
- Wrap `LocalUriHandler.current.openUri()` in a `try/catch (IllegalArgumentException)` or provide a custom `LinkInteractionListener` on `LinkAnnotation.Url` when rendering untrusted or dynamic links.
- **[Compose LiveLiterals Release Build Bloat]**: Forcing `liveLiteralsEnabled = true` or `sourceInformation = true` in release builds bloats APK DEX size and embeds developer file/line paths; gate them on `BuildConfig.DEBUG` or let AGP manage per build type.
- **[Compose LocalContext.current Direct Activity Cast ClassCastException]**: Casting `LocalContext.current as Activity` directly throws `ClassCastException` when the context is wrapped in `ContextThemeWrapper` / `ContextWrapper` (e.g., dialogs, themed views, or tests) -> Unwrap `ContextWrapper` recursively via `tailrec fun Context.findActivity(): Activity?` or use `LocalActivity.current` from `androidx.activity:activity-compose` 1.10.0+.
- **[Compose LocalLifecycleOwner Version Mismatch]**: Mixing Compose UI < 1.7 with `lifecycle-runtime-compose` >= 2.8 causes `NoSuchMethodError` on `LocalLifecycleOwner` due to its package move; align BOM/lifecycle versions or import `androidx.lifecycle.compose.LocalLifecycleOwner`.
- **[Compose Material3 1.3+ Ripple Theme Migration to LocalRippleConfiguration]**: Using deprecated `rememberRipple()` or `LocalRippleTheme` in Material 3 1.3.0+ / Material 1.7.0+ breaks or crashes with `Indication` API mismatches, while `LocalRippleConfiguration` is scoped to per-component subtrees rather than global theme overrides -> Migrate `rememberRipple()` to `ripple()` and use `CompositionLocalProvider(LocalRippleConfiguration provides ...)` (or `null` to disable) for per-subtree ripple customization.
- **[LookaheadScope State]**: Mutating state during lookahead pass causes infinite measure cycles -> Only read state during lookahead, do not write
- **[Compose Material 3 PullToRefreshBox vs Deprecated Accompanist / Material2 pullRefresh]**: Mixing Material 2 `Modifier.pullRefresh` or Accompanist SwipeRefresh with Material 3 `1.3.0+` causes API conflicts and missing indicator state synchronization -> Use `androidx.compose.material3.pulltorefresh.PullToRefreshBox` (or `Modifier.pullToRefresh` with `rememberPullToRefreshState()`) and toggle `isRefreshing` around the coroutine fetch.
- **[Compose Custom Clickable Touch Target Accessibility (48dp minimumInteractiveComponentSize)]**: Applying `Modifier.clickable()` directly to a small icon or custom `Box` (e.g., `24.dp`) without `Modifier.minimumInteractiveComponentSize()` creates an undersized touch target that fails accessibility audits -> Place `Modifier.minimumInteractiveComponentSize()` before `.clickable()` (and before size-constraining modifiers) to guarantee a 48dp x 48dp touch target while keeping the visual icon compact.
- **[Compose `ModalBottomSheet` coroutine cancellation lock]**: - **Compose `ModalBottomSheet` coroutine cancellation lock**: Cancelling `sheetState.show()`/`hide()` mid-animation leaves `sheetState` stuck and bricks future sheet opens; run sheet state transitions in `withContext(NonCancellable) { ... }`.
- **[ModalBottomSheet hide]**: Programmatically toggling sheet visibility without awaiting hide() -> Use LaunchedEffect to await sheetState.hide() before removing composable
- **[Compose `ModalBottomSheet` navigation bar obscuration]**: - **Compose `ModalBottomSheet` navigation bar obscuration**: Rendering a `ModalBottomSheet` on Android 15 edge-to-edge without explicit insets places bottom content behind the system gesture bar; pass `contentWindowInsets = { WindowInsets.navigationBars }` (or `safeDrawing`).
- **[Compose Modifier.blur API 31 Gate]**: Applying `Modifier.blur()` unconditionally on API < 31 silently renders an unblurred UI because `RenderEffect` requires API 31+; gate behind `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` with a scrim/alpha fallback.
- **[composed Modifier]**: Using composed on every Lazy list item degrades performance -> Use Modifier.node or regular Modifier extensions where possible
- **[Modifier.layout Place]**: Failing to call place() on Placeable hides content -> Ensure placeable.place() is called inside layout block
- Place `Modifier.clickable()` before `Modifier.padding()` when the padded area should be part of the touch target, and place `Modifier.background()` before `Modifier.padding()` for inner padding (or after for outer margin).
- **[Compose `movableContentOf` nested state loss]**: - **Compose `movableContentOf` nested state loss**: Reparenting `movableContentOf` blocks that rely on implicit parent `CompositionLocal` or parent `remember` state resets or crashes on move; pass all parent-dependent state explicitly as `movableContentOf { ... }` parameters.
- **[movableContentOf State]**: Moving stateful components without movableContentOf destroys state -> Wrap in movableContentOf to preserve internal state across tree moves
- **[Compose mutableStateOf(mutableListOf()) Silent Recomposition Miss]**: Wrapping a standard `MutableList` in `remember { mutableStateOf(mutableListOf()) }` and mutating it in-place (`.add()`, `.remove()`) does not change the object reference, so Compose skips recomposition and UI fails to update -> Use `remember { mutableStateListOf<T>() }` (`SnapshotStateList`) for in-place observable mutations, or reassign a new immutable `List` copy on every update.
- **[Compose `NavHost` unencoded URL string crash]**: - **Compose `NavHost` unencoded URL string crash**: Passing unencoded URLs or paths (``https` URL`) into string-based `NavHost` routes throws `IllegalArgumentException`; URL-encode route arguments or migrate to Kotlinx Serialization type-safe routes.
- **[Compose nested scrollable infinite constraints exception]**: - **Compose nested scrollable infinite constraints exception**: Nesting a `LazyColumn` inside a `Column(Modifier.verticalScroll(...))` without a bounded height throws `IllegalStateException` (infinity maximum height constraints); avoid nesting same-axis scrollables or set `Modifier.height(...)` / `heightIn(max = ...)`.
- **[Compose NestedScrollDispatcher Unattached Connection Crash]**: Invoking NestedScrollDispatcher.dispatchPreScroll() inside custom pointer input modifiers without verifying parent connection attachment -> Ensure NestedScrollDispatcher.parent is non-null before dispatching pre-scroll delta offsets to avoid unattached node exceptions.
- **[Compose NestedScrollConnection onPreScroll Consumption Starving Child Lists]**: Returning the full `available` `Offset` from `NestedScrollConnection.onPreScroll()` unconditionally starves child `LazyColumn` / scrollable containers of scroll events even when a collapsing header is already fully expanded or collapsed -> Consume only the delta actually applied to the parent and return `Offset.Zero` when no parent scroll is needed so child scrollables receive the remaining delta.
- Track a `wasFocused` flag before triggering blur validation in `Modifier.onFocusChanged` rather than reacting directly to `!focusState.isFocused`.
- **[Compose Backwards Write Recomposition Loop via onSizeChanged / onGloballyPositioned]**: Writing measured dimensions from `Modifier.onSizeChanged` or `Modifier.onGloballyPositioned` into a `MutableState` that is read by composition-phase modifiers (`padding`, `height`, `width`) creates a backwards write after layout, causing 1-frame UI flicker or infinite recomposition loops -> Use `Layout` / `SubcomposeLayout` for measurement-dependent sizing, or restrict `onSizeChanged` state reads to the drawing phase (`Canvas` / `drawWithContent`).
- **[Compose `Pager` `beyondViewportPageCount` OOM]**: - **Compose `Pager` `beyondViewportPageCount` OOM**: Setting `beyondViewportPageCount` >= 3 on `HorizontalPager`/`VerticalPager` with heavy images, maps, or video players pre-composes off-screen pages and causes OOM/jank; keep it `0` or `1` and prefetch data asynchronously.
- **[Compose HorizontalPager Dynamic pageCount via rememberPagerState]**: Passing a static `pageCount` or recreating `PagerState` when the item count changes resets the current page index and scroll state, whereas the stable `HorizontalPager` API reads `pageCount = { ... }` as a lambda inside `rememberPagerState(pageCount = { items.size })` -> Always provide `pageCount` as a lambda to `rememberPagerState(pageCount = { ... })` so dynamic list updates preserve the active page without recreating `PagerState`.

