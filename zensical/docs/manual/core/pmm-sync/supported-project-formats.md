# Supported Project Formats

In the **NineSync** tab, select [Import Project](index.md#using-pmm-sync), choose a file and review the models to link. Confirm with **Import Project**. After saving changes in MMD, use **Preview** to review the update and **Sync Now** to apply it.

Core reads the projects and their referenced files. To export a Blender scene as a new MMD project, use [Create PMM](../pmm-create/index.md).

| Source | What syncs | Files to keep |
|---|---|---|
| MikuMikuDance `.pmm` (`0002`) | Model motion and morphs, camera, light and audio. FX handles supported accessories and effects. | Keep the PMM with its models, audio and accessory files. Keep the matching `.emm` beside the PMM for effect assignments. |
| MMDX12 Studio `.mmdxproj` | Model motion, camera, light and audio. Core also syncs PMX and PMD prop placement, parent switches, visibility and keyed material opacity. FX handles supported `.x` accessory tracks. | Keep referenced VMDs beside the manifest and preserve relative paths to models and audio. |
| nanoem `.nmm` or `.nma` | Model motion, shared camera, global light and audio. FX handles supported `.x` accessories. | Keep the referenced models and motion files with an `.nmm`. NineSync extracts `.nma` assets into a project cache in Blender's user data directory. |
| MikuMikuStudio `.pmm` (`0002` or `0003` with a recognized footer) | Supported project animation, including negative-frame keys at their original frame positions. Core restores Unicode model, bone and morph names. | Keep referenced project assets available alongside the PMM or at their saved paths. |

## MMDX12 Studio

**Import Project** gives each Studio model slot its own Blender target, even when several slots use the same file. Review **Preview** for channels that require Studio before relying on the synced scene in Blender.

## nanoem

- If your editor saves a macOS `.nanoem` project, export it to `.nma` for NineSync.
- For a project converted from a stock MMD PMM, enable **Options > PMM Bone Visibility for nanoem** and run **Sync Now** to apply MMD's hidden FK bone rules. Leave this option off for native nanoem playback.
- **Sync Model Constraints** imports outside-parent bindings from project or referenced NMD motion. Each attachment follows the target bone until the source's unbound key. `NineSyncLog` reports bindings skipped because of a bone dependency cycle.
- When the shared camera or global light has no animation keys, Core uses the saved camera or light. Orthographic framing uses Blender's render aspect and preserves animated scale.

## MikuMikuStudio and MMDModern

For MikuMikuStudio files, check **Preview** for extension data that needs the original editor, including negative bone scale matrices and renderer settings.

For MMDModern, open the main PMM to sync scene 1. To sync another scene, export that scene as a standalone PMM in MMDModern, then open it in NineSync.
