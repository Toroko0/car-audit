---
id: technology/software/mobile/native-and-cross-platform-part-8
pillar: technology
subdomain: mobile
tags: [ios, android, react-native, flutter, permissions]
file_types: ["*.kt", "*.java", "*.swift", "*.m", "*.mm", "*.dart", "AndroidManifest.xml", "Info.plist"]
---
# Domain Playbook: Native And Cross Platform (Part 8)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 8).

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
- **[getText Editable]**: Returns Editable which mutates -> Call toString() immediately if you need an immutable snapshot of the text

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[setError Space]**: Setting error changes layout height -> Use setErrorEnabled(true) upfront to reserve space and prevent jumping
- **[TextViewCompat AutoSize With wrap_content Width]**: Enabling `TextViewCompat.setAutoSizeTextTypeWithDefaults()` (or `app:autoSizeTextType="uniform"`) on a `TextView` with `layout_width="wrap_content"` or `layout_height="wrap_content"` causes unpredictable text-size jumps or prevents shrinking -> Use fixed, `match_parent`, or `0dp` (constrained) dimensions when auto-sizing text.
- **[Toast getView Returns Null on API 30+]**: Calling `Toast.makeText(...).getView()` to customize background/text or `Toast.setView()` on Android 11+ (API 30+) returns `null` for text toasts (causing `NullPointerException`) and custom toast views are blocked when the app is in the background -> Use standard `Toast.makeText()` for simple messages or `Snackbar` for custom in-app feedback, and never dereference `toast.view` on API 30+.
- **[makeText Background]**: Toast needs a Looper -> Wrap Toast.makeText() in runOnUiThread or a Main dispatcher
- **[ToneGenerator Leak]**: Failing to release ToneGenerator consumes system audio resources -> Always call release() when tone is finished
- **[TraceCompat beginSection Unbalanced on Exception]**: Calling `TraceCompat.beginSection()` without wrapping the traced block in `try { ... } finally { TraceCompat.endSection() }` leaves Perfetto/Systrace sections unclosed when an early return or exception occurs, corrupting nested trace timings -> Always pair `TraceCompat.beginSection()` with `TraceCompat.endSection()` in a `finally` block (or use `androidx.tracing.trace {}` inline helper).
- **[ChangeTransform reparent]**: Animating between different parents clips view -> Use setReparentWithOverlay(true) to animate view in window overlay
- **[startTransition Duration]**: Duration is in milliseconds, not frames -> Use realistic ms values (e.g. 250) instead of small ints
- **[beginDelayedTransition RecyclerView]**: Calling on RecyclerView causes layout loops -> Exclude RecyclerView from delayed transitions
- **[recycle Leak]**: Failing to recycle TypedArray leaks memory -> Always call recycle() in a finally block after obtainStyledAttributes
- **UI test CI animation flakiness**: Running Espresso or `ComposeTestRule` tests on CI emulators with system animations enabled causes non-deterministic coordinate/state flakes; disable `window_animation_scale`, `transition_animation_scale`, and `animator_duration_scale` (`0`) via `adb` before tests.
- **[Base64 Newlines]**: Default encode adds newlines -> Use Base64.NO_WRAP when embedding in JSON or HTTP headers
- **[create Fallback]**: VectorDrawable crashes on pre-API 21 -> Use VectorDrawableCompat.create() for backward compatibility
- **[VelocityTracker Pool Leak and Missing computeCurrentVelocity]**: Calling `VelocityTracker.obtain()` without `recycle()` on `ACTION_UP`/`ACTION_CANCEL` leaks pooled `VelocityTracker` instances, and reading `getXVelocity()`/`getYVelocity()` without first calling `computeCurrentVelocity(1000, maxVelocity)` returns stale or zero velocity -> Call `computeCurrentVelocity()` before reading velocities and always `recycle()` and null out the tracker on `ACTION_UP` and `ACTION_CANCEL`.
- **[vibrate(long) Deprecated]**: Lacks amplitude control -> Migrate to Vibrator.vibrate(VibrationEffect.createOneShot())
- **[Vibrator Primitive Composition Support Check]**: Invoking VibrationEffect.startComposition() with haptic primitives on unsupported hardware -> Query Vibrator.areAllPrimitivesSupported() before composing primitive vibration effects to prevent IllegalArgumentException on devices lacking advanced haptic actuators.
- Use `VibrationEffect` (API 26+) and `VibratorManager.defaultVibrator` (API 31+) instead of deprecated `Vibrator.vibrate(long)` and `Context.VIBRATOR_SERVICE`.
- **[AutofillManager commit]**: Forgetting to call commit() prevents save prompts -> Call autofillManager.commit() explicitly when form submission succeeds
- **[getHitRect Context]**: Returns bounds relative to parent -> Map coordinates to window/screen before hit testing against absolute events
- **[setMeasuredDimension]**: Overriding onMeasure requires calling setMeasuredDimension -> Call it with resolved sizes or super.onMeasure throws
- **[View.post Detached]**: Runnable fails to execute if view is detached -> Check isAttachedToWindow before posting or use Handler
- **[requestLayout timing]**: Calling requestLayout inside onLayout is ignored or warns -> Use post(Runnable) if layout change is required during pass
- **[SurfaceView Holder timing]**: Locking canvas before surfaceCreated returns null -> Only draw inside SurfaceHolder.Callback surfaceCreated/surfaceChanged
- **[ViewConfiguration scaledTouchSlop Threshold]**: Hardcoding raw pixel drag thresholds (e.g. `10px`) misclassifies taps as drags on `xxxhdpi` screens; derive touch thresholds from `ViewConfiguration.get(context).scaledTouchSlop`.
- **[clipChildren False]**: Children drawn outside bounds are not clickable -> Touch events are still clipped by parent bounds regardless of clipChildren
- **[ViewModel SavedStateHandle Parcel Limit]**: Storing large lists or bitmaps in SavedStateHandle throws TransactionTooLargeException during IPC state saving -> Only store minimal identifiers (IDs, query strings) in SavedStateHandle and re-fetch large datasets from the database or repository layer.
- **[SavedStateHandle Size]**: Storing large lists in SavedStateHandle crashes on IPC save -> Store only IDs/keys and reload data from DB/Network
- **[ViewOutlineProvider clipToOutline Non-Convex Path]**: Setting `view.clipToOutline = true` with a custom `ViewOutlineProvider` that calls `outline.setPath()` (or `setConvexPath()`) on a non-convex or complex `Path` silently disables hardware clipping on API < 33 (`outline.canClip()` returns `false`) -> Use `outline.setRoundRect()` or `outline.setOval()` for `clipToOutline = true`, or perform `canvas.clipPath()` in `dispatchDraw()` for arbitrary shapes.
- **[setOrientation Nested]**: Nested ViewPager2s with same orientation conflict -> Implement custom nested scroll behavior or disable one
- **[setListener Leak]**: Animator listener holding Fragment reference leaks -> Call setListener(null) in onDestroyView
- **[ViewStub Double Inflate IllegalStateException]**: Calling `ViewStub.inflate()` a second time (such as in a `RecyclerView` `ViewHolder` re-bind or state-update callback) throws `IllegalStateException` because `ViewStub` removes itself from its parent on first inflation -> Cache the inflated `View` reference or check `viewStub.parent != null` before calling `inflate()`, and toggle `visibility` on the inflated view thereafter.
- **[ViewTreeObserver OnGlobalLayoutListener Leak]**: Adding an `OnGlobalLayoutListener` via `view.viewTreeObserver.addOnGlobalLayoutListener()` without removing it inside the callback or on `onDetachedFromWindow()` causes the listener to fire on every layout pass and retain the `View`/`Fragment` -> Capture `val vto = view.viewTreeObserver`, check `if (vto.isAlive) vto.removeOnGlobalLayoutListener(this)` once the measurement is read, and also clean up in `onDestroyView()`.
- **[ViewTreeObserver OnGlobalLayoutListener Loop]**: Mutating view bounds inside `OnGlobalLayoutListener.onGlobalLayout()` without removing the listener triggers infinite relayout loops and leaks the observer; call `removeOnGlobalLayoutListener()` immediately upon handling.
- **[ViewTreeObserver isAlive]**: Observer dies on detached views -> Call view.getViewTreeObserver().removeOnPreDrawListener() instead of a cached observer
- Omitting stable item keys or passing ephemeral IDs in Wear Compose TransformingLazyColumn items block causes scroll position resets to index 0 on recomposition. Provide stable unique keys matching underlying model identity.
- Ensure `webSettings.blockNetworkLoads = false` and `loadsImagesAutomatically = true` are restored when a `WebView` transitions from offline-only mode to loading live web content.
- Explicitly set `webSettings.domStorageEnabled = true` on `WebView` instances that host modern web apps using `localStorage` or `sessionStorage`.
- Keep `webSettings.mediaPlaybackRequiresUserGesture = true` (the default) on `WebView` unless unprompted media autoplay is explicitly required.
- Override `WebChromeClient.onCreateWindow()` whenever enabling `webSettings.setSupportMultipleWindows(true)` on `WebView`.
- Use `WebSettings.LOAD_DEFAULT` on `WebView` (and use `LOAD_CACHE_ELSE_NETWORK` only when offline) rather than hardcoding `LOAD_CACHE_ONLY` or `LOAD_NO_CACHE`.
- Use `webSettings.domStorageEnabled = true` (`localStorage` or IndexedDB) instead of the deprecated `setDatabaseEnabled(true)` (WebSQL) on `WebView`.
- Configure the HTML `<meta name="viewport">` tag or disable `loadWithOverviewMode` rather than relying on `webView.setInitialScale()` when exact scaling is required.
- Do not hardcode `webSettings.textZoom = 100` on `WebView`; respect the system accessibility font scale (`Configuration.fontScale`) or scale `textZoom` proportionally.
- Pair `webSettings.useWideViewPort = true` with `webSettings.loadWithOverviewMode = true` when rendering desktop-width pages in `WebView`.
- **[Toast Queuing]**: Multiple quick toasts queue and delay UI -> Cache toast instance and call toast.cancel() before showing a new one
- **[WindowSizeClass Uncalculated Metrics]**: Instantiating WindowSizeClass calculation before Activity onCreate layout measurement completion returns zero bounds. -> Compute WindowSizeClass inside Activity.onCreate or Composable calculateWindowSizeClass after window attachment.
- **[consumeWindowInsets Overlap]**: Sibling layouts consuming same insets prevents drawing -> Apply insets cleanly to parent or use unconsumed padding modifiers
- **[WindowInsetsAnimation Callback Execution Order Jitter]**: Combining WindowInsetsAnimation.Callback with View.onApplyWindowInsets without checking animation phase state -> Synchronize layout updates during onProgress and postpone non-animating inset adjustments until onEnd to prevent IME transition flicker.
- **[WindowInsetsCompat.CONSUMED Starves Sibling Views]**: Returning `WindowInsetsCompat.CONSUMED` from `ViewCompat.setOnApplyWindowInsetsListener()` on a parent or sibling container on Android 11+ (API 30+) prevents remaining sibling views (such as bottom sheets, FABs, or nested fragments) from receiving system bar or IME insets -> Return the unconsumed `insets` (or only consume the specific inset types handled via `WindowInsetsCompat.Builder`) so sibling views still receive insets.

