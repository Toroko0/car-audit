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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **RecyclerView Inconsistency Detected Crash**: Modifying the backing list of a `RecyclerView.Adapter` from a background thread while the UI is scrolling throws `InconsistencyDetectedException` -> Always apply list updates using `DiffUtil` on the main thread via `submitList()` in a `ListAdapter`.
- **Kotlin `@JvmInline value class` JSON serializer corruption**: Serializing `@JvmInline value class` DTOs with reflection-based Gson/Moshi without custom `TypeAdapter`s wraps primitives in extra objects (`{"id":"123"}` instead of `"123"`); use `kotlinx.serialization` or register custom adapters.
- Always reset `options.inJustDecodeBounds = false` before calling `BitmapFactory.decodeStream()`, `decodeFile()`, or `decodeResource()` when reusing a `BitmapFactory.Options` instance.
- **RELATIVE_PATH Compatibility**: MediaStore.Downloads.RELATIVE_PATH requires API 29+ -> Use standard File I/O paths on API <= 28
- **TextViewCompat AutoSize With wrap_content Width**: Enabling `TextViewCompat.setAutoSizeTextTypeWithDefaults()` (or `app:autoSizeTextType="uniform"`) on a `TextView` with `layout_width="wrap_content"` or `layout_height="wrap_content"` causes unpredictable text-size jumps or prevents shrinking -> Use fixed, `match_parent`, or `0dp` (constrained) dimensions when auto-sizing text.
- **Play In-App Review Quota No-Op**: Calling `ReviewManager.launchReviewFlow()` on a direct 'Rate Us' CTA or gating UI on submission fails silently when Play Store quota is exhausted; trigger only after positive milestones and never gate UI/rewards on it.
- **Custom Tabs `ActivityNotFoundException` crash**: Calling `CustomTabsIntent.launchUrl()` or `ACTION_VIEW` for `http/https` without catching `ActivityNotFoundException` crashes on Android TV/Wear/Automotive/minimal AOSP builds without a browser; wrap in `try-catch` with a graceful fallback.
- **EXIF orientation sideways render trap**: Decoding camera/gallery photos directly via `BitmapFactory.decodeFile()` ignores `ExifInterface.TAG_ORIENTATION` and renders portrait photos sideways on Samsung/OEM devices; read `TAG_ORIENTATION` to rotate or use Coil/Glide.
- **decodeResource Null**: Invalid resource ID returns null bitmap -> Fallback to placeholder if decodeResource returns null
- Prefer `WindowInsetsControllerCompat(window, decorView).hide(WindowInsetsCompat.Type.ime())` or pass a guaranteed attached `windowToken` instead of `activity.currentFocus?.windowToken` when hiding the soft keyboard.
- Hoist `rememberTextMeasurer()` in composition rather than constructing `TextMeasurer` inside `Canvas` or `drawBehind` draw scopes.
- **EditText setFilters Overwrites Existing InputFilters**: Assigning `editText.filters = arrayOf(InputFilter.LengthFilter(max))` directly overwrites any existing XML `android:maxLength`, `android:digits`, or custom `InputFilter`s already attached to the `EditText` -> Append to `editText.filters` (`editText.filters += newFilter`) rather than replacing the array.
