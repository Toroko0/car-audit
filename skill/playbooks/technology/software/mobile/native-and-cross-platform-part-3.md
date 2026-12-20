---
id: technology/software/mobile/native-and-cross-platform-part-3
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-3", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Native And Cross Platform (Part 3)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 3).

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
- Observe `pagerState.settledPage` (rather than `pagerState.currentPage`) in `LaunchedEffect` for analytics or page-committed side effects in Compose `HorizontalPager` / `VerticalPager`.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[pointerInput Restart]**: pointerInput without proper keys doesn't detect new gesture parameters -> Pass gesture config variables as keys to pointerInput
- **[Compose pointerInput Stale Closure When Key Parameter Is Omitted]**: Using `Modifier.pointerInput(Unit) { ... }` while capturing mutable state or lambdas from the surrounding composition causes the gesture coroutine to hold stale references across recompositions -> Pass the captured state or callback as keys to `Modifier.pointerInput(key1, ...)` (or wrap callbacks with `rememberUpdatedState`) so the pointer input block restarts or reads fresh values when inputs change.
- **[pointerInteropFilter Cancel]**: Missing ACTION_CANCEL handling leaves legacy views in pressed state -> Handle ACTION_CANCEL identically to ACTION_UP
- Set `properties = PopupProperties(focusable = false)` on `DropdownMenu` or `Popup` when building autocomplete or search-suggestion menus attached to an active `TextField`.
- **[Compose PredictiveBackHandler CancellationException UI State Reset]**: Collecting `Flow<BackEventCompat>` inside `PredictiveBackHandler` without catching `CancellationException` leaves animated UI state (scale, offset, alpha) stuck mid-gesture when the user cancels a predictive back swipe, while catching `CancellationException` without rethrowing it breaks structured coroutine concurrency -> Wrap `progress.collect { ... }` in `try { ... } catch (e: CancellationException) { /* reset UI state */; throw e }`.
- **[Compose produceState Listener Leak Without awaitDispose]**: Registering a callback-based or non-suspending listener inside `produceState` without calling `awaitDispose { ... }` causes the producer coroutine to exit immediately or leak the registered listener when the composable leaves the composition -> Suspend the `produceState` block with `awaitDispose { /* unregister listener */ }` so the subscription stays active until disposal and cleans up deterministically.
- **[Compose RadioButton Accessibility Group & Touch Target via selectableGroup + selectable]**: Placing `onClick` directly on `RadioButton` inside a `Row` shrinks the touch target and omits group semantics for TalkBack -> Apply `Modifier.selectableGroup()` on the parent container, `Modifier.selectable(selected, onClick, role = Role.RadioButton)` on the `Row`, and pass `onClick = null` to the inner `RadioButton`.
- **[Compose `remember { ... }` keyless stale computation]**: - **Compose `remember { ... }` keyless stale computation**: Calling `remember { compute(userId) }` without passing `userId` as a key returns the stale initial value when `userId` changes; pass all dynamic dependencies as keys (`remember(userId) { ... }`).
- **[remember Keys]**: Missing keys in remember block causes stale data -> Pass changing parameters as keys to remember(key1, key2)
- **[rememberUpdatedState]**: Long-lived effects capture stale lambda closures -> Wrap lambda in rememberUpdatedState for use in LaunchedEffect
- **[rememberCoroutineScope Cancellation]**: Coroutine cancelled if composable leaves composition -> Use ViewModel viewModelScope for long-running network mutations
- Use `viewModelScope` or an application-scoped coroutine instead of `rememberCoroutineScope()` for persistence, upload, or network work that must survive `popBackStack()`.
- **[Compose rememberSaveable TransactionTooLargeException on Large State]**: Storing large lists, bitmaps, or heavy `Parcelable` payloads in `rememberSaveable` writes them into the Android `Bundle`, which shares the 1 MB Binder IPC transaction limit and crashes with `TransactionTooLargeException` on configuration change or backgrounding -> Store only lightweight identifiers (e.g., database IDs) or minimal transient UI state in `rememberSaveable` with a custom `Saver`, and keep heavy domain data in a `ViewModel` or local repository.
- Hoist `rememberTextMeasurer()` in composition rather than constructing `TextMeasurer` inside `Canvas` or `drawBehind` draw scopes.
- **[Compose LazyColumn reverseLayout Scroll Trap]**: Appending new messages to the end of `LazyColumn(reverseLayout = true)` pushes them to the top and shifts the viewport; reverse the underlying list (`list.reversed()`) and prepend new items at index 0.
- Apply `Modifier.consumeWindowInsets(innerPadding)` before `imePadding()` or `navigationBarsPadding()` when passing `Scaffold` `innerPadding` to children that also apply inset modifiers.
- **[Compose scroll state recomposition thrashing]**: - **Compose scroll state recomposition thrashing**: Reading `LazyListState.firstVisibleItemIndex` or `firstVisibleItemScrollOffset` directly in composition recomposes on every scroll frame; wrap threshold checks in `remember { derivedStateOf { ... } }`.
- Guard `scrollState.maxValue != Int.MAX_VALUE` before comparing `scrollState.value` against `scrollState.maxValue` (or calling `animateScrollTo(maxValue)`) in Compose.
- Add `collectionInfo` on the container and `collectionItemInfo` on each item for non-Lazy custom list or grid Composables.
- Add `Modifier.semantics { collectionItemInfo = CollectionItemInfo(rowIndex, rowSpan, columnIndex, columnSpan) }` to items inside custom non-Lazy grid or list Composables.
- Expose secondary swipe or long-press actions on list items and cards via `Modifier.semantics { customActions = listOf(CustomAccessibilityAction(...)) }` for TalkBack and Switch Access users.
- Set `enabled = false` on `Modifier.clickable(enabled = false)` (rather than only `Modifier.semantics { disabled() }`) when disabling interactive Composables.
- Add `Modifier.semantics { error(message) }` (or `isError = true` on Material 3 `TextField`) whenever an input field is in an invalid validation state.
- Use `FocusRequester.requestFocus()` with `Modifier.focusRequester(...)` (rather than `Modifier.semantics { focused = true }`) to move input focus programmatically in Compose.
- Add `Modifier.semantics { heading() }` to section header Composables on long or structured screens so TalkBack users can navigate by headings.
- Add `Modifier.semantics { isEditable = true }` to custom editable input Composables that are not built with `BasicTextField`.
- Set `Modifier.semantics { isTraversalGroup = true }` on the parent container whenever using `traversalIndex` on child Composables.
- Add `Modifier.semantics { liveRegion = LiveRegionMode.Polite }` (or `Assertive`) to dynamically appearing status or error banner Composables.
- Add `Modifier.semantics { maxTextLength = limit }` to custom character-limited `BasicTextField` inputs.
- **[Compose TalkBack Fragmented Focus Without semantics(mergeDescendants = true)]**: Non-clickable container layouts (`Row`, `Column`) holding multiple text/icon children create separate nodes in the Compose semantics tree, forcing TalkBack users to swipe through each child individually -> Apply `Modifier.semantics(mergeDescendants = true) {}` on the logical group container (or `clearAndSetSemantics` when replacing child descriptions) so screen readers announce the group as a single focused unit.
- Add `Modifier.semantics { paneTitle = "..." }` to custom in-app modal overlays built with `Box` or `Surface` instead of `Dialog`.
- Add `Modifier.semantics { popup() }` (or use `DropdownMenu`) on custom dropdown or menu Composables so accessibility services announce popup state.
- Add `Modifier.semantics { progressBarRangeInfo = ProgressBarRangeInfo(progress, 0f..1f) }` to custom progress indicator Composables.
- Add `Modifier.semantics { selected = isSelected }` (or use `Modifier.selectable`) on custom tab or filter chip Composables.
- Set `Modifier.semantics { stateDescription = ... }` on custom toggle, switch, or progress Composables instead of relying solely on `contentDescription`.
- Use `Modifier.toggleable` or `Modifier.semantics { toggleableState = ToggleableState(...) }` on custom checkboxes, switches, and tri-state toggles.
- **[Compose Modifier.sharedElement Key]**: Using `Modifier.sharedElement()` without a matching `rememberSharedContentState(key = ...)` across `AnimatedContent` branches causes visual snaps; wrap both in `SharedTransitionLayout` with identical stable keys.
- Never call `sheetState.partialExpand()` on a Compose Material 3 `SheetState` configured with `skipPartiallyExpanded = true`; check `skipPartiallyExpanded` or call `expand()` / `hide()` instead.
- **[Snapshot Global Write Observer Leak]**: Registering global Snapshot.registerGlobalSnapshotWriteObserver or custom SnapshotStateList observers without unregistering them in DisposableEffect onDispose causes permanent memory retention of Composable and ViewModel references. -> Always store the Observer handle and invoke dispose() inside DisposableEffect onDispose or ViewModel onCleared callbacks.
- **[Compose `snapshotFlow` recomposition storm]**: - **Compose `snapshotFlow` recomposition storm**: Observing `snapshotFlow { ... }` without `.distinctUntilChanged()` emits duplicate values across layout passes and bottlenecks downstream consumers; always chain `.distinctUntilChanged()` after `snapshotFlow`.
- **[Compose Observing High-Frequency Scroll/Pager State in LaunchedEffect via snapshotFlow]**: Passing frequently changing `LazyListState` or `PagerState` properties as `LaunchedEffect(key)` keys cancels and restarts the coroutine on every frame -> Use `LaunchedEffect(listState) { snapshotFlow { listState.firstVisibleItemIndex }.distinctUntilChanged().collect { ... } }` to convert Compose snapshot reads into a conflated `Flow` without restarting the effect.
- **[SoftwareKeyboardController Hide]**: Calling hide() after composition is disposed throws -> Cache controller and check attachment or use WindowInsetsControllerCompat
- Leave `contentDescription` unset on purely decorative `Spacer` or empty layout `Box` Composables.
- **[Compose state-driven animation recomposition thrashing]**: - **Compose state-driven animation recomposition thrashing**: Passing animated floats/dps directly to `Modifier.alpha(animated)` or `Modifier.offset(x = animatedDp)` forces full recomposition on every animation frame; defer reads to Layout/Draw via `Modifier.graphicsLayer { alpha = ... }` or `Modifier.offset { IntOffset(...) }`.
- Apply an explicit opaque `Modifier.background(...)` to `LazyColumn.stickyHeader` content so scrolling list items do not bleed visually through the pinned header.
- **[Compose SubcomposeLayout Performance Penalty]**: Using `BoxWithConstraints` (which uses `SubcomposeLayout`) for simple conditional rendering blocks the composition phase until the layout phase, causing UI jitter on low-end devices -> Use `Modifier.onSizeChanged` or standard `Layout` for trivial sizing logic to keep composition deferred and parallelized.
- **[Compose SubcomposeLayout Custom Slot Identity Stale Node Leak]**: Generating dynamic string keys in SubcomposeLayout without passing a custom SubcomposeSlotReusePolicy -> Implement a custom SubcomposeSlotReusePolicy or use stable keys to prevent layout slot leak and composition invalidation overhead.
- Keep `confirmValueChange` in `rememberSwipeToDismissBoxState` pure and side-effect-free; observe `currentValue` in a `LaunchedEffect` to trigger destructive delete or archive actions after the swipe settles.
- **[Compose Edge-to-Edge System Bar Overlap Without systemBarsPadding or Scaffold innerPadding]**: Enabling `enableEdgeToEdge()` (or targeting API 35+) without applying `Scaffold`'s `innerPadding` or `Modifier.systemBarsPadding()` / `statusBarsPadding()` / `navigationBarsPadding()` causes headers and bottom action bars to render underneath system bars -> Apply `Scaffold(content = { innerPadding -> ... })` or `Modifier.systemBarsPadding()` (which consumes insets so child layouts do not double-pad).

