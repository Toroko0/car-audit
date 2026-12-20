---
id: technology/software/mobile/native-and-cross-platform-part-4
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-4", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Native And Cross Platform (Part 4)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 4).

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
- **[Compose `testTag` UIAutomator invisibility]**: - **Compose `testTag` UIAutomator invisibility**: Applying `Modifier.testTag(...)` without `Modifier.semantics { testTagsAsResourceId = true }` on the root `ComposeView`/`Scaffold` hides test tags from UIAutomator, Appium, and Maestro; enable `testTagsAsResourceId = true`.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[Compose testTag Invisible to UI Automator Without testTagsAsResourceId]**: Applying `Modifier.testTag()` in Jetpack Compose does not expose resource IDs to external black-box tools like UI Automator or Appium (`By.res(...)`) unless `testTagsAsResourceId = true` is set -> Set `Modifier.semantics { testTagsAsResourceId = true }` on a root-level container (`Scaffold` or `Surface`) so all nested `testTag`s map to `By.res(packageName, tag)`.
- Always pair `maxLines` on Compose `Text(...)` with `overflow = TextOverflow.Ellipsis` when truncation should be indicated to the user.
- **[Compose `TextField` asynchronous mutation conflict]**: - **Compose `TextField` asynchronous mutation conflict**: Overwriting active `TextField` state from background Flow/WebSocket emissions while the user is typing reverts keystrokes; keep active input in local UI state and sync on focus loss or submit.
- **[Compose `TextField` cursor jump trap]**: - **Compose `TextField` cursor jump trap**: Filtering or formatting a plain `String` inside `onValueChange` loses cursor position and jumps the cursor to the end on every keystroke; use `TextFieldValue` and preserve `TextRange` selection.
- **[Compose TextField Cursor State Reset]**: Passing a raw `String` to `TextField` while updating it asynchronously can cause cursor jumping or state reset -> Use `TextFieldValue` to explicitly manage the selection/cursor state along with the text content.
- Set `singleLine = true` (rather than only `maxLines = 1`) on Compose `TextField` / `BasicTextField` when single-line input is required.
- Clamp `TextFieldValue.selection` to `0..newText.length` whenever shortening or filtering `TextFieldValue.text` inside `onValueChange`.
- Preserve `TextFieldValue.composition` (and `selection`) when updating `TextFieldValue` state in Compose instead of reconstructing `TextFieldValue(text = ...)` with default `composition = null`.
- **[Compose touch target shrinkage]**: - **Compose touch target shrinkage**: Chaining `Modifier.clickable` before `Modifier.padding` binds the hit area only to the inner content, shrinking targets below the 48dp accessibility minimum; apply `padding` before `clickable` so padding expands the touch target.
- **[Compose `ViewModel` method reference instability]**: - **Compose `ViewModel` method reference instability**: Passing `viewModel::onAction` or lambdas capturing unstable types into child composables bypasses donut-hole skipping and triggers redundant recompositions; wrap in `remember { { viewModel.onAction() } }` or mark state `@Immutable`/`@Stable`.
- Ensure custom `OffsetMapping.originalToTransformed(offset)` returns a value in `0..transformedText.length` and `transformedToOriginal(offset)` returns a value in `0..originalText.length` for every input offset, including `0` and `text.length`.
- Do not use `Modifier.weight()` on children of a `Column` with `Modifier.verticalScroll(...)` (or `Row` with `horizontalScroll(...)`); use fixed/intrinsic sizing or `LazyColumn` instead.
- **[Compose WindowInsets.ime.getBottom(density) Composition-Phase Recomposition]**: Reading `WindowInsets.ime.getBottom(LocalDensity.current)` directly in the composition body forces full recomposition on every frame of the keyboard animation -> Prefer `Modifier.imePadding()` (which defers reads to layout), or wrap `WindowInsets.ime.getBottom(density) > 0` in `remember { derivedStateOf { ... } }`.
- **[Waterfall Insets]**: Ignoring waterfall insets on curved screens clips UI -> Apply WindowInsets.waterfall to padding if rendering edge-to-edge
- **[getActiveNetworkInfo Deprecated]**: Returns stale legacy info -> Migrate to getNetworkCapabilities(getActiveNetwork())
- Calling ConnectivityManager bindProcessToNetwork with null network handle after cellular fallback fails to unbind process sockets. Always pass null to bindProcessToNetwork explicitly when cellular network disconnects.
- Invoking ConnectivityManager reportNetworkConnectivity on invalid Network handles or without ACCESS_NETWORK_STATE permission throws SecurityException. Validate active Network handle before reporting evaluation status.
- **[ContentProvider call]**: Unimplemented call() throws UnsupportedOperationException -> Override call() or avoid invoking custom methods on remote providers
- **[ContentProvider getType]**: Returning null breaks strict intent resolution -> Return a valid MIME type or '*/*' if unknown
- **[ContentProviderClient Missing close or release Leak]**: Acquiring a `ContentProviderClient` via `contentResolver.acquireContentProviderClient()` without calling `close()` (API 24+) or `release()` (API < 24) in a `finally` / `use {}` block leaks the binder reference and keeps the remote provider process alive -> Always wrap `ContentProviderClient` in `try { ... } finally { client.close() }` (or `release()` on API < 24).
- Passing a pre-cancelled CancellationSignal to ContentResolver query throws OperationCanceledException at invocation time. Catch OperationCanceledException when performing async background content queries.
- **[Coroutine sibling cancellation cascade]**: - **Coroutine sibling cancellation cascade**: Launching parallel child coroutines inside `CoroutineScope(Job())` or `coroutineScope { }` causes one failed child to cancel all siblings; use `SupervisorJob()` or `supervisorScope { }` to isolate sibling failures.
- **[CustomTabsClient Missing unbindService Leak]**: Calling `CustomTabsClient.bindCustomTabsService()` in `onStart()`/`onCreate()` without calling `context.unbindService(connection)` in `onStop()`/`onDestroy()` leaks the `CustomTabsServiceConnection` -> Pair every `bindCustomTabsService()` with `unbindService()` on lifecycle teardown, and check `CustomTabsClient.getPackageName()` before binding so devices without a Custom Tabs provider do not fail.
- **[DownloadManager URI]**: Only HTTP/HTTPS schemas are supported -> Reject data:// or file:// URIs before enqueueing
- Using DownloadManager Request setDestinationInExternalPublicDir on API 29+ without scoped storage compliance throws IllegalArgumentException. Use setDestinationInExternalFilesDir or MediaStore downloads URI instead.
- **[openDrawer Gravity]**: Passing wrong gravity crashes -> Use GravityCompat.START/END matching the drawer's layout_gravity
- **[EditText setFilters Overwrites Existing InputFilters]**: Assigning `editText.filters = arrayOf(InputFilter.LengthFilter(max))` directly overwrites any existing XML `android:maxLength`, `android:digits`, or custom `InputFilter`s already attached to the `EditText` -> Append to `editText.filters` (`editText.filters += newFilter`) rather than replacing the array.
- **[Emoji2 Bundled Config Fallback]**: Relying solely on `FontRequestEmojiCompatConfig` without a fallback renders modern Unicode emojis as tofu boxes (`?`) offline or without Play Services; bundle `emoji2-bundled` or provide `BundledEmojiCompatConfig`.
- **[`firstVisibleItemScrollOffset` Side-Effect Thrashing]**: Passing `lazyListState.firstVisibleItemScrollOffset` as a `LaunchedEffect` key cancels and restarts the coroutine on every pixel of scroll -> Use `snapshotFlow { lazyListState.firstVisibleItemScrollOffset }` inside `LaunchedEffect(Unit)` with `.distinctUntilChanged()` or `.debounce()`.
- **[setTargetFragment Deprecated]**: State restoration fails with target fragments -> Migrate to setFragmentResultListener for Fragment-to-Fragment communication
- **[getItem Deprecated]**: ViewPager/FragmentPagerAdapter is deprecated -> Migrate to ViewPager2 and FragmentStateAdapter
- **[saveState Bundle Limit]**: Too many fragments inflate state bundle size -> Limit offscreen pages or use ViewPager2 with RecyclerView limits
- **[Gradle Compose BOM Version Skew `NoSuchMethodError`]**: Using `platform(libs.compose.bom)` in the `app` module while omitting it in feature or library modules resolves mismatched Compose artifact versions and crashes with `NoSuchMethodError` at runtime -> Declare `implementation(platform(libs.compose.bom))` uniformly across every Compose module or via a convention plugin.
- **[Font.Builder setWeight]**: Weight must be between 1 and 1000 -> Clamp weight values to prevent exception during font construction
- **[Hardware Bitmap Crash on Software Canvas (API 26+)]**: Drawing a `Bitmap.Config.HARDWARE` bitmap (the default in Coil/Glide on API 26+) onto a software `Canvas` or `LAYER_TYPE_SOFTWARE` view throws `IllegalArgumentException: Software rendering doesn't support hardware bitmaps` -> Disable hardware bitmaps (`allowHardware(false)` in Coil / `disallowHardwareConfig()` in Glide) or copy to `Bitmap.Config.ARGB_8888` before software drawing, and use `PixelCopy` for view snapshots.
- **[Hilt EntryPoint]**: Accessing before onCreate() fails -> Call EntryPointAccessors.fromActivity after Activity.onCreate() is called
- **[Hilt Multibindings Missing intoSet]**: Declaring set multibindings in Hilt @Module without @IntoSet or @ElementsIntoSet annotations causes empty collection injection at runtime. -> Annotate all multibinding provider methods with @IntoSet or @ElementsIntoSet.
- **[fromHtml Deprecated]**: Missing styling flags -> Migrate to Html.fromHtml(text, Html.FROM_HTML_MODE_LEGACY)
- Passing untrusted external content Uri to ImageDecoder createSource without verifying read permission grants throws SecurityException at decode time. Verify FLAG_GRANT_READ_URI_PERMISSION or test ContentResolver openInputStream authorization first.
- **[InstallReferrerClient Missing endConnection Leak]**: Calling `InstallReferrerClient.startConnection()` without calling `endConnection()` after reading `installReferrer` or on `onInstallReferrerServiceDisconnected()` leaks the bound Play Store AIDL service connection -> Call `referrerClient.endConnection()` in `finally` / after `getInstallReferrer()` succeeds, and guard against calling `getInstallReferrer()` before `InstallReferrerResponse.OK`.
- **[Intent Chooser Title]**: Title parameter is ignored on Android 10+ -> Pass EXTRA_TITLE as a string extra on the intent itself
- **[Intent `selector` Bypass Filter]**: Validating only `intent.action` and `intent.data` misses malicious payloads hidden in `intent.selector` -> Reject or sanitize `intent.selector` identically to the root `Intent` before processing.
- **[IPv6-only cellular network IPv4 blackhole]**: - **IPv6-only cellular network IPv4 blackhole**: Hardcoding IPv4 literals (e.g., `8.8.8.8`) for pings or backend calls bypasses carrier DNS64/NAT64 on IPv6-only cellular networks and fails with `ENETUNREACH`; always use FQDNs.
- **[`kotlinx.serialization` unknown key production crash]**: - **`kotlinx.serialization` unknown key production crash**: Using default `Json { }` (`ignoreUnknownKeys = false`) crashes Android/KMP clients with `UnknownFieldException` whenever a backend adds a new JSON field; configure `Json { ignoreUnknownKeys = true; coerceInputValues = true }`.
- **[LauncherApps Callback Leak on Teardown]**: Registering a `LauncherApps.Callback` via `launcherApps.registerCallback()` without calling `unregisterCallback()` on teardown leaks `Activity`/`Service` references and binder callbacks -> Pair `registerCallback()` with `launcherApps.unregisterCallback(callback)` in `onDestroy()`/`onStop()`.
- **[Lint `abortOnError = false` ship-blocker]**: - **Lint `abortOnError = false` ship-blocker**: Setting `lint { abortOnError = false }` or `checkReleaseBuilds = false` silently ships `MissingPermission`, `NewApi`, and `ExportedReceiver` bugs; use `lint { baseline = file("lint-baseline.xml") }` instead.
- **[postValue Loss]**: Rapid postValue calls drop intermediate states -> Use SingleLiveEvent/Channels for events, or switch to main dispatcher and use setValue
- **[Local AAR transitive dependency blackhole]**: - **Local AAR transitive dependency blackhole**: Including a local `.aar` via `implementation(files("libs/sdk.aar"))` omits its `.pom` transitive dependencies and causes runtime `NoClassDefFoundError`; declare all required transitive dependencies explicitly or host in a Maven repo.
- **[GPS_PROVIDER Disabled]**: Requesting updates from disabled provider fails silently -> Check isProviderEnabled() and prompt user to enable location

