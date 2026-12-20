---
id: technology/software/mobile/android-views-and-drawables
pillar: technology
subdomain: mobile
tags: ["android", "views", "recyclerview", "canvas", "drawables"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Views, Canvas & Drawables

*Covers: Legacy View hierarchy, RecyclerView, Canvas/Paint, Drawables, Animations, and Material Views.*

## Map
- Inventory custom `View`/`ViewGroup` classes, `RecyclerView.Adapter` implementations, and drawable XMLs.

## Simulate
- Simulate detached-view callbacks, dataset mutations during clicks, and hardware-layer rendering.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Missing `mutate()` | Shared drawable state across views | Visual corruption |
| `NO_POSITION` click | Unchecked adapter position | `IndexOutOfBoundsException` |

## Edge Cases
- Check `Canvas.save()`/`restore()` balance and `TypedArray.recycle()` in `finally` blocks.

## Personas
- **Accessibility User**: Relies on proper touch targets, focus order, and `RecyclerView` announcements.

## Line-Level & Implementation Checks
- Verify `ViewTreeObserver` and animator listeners are unregistered on detach/destroy.

## Verification Commands
```bash
./gradlew lintDebug testDebugUnitTest
```

## Learned Edge Cases
- **[decodeResource Null]**: Invalid resource ID returns null bitmap -> Fallback to placeholder if decodeResource returns null

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always reset `options.inJustDecodeBounds = false` before calling `BitmapFactory.decodeStream()`, `decodeFile()`, or `decodeResource()` when reusing a `BitmapFactory.Options` instance.
- **[setOnItemSelectedListener Return]**: Returning false prevents selection state update -> Return true to visually update the bottom nav
- **[Canvas ClipPath Anti-Aliasing Unsupported]**: Using Canvas.clipPath() on hardware-accelerated views results in jagged, aliased edges on older Android APIs -> Use Paint.setXfermode(PorterDuffXfermode(PorterDuff.Mode.DST_IN)) with a bitmap mask to achieve smooth rounded corners on custom views.
- **[drawBitmap Hardware Limits]**: Bitmaps exceeding max texture size crash rendering -> Downsample bitmap before drawing to hardware Canvas
- **[Canvas restore]**: Calling restore() more times than save() crashes -> Ensure save/restore calls are perfectly balanced in try-finally
- **[Choreographer FrameCallback Leak and Looper Requirement]**: Calling `Choreographer.getInstance()` on a thread without a `Looper` throws `IllegalStateException`, and failing to call `removeFrameCallback()` when a `View` or `Activity` is detached leaks the callback and its captured UI references -> Invoke `Choreographer.getInstance()` only on a Looper thread (typically main) and call `removeFrameCallback()` in `onDetachedFromWindow()` or `onStop()`.
- **[setTitle Gravity]**: Title truncates incorrectly -> Use setExpandedTitleGravity and setCollapsedTitleGravity to control title bounds
- **[ConcatAdapter Absolute vs Binding Adapter Position]**: Using `holder.absoluteAdapterPosition` (or deprecated `adapterPosition`) inside a child adapter's click listener or `onBindViewHolder` when hosted in a `ConcatAdapter` indexes into the wrong list and causes `IndexOutOfBoundsException` -> Always use `holder.bindingAdapterPosition` (checking `!= RecyclerView.NO_POSITION`) when indexing into the child adapter's own dataset.
- **[Barrier referencedIds]**: Referencing parent or non-sibling IDs breaks barrier -> Only list IDs of sibling views in constraint_referenced_ids
- **[Constraint Circular Dependency]**: Views constraining each other's same axis causes layout infinite loops -> Break circular constraints by anchoring to parent or guidelines
- **[ConstraintSet applyTo Fails Without Unique View IDs]**: Calling `ConstraintSet.clone(constraintLayout)` or `ConstraintSet.applyTo(constraintLayout)` when any direct child `View` of `ConstraintLayout` has `View.NO_ID` (`-1`) throws `RuntimeException: All children of ConstraintLayout must have ids to use ConstraintSet` -> Ensure every dynamically added child of `ConstraintLayout` is assigned a unique ID via `View.generateViewId()` before calling `clone()` or `applyTo()`.
- **[getColor Theme]**: Doesn't resolve theme attributes (?attr) -> Use MaterialColors.getColor() for theme attribute resolution
- **[layoutDependsOn Dependency]**: Incorrect dependency causes layout loop -> Only return true for exact views you depend on (e.g. AppBarLayout)
- **[Custom Tabs `ActivityNotFoundException` crash]**: - **Custom Tabs `ActivityNotFoundException` crash**: Calling `CustomTabsIntent.launchUrl()` or `ACTION_VIEW` for `http/https` without catching `ActivityNotFoundException` crashes on Android TV/Wear/Automotive/minimal AOSP builds without a browser; wrap in `try-catch` with a graceful fallback.
- **[Web Content]**: Opening external authentication or deep links inside a basic WebView -> Breaks user session sharing and degrades security; use CustomTabsIntent for all third-party web content.
- **[TextWatcher Loop]**: Modifying text inside afterTextChanged triggers it again -> Remove listener before modifying, then re-add
- **[EXIF orientation sideways render trap]**: - **EXIF orientation sideways render trap**: Decoding camera/gallery photos directly via `BitmapFactory.decodeFile()` ignores `ExifInterface.TAG_ORIENTATION` and renders portrait photos sideways on Samsung/OEM devices; read `TAG_ORIENTATION` to rotate or use Coil/Glide.
- **[hide Visibility]**: hide() sets state to GONE after animation -> Don't manually setVisibility(GONE) or animation won't play
- **[Foreground Service Remote Views Crash Hazard]**: Improper handling of foreground-service-remote-views-crash configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for foreground-service-remote-views-crash.
- **[FragmentResultListener Stale LifecycleOwner]**: Passing `this` (`Fragment`) instead of `viewLifecycleOwner` to `parentFragmentManager.setFragmentResultListener()` delivers results when the `Fragment` view is destroyed (e.g., on the back stack), causing `NullPointerException` on view bindings -> Pass `viewLifecycleOwner` to `setFragmentResultListener()` whenever the callback updates views, and use `childFragmentManager` for child-to-parent results.
- **[viewLifecycleOwner Leak]**: Passing 'this' (Fragment) to LiveData observe leaks observers on detached views -> Always pass viewLifecycleOwner to observers in onCreateView/onViewCreated
- **[GLSurfaceView Missing onPause and onResume]**: Hosting a `GLSurfaceView` without forwarding `onPause()` and `onResume()` from the parent `Activity` or `Fragment` leaves the GL render thread running in the background and causes EGL context loss or crashes on resume -> Always call `glSurfaceView.onPause()` in `onPause()` and `glSurfaceView.onResume()` in `onResume()`, and use `queueEvent()` to communicate with the render thread.
- **[HardwareBuffer Premature Close Native Crash]**: Calling HardwareBuffer.close() immediately after Bitmap.wrapHardwareBuffer() while the GPU is still rendering -> Retain HardwareBuffer references until canvas drawing or texture pipeline completion to prevent native graphics driver memory crashes.
- **[HandlerCompat createAsync VSync Alignment]**: Posting time-sensitive UI or animation callbacks via a standard `Handler(Looper.getMainLooper())` can be blocked by synchronous `Choreographer` traversal barriers, whereas `HandlerCompat.createAsync(Looper.getMainLooper())` marks messages asynchronous (API 28+ / backported) -> Use `HandlerCompat.createAsync()` when posting frame-critical UI updates, and remove callbacks with `removeCallbacksAndMessages(null)` on teardown.
- **[getWrappedAdapter Cast]**: Adding headers wraps the adapter -> Cast getWrappedAdapter() instead of the ListView's adapter directly
- **[Hilt AssistedInject Factory Missing Binding]**: Using @AssistedInject without providing a corresponding @AssistedFactory interface causes Dagger compilation failure at build time. -> Declare an inner or companion interface annotated with @AssistedFactory returning the target ViewModel class.
- **[Play In-App Review Quota No-Op]**: Calling `ReviewManager.launchReviewFlow()` on a direct 'Rate Us' CTA or gating UI on submission fails silently when Play Store quota is exhausted; trigger only after positive milestones and never gate UI/rewards on it.
- Prefer `WindowInsetsControllerCompat(window, decorView).hide(WindowInsetsCompat.Type.ime())` or pass a guaranteed attached `windowToken` instead of `activity.currentFocus?.windowToken` when hiding the soft keyboard.
- **[FileUriExposedException]**: Passing file:// URI to external app crashes -> Use FileProvider to generate content:// URIs for ACTION_VIEW
- **[ItemTouchHelper Missing Detach on DestroyView]**: Calling `ItemTouchHelper.attachToRecyclerView(recyclerView)` in a `Fragment` without calling `attachToRecyclerView(null)` in `onDestroyView()` leaves `OnItemTouchListener` and `OnChildAttachStateChangeListener` attached to the `RecyclerView` -> Store the `ItemTouchHelper` instance and call `itemTouchHelper.attachToRecyclerView(null)` during `onDestroyView()`.
- Ensure every async execution path (including error and cancellation branches) calls `jobFinished(params, wantsReschedule)` when `JobService.onStartJob()` returns `true`.
- **[Kotlin `@JvmInline value class` JSON serializer corruption]**: - **Kotlin `@JvmInline value class` JSON serializer corruption**: Serializing `@JvmInline value class` DTOs with reflection-based Gson/Moshi without custom `TypeAdapter`s wraps primitives in extra objects (`{"id":"123"}` instead of `"123"`); use `kotlinx.serialization` or register custom adapters.
- **[repeatOnLifecycle Misuse Outside STARTED]**: Invoking repeatOnLifecycle with Lifecycle.State.RESUMED inside background Service or Fragment without proper scope management causes coroutine suspension lockups. -> Use repeatOnLifecycle(Lifecycle.State.STARTED) strictly within Fragment viewLifecycleOwner.lifecycleScope.
- **[Magnifier Missing dismiss on Detach]**: Calling `Magnifier.show()` on Android 9+ (API 28+) without calling `magnifier.dismiss()` on `ACTION_UP`, `ACTION_CANCEL`, or `onDetachedFromWindow()` leaves the floating magnifier window attached after the gesture or host view ends -> Always call `magnifier.dismiss()` when touch tracking ends or the target `View` detaches, and guard `Magnifier` creation with `Build.VERSION.SDK_INT >= Build.VERSION_CODES.P`.
- **[setIcon Padding]**: Icon without text is off-center -> Set iconPadding to 0 and ensure button has square dimensions for icon-only
- **[setStrokeColor StateList]**: Single color loses selected state stroke -> Use a ColorStateList to handle state_checked and default stroke
- **[Builder Theme]**: Requires MaterialComponents theme context -> Set setTheme() explicitly if Activity uses AppCompat theme
- **[Builder Format]**: Default is CLOCK_12H -> Check TimeFormat.CLOCK_24H based on DateFormat.is24HourFormat(context)
- **[postRotate Order]**: postRotate applies after translation -> Use preRotate if rotation should be around origin before translation
- Downscale album art `Bitmap`s (or use `METADATA_KEY_ALBUM_ART_URI`) instead of putting full-resolution bitmaps into `MediaMetadataCompat.METADATA_KEY_ALBUM_ART` or `DISPLAY_ICON`.
- **[RELATIVE_PATH Compatibility]**: MediaStore.Downloads.RELATIVE_PATH requires API 29+ -> Use standard File I/O paths on API <= 28
- **[MenuHost addMenuProvider Duplicate Menu Items]**: Calling `requireActivity().addMenuProvider(provider)` without passing `viewLifecycleOwner` and `Lifecycle.State.RESUMED` duplicates toolbar menu items every time the `Fragment` returns from the back stack -> Always pass `viewLifecycleOwner` and `Lifecycle.State.RESUMED` to `MenuHost.addMenuProvider(provider, viewLifecycleOwner, Lifecycle.State.RESUMED)`.
- **[MotionLayout transition]**: Call ignored if animation is already running -> Check motionLayout.progress or use setTransition() explicitly
- **[MotionLayout TransitionListener Retained Reference]**: Registering a `MotionLayout.TransitionListener` (or `TransitionAdapter`) that captures `Fragment` or `ViewBinding` references without removing it via `removeTransitionListener()` in `onDestroyView()` retains the destroyed view hierarchy if the `MotionLayout` outlives the fragment view -> Call `motionLayout.removeTransitionListener(listener)` in `onDestroyView()`, and avoid mutating `progress` inside `onTransitionCompleted()` without guarding against re-entrant loops.
- **[NavController OnDestinationChangedListener Leak]**: Calling `navController.addOnDestinationChangedListener()` inside `Fragment.onViewCreated()` without calling `removeOnDestinationChangedListener()` in `onDestroyView()` accumulates duplicate listeners across back-stack navigation and retains destroyed view bindings -> Store the listener reference and call `navController.removeOnDestinationChangedListener(listener)` in `onDestroyView()`.
- **[SavedState NavArgs]**: NavArgs may not exist if ViewModel created outside graph -> Check savedStateHandle.contains() before extracting args
- **[ofFloat Property Reflection]**: String property names use slow reflection -> Use explicitly typed Property objects for ObjectAnimator
- **[ViewCompat OnReceiveContentListener Unhandled URI Permission]**: Implementing `OnReceiveContentListener` via `ViewCompat.setOnReceiveContentListener()` to accept pasted or dropped `content://` URIs without reading them synchronously or retaining `DragAndDropPermissions` / `ContentResolver` access fails with `SecurityException` when processed asynchronously -> Read or copy URI streams into app-private storage before returning `remaining` from `onReceiveContent()`.
- **[OverrideActivityTransition Replaces OverridePendingTransition]**: Calling deprecated `Activity.overridePendingTransition()` on Android 14+ (API 34) interferes with predictive back animations and is ignored for certain transition types -> Use `overrideActivityTransition(OVERRIDE_TRANSITION_OPEN / OVERRIDE_TRANSITION_CLOSE, enterAnim, exitAnim)` on API 34+ and fall back to `overridePendingTransition()` only on API 33 and below.

