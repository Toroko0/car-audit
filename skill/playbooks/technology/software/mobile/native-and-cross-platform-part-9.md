---
id: technology/software/mobile/native-and-cross-platform-part-9
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-9", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Native And Cross Platform (Part 9)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 9).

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
- **[Edge-to-Edge Status Bar Icon Contrast via WindowInsetsControllerCompat]**: Using deprecated `View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR` or `window.statusBarColor` under Android 15 (API 35+) edge-to-edge enforcement fails to update status bar icon contrast reliably -> Use `WindowCompat.getInsetsController(window, window.decorView).isAppearanceLightStatusBars = true/false` to control dark vs. light system bar icons across all API levels.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[getDefaultDisplay Deprecated]**: Fails on multi-display/foldables -> Migrate to Context.getDisplay()
- **[Deprecated Display.getMetrics Miscalculation in Multi-Window and Foldables]**: Using deprecated `Display.getMetrics()` or `Display.getRealMetrics()` returns the physical screen dimensions rather than the app's actual window bounds, causing layout clipping and miscalculations in split-screen, freeform, and foldable modes -> Use `WindowMetricsCalculator.getOrCreate().computeCurrentWindowMetrics(activity)` from `androidx.window:window` (or `WindowManager.currentWindowMetrics` on API 30+).
- **[XmlPullParser streaming for large backup documents]**: - **XmlPullParser streaming for large backup documents**: Parsing XML or backup documents by reading full strings into memory before regex matching triples heap allocation; use streaming XML/JSON pull parsers (`XmlPullParser`) to process document elements iteratively with $O(1)$ memory.
- Collecting a Flow in Compose using collectAsState without lifecycle awareness can cause background resource leaks. Fix: Use collectAsStateWithLifecycle() to safely suspend collection when the UI is not visible.
- Using Modifier.weight inside a scrollable layout (like LazyColumn or Column(Modifier.verticalScroll())) throws an exception or causes infinite measurement. Fix: Use
- Accessing or mutating an NSManagedObject across threads without using its associated NSManagedObjectContext block causes data corruption and fatal concurrency crashes. Fix: Execute all CoreData reads and writes strictly inside context.perform or context.performAndWait blocks.
- When invoking asynchronous native module methods from cross-platform JavaScript bridges, failing to catch rejected promises in native callbacks causes unhandled exception crashes in native threads; wrap all bridge method returns in explicit error callbacks.
- Using derivedStateOf for state reads that change at the same rate as the source (e.g., derivedStateOf { state.value }) adds performance overhead without benefit. Fix: Only use derivedStateOf when the derived value changes less frequently than the source state (e.g., list.size > 0).
- Passing the identical mutable list instance to ListAdapter.submitList ignores updates because the reference hasn't changed. Fix: Always submit a new shallow copy of the list (e.g., submitList(newList.toList())) when data changes.
- Mutating UIKit or SwiftUI state variables on a background DispatchDispatchQueue triggers unpredictable visual corruption or main thread assertions. Fix: Dispatch all UI updating logic explicitly onto the main queue using DispatchQueue.main.async or annotate async functions with @MainActor.
- Defining identical URI patterns across multiple deep links without explicit ction or mimeType disambiguation causes unpredictable routing. Fix: Ensure deep link URI patterns are globally unique or explicitly disambiguated.
- Creating a PendingIntent without FLAG_IMMUTABLE or FLAG_MUTABLE on API 31+ triggers IllegalArgumentException. Fix: Explicitly specify PendingIntent.FLAG_IMMUTABLE for notification intents unless mutation by the receiver is required.
- Launching a coroutine via
- Passing high-frequency accelerometer sensor data across the React Native bridge on every event overwhelms the serial queue -> Batch sensor updates using requestAnimationFrame or native throttlers.
- Capturing self strongly inside an asynchronous completion handler or escaping closure creates a strong reference cycle that leaks the parent UIViewController. Fix: Explicitly capture [weak self] or [unowned self] in the closure parameter list and guard unwrap self before accessing properties.
- Applying WindowInsets padding (e.g., systemBarsPadding()) multiple times in nested Compose layouts causes excessive padding and UI truncation. Fix: Consume insets via consumeWindowInsets() after applying them at the screen level, or use Scaffold's contentPadding.

