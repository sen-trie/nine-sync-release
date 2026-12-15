# Geometry Nodes Setup

The **vertex shader** of an MME effect decides where every vertex of the accessory ends up (spread, wobble, billboard, trail…). FX compiles that shader into **Geometry Nodes** so effects move, deform and render in Blender without running Python on every frame.

## FX Settings

These options are in the **Settings** sub-panel of the **NineSync: Accessory Effects** panel. Some are shown only for the backend they apply to.

=== "Geometry Nodes"

    <figure markdown="1">

    ![Geometry Nodes settings with Per-Particle Shader Stage and Transparency Order](../../../assets/images/ui/fx-settings-geometry.webp){ width=437 height=245 loading=lazy }

    <figcaption>Transparency Order controls how overlapping copies of an effect are drawn.</figcaption>

    </figure>

=== "Python"

    <figure markdown="1">

    ![Python backend settings with Live Effect Preview enabled](../../../assets/images/ui/fx-settings-python.webp){ width=437 height=220 loading=lazy }

    <figcaption>Live Effect Preview recalculates Python passes as you scrub the timeline.</figcaption>

    </figure>

<!-- prettier-ignore -->
| Setting | Why FX exposes it | Affects |
|---|---|---|
| **Effect Backend** (Geometry Nodes / Python) | Some vertex shaders cannot be expressed in nodes; Python can run any of them, slowly | how every pass is built |
| **Effect Density** | Heavy effects draw tens of thousands of copies; scrubbing at a fraction is much faster. 1 matches MMD | loop counts of every pass |
| **Geometry Tolerance** | Long ribbons and rings are built from thousands of rows; rows the shader can recreate by interpolation can be merged. 0 keeps every row | strip simplification ([Culling](../how-it-works/culling.md#strip-simplification)) |
| **Build Memory** (Low / Balanced / High) | Analysis of huge effects uses temporary arrays; Low trades build time for RAM. The result is identical | analysis batch sizes only |
| **Auto Rebuild** | Rebuilding a heavy effect can take minutes, so it is off by default | whether geometry-changing edits rebuild by themselves |
| **Detailed Build Log** | Logs every changed input behind a rebuild, rebake or skip | the log only |
| **Pre-cull Cache** | Caches the visibility analysis so a rebuild can reuse it ([Cache](../how-it-works/cache.md)) | analysis speed |
| **Per-Particle Shader Stage** (Geometry Nodes backend, on by default) | For effects that copy a mesh many times, runs the part of the vertex shader that depends only on the copy once per copy instead of once per vertex. The picture is the same; turn it off only to compare against the plain per-vertex graph. Changing it rebuilds only the affected looped passes | looped Geometry Nodes passes ([how](../how-it-works/geometry-nodes-translation.md#2-the-per-particle-shader-stage)) |
| **Transparency Order** (Geometry Nodes backend) | How a looped effect whose copies move rigidly is drawn: **Full Shader**, **MMD Order** (default) or **Blender Sorted**. An accessory's **Effect Controls** can override the scene value. Takes effect at once, with no rebuild | only eligible textured or translucent looped passes ([how](../how-it-works/geometry-nodes-translation.md#transparency-order)) |
| **Live Effect Preview** | Python passes recompute on every frame change; turn it off to scrub faster. Shown only with the Python backend | Python passes only |

### Choosing a backend

|                      | Geometry Nodes (default)              | Python                                                 |
| -------------------- | ------------------------------------- | ------------------------------------------------------ |
| Runs                 | inside Blender's node evaluator       | numpy, from a frame-change handler                     |
| Per-frame cost       | no Python per frame                   | Python per frame, unless baked                         |
| Renders and baking   | native                                | recomputed per frame                                   |
| Which vertex shaders | those expressible as nodes            | any the interpreter can run                            |
| Editable             | you can open and change the node tree | the geometry is written into the mesh, no tree to edit |

**You rarely, if ever, need to choose Python.** FX automatically falls back to Python for a single pass whose vertex shader cannot be compiled.

## Rebuilding

Press **Rebuild Changed Effects** after changing something that alters geometry. A rebuild only redoes the passes whose
inputs changed; the others keep their objects, node trees, visibility, keys and bakes.

- **Force Rebuild All** ignores recorded inputs and rebuilds every pass.
- The button turns red when an effect is **out of date**: a geometry-changing parameter was edited while **Auto
  Rebuild** is off.
- **Clear Effect Caches** (trash icon) deletes the caches so the next build analyses everything from scratch.

What counts as "changed" is documented with the architecture:
[Incremental rebuilds](../how-it-works/index.md#incremental-rebuilds).

## Inspecting and repairing

**Selected Effect > Effect Details** has three tabs:

- **Linked Objects**: objects, bones and morphs the effect reads.
- **Passes**: every pass, whether it runs on **Geometry Nodes** or **Python**, loop counts and flags. Full-screen passes
  that were skipped are listed here.
- **Selected Pass** shows the backend, vertex outputs, material inputs and generated data for the selected pass.

For editing controls, open **Selected Effect > Pass Details**. Particle passes also offer **Edit Particle Instances**. See [Pass Material](../shader-nodes.md#pass-material) for gamma and emission.

=== "Passes"

    <figure markdown="1">

    ![Thunder passes and their Geometry Nodes backends](../../../assets/images/ui/fx-passes.webp){ width=437 height=560 loading=lazy }

    <figcaption>Check which backend runs each pass before troubleshooting an effect.</figcaption>

    </figure>

=== "Selected Pass"

    <figure markdown="1">

    ![MainThunder pass with its vertex outputs, material inputs and generated data](../../../assets/images/ui/fx-selected-pass.webp){ width=437 height=240 loading=lazy }

    <figcaption>Inspect the data that flows from the selected geometry pass to its material.</figcaption>

    </figure>

### Editing the generated nodes

**Enable Geometry Node Editing** (per pass, viewport only) shows the live node tree instead of the stored bake so that your edits appear at once; renders ignore it and keep reading the bake. It is not the same as **Live Effect Preview**, which only controls whether *Python-backend* passes recompute when the frame changes.

A typical loop: turn on **Enable Geometry Node Editing**, edit in the stage frames (**Edit Source Mesh**, **Edit Final Geometry**, or **Edit Particle Instances** for particle sprites), check the viewport, then press **Bake Changed**. The panel warns "Edits are not baked yet: Bake Changed" while the bake is stale.

<figure markdown="1">

![Generated Geometry Nodes graph for an effect pass](../../../assets/images/ui/fx-geometry-nodes.webp){ width=1310 height=326 loading=lazy }

<figcaption>Edit the generated node tree to change how the effect moves and deforms.</figcaption>

</figure>

## Baking

Baking stores the evaluated geometry for every frame, so playback and rendering read stored data instead of evaluating
the effect. Open the **Scene Bake** sub-panel.

=== "Packed in .blend"

    <figure markdown="1">

    ![Scene Bake storing frames in the Blender file](../../../assets/images/ui/fx-bake-packed.webp){ width=437 height=138 loading=lazy }

    <figcaption>Pack bakes into the Blender file to keep them with the project.</figcaption>

    </figure>

=== "Disk"

    <figure markdown="1">

    ![Disk bake folder with Folder per Pass available](../../../assets/images/ui/fx-bake-disk.webp){ width=437 height=212 loading=lazy }

    <figcaption>Save bakes to disk and optionally give each pass its own folder.</figcaption>

    </figure>

=== "Shared disk cache"

    <figure markdown="1">

    ![Share Bakes enabled with the Clear Shared Bakes button](../../../assets/images/ui/fx-bake-shared.webp){ width=437 height=212 loading=lazy }

    <figcaption>Share Bakes lets projects reuse matching disk bakes.</figcaption>

    </figure>

| Control                                | What it does                                                                                                                                                                              |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Store**                              | **Packed in .blend** keeps bakes in the file; **Disk** writes them to the **Bake Folder**                                                                                                 |
| **Bake Folder**                        | Disk bakes go here. Default `//mme_bake/`                                                                                                                                                 |
| **Share Bakes** (disk only)            | Keeps bakes in the shared cache, named by what they were baked from, so another project with the same effect and animation reuses them ([Cache](../how-it-works/cache.md#shared-bake-store)) |
| **Folder per Pass** (disk, not shared) | Each pass bakes to its own folder named after the `.blend` and pass, so copies of the file never overwrite each other's bakes                                                             |
| **Bake Changed**                       | Bakes only passes whose stored bake no longer matches their inputs                                                                                                                        |
| **Force Rebake All**                   | Rebakes everything                                                                                                                                                                        |
| **Clear All**                          | Removes every bake; passes evaluate live again                                                                                                                                            |

The frame range is the scene's frame range. **Clear Shared Bakes** (disk and sharing on) empties the shared store.

<figure markdown="1">

![Selected Effect reporting that all ten Thunder passes are baked](../../../assets/images/ui/fx-bake-result.webp){ width=437 height=125 loading=lazy }

<figcaption>Check the bake status before rendering to confirm that every pass is ready.</figcaption>

</figure>

<!-- prettier-ignore -->
!!! tip "Bake memory"
    Blender keeps every baked frame of a pass in RAM, including disk bakes. FX drops the attributes that only the
    material needs before the Bake node to reduce that, but very heavy effects over long frame ranges still need plenty of
    RAM while baking.

## Add-on Preferences

In the extension's preferences (**Edit > Preferences > Add-ons**). Standalone FX has its own page; the Bundled extension shows one NineSync page with Core and FX sections:

=== "Standalone FX"

    <figure markdown="1">

    ![FX Importer preferences with cache limits and the node library](../../../assets/images/ui/fx-preferences.webp){ width=671 height=508 loading=lazy }

    <figcaption>Set storage limits for the FX cache and shared bakes.</figcaption>

    </figure>

=== "Bundled"

    <figure markdown="1">

    ![NineSync preferences with Core import scale and FX cache settings](../../../assets/images/ui/fx-preferences-bundled.webp){ width=671 height=398 loading=lazy }

    <figcaption>Manage the default import scale and FX cache limits in the same preferences panel.</figcaption>

    </figure>

| Preference                 | Default                          | Meaning                                                                                                                                |
| -------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Cache Folder**           | empty = a folder belonging to the installed extension | Where parsed `.x` geometry, pre-cull, strip and gate results and shared bakes are kept. The standalone FX and the Bundled extension have different default folders, so set the same folder in both to share it |
| **Cache Limit (MB)**       | 512                              | Least recently used cache files are deleted above this                                                                                 |
| **Shared Bake Limit (MB)** | 4096                             | Least recently used shared bakes are deleted above this                                                                                |

## Core Node Library

Shared node groups live in a library file, `mme_core.blend`. Most users never touch this. See
[Shared Node Library](../how-it-works/shared-library.md) for what it holds. Open **Node Library** in the FX preferences to check the library path and group counts.

<figure markdown="1">

![Node Library path, group counts and buttons to open or rebuild the library](../../../assets/images/ui/fx-node-library.webp){ width=659 height=151 loading=lazy }

<figcaption>Compare the groups in your project with the library before rebuilding the standard groups.</figcaption>

</figure>

- **Open FX Library .blend** opens the file FX reads and writes.
- **Rebuild Standard** rebuilds the standard groups for your Blender version while keeping groups from imported effects. Use it if effects stop building after a Blender update.
