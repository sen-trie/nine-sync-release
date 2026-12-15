# Shared Node Library

Many generated node groups are the same from one effect to the next: the MMD camera, the object matrix, the conversion
from clip space back to object space, `mul(float4, float4x4)`, the HLSL helper `inv_pow`. Rebuilding them for every
effect would be slow and would fill every `.blend` with duplicates.

FX keeps them in one library file, **`mme_core.blend`**. Effects _append_ the groups they need from it instead of
building them. This page explains its contents and how FX maintains it across updates.

## What the library holds

Shared groups are those that every effect needs in the same form. In the code they are the groups that go through the library path (`mme_core_group`): looked up by key in the current file, then appended from the library, and only built when neither has them. The standard ones are:

<!-- prettier-ignore -->
| Group | Purpose |
|---|---|
| **Blender to MMD matrix** | converts an object's Blender matrix to the MMD row-vector convention |
| **Camera (MMD)** | view and projection matrices and camera position from Blender's active camera |
| **Clip to object (MMD)** | converts a clip-space position back to object space |
| **Light (MMD)** | light direction and colour for effects that read the light |
| **Particles to Instances**, **Particle Mesh** | the sprite-to-instance conversion and the optional particle replacement used by [particle passes](geometry-nodes-translation.md#particles-and-instance-editing) |
| **Strip Unused Vertex Attributes**, **Store Vertex Outputs (n)** | helpers that drop the shader-only attributes and store the varyings |
| **fn getRandom [GN]**, **fn inv_pow [GN]**, **fn inv_pow [SH]** | common HLSL helper functions for Geometry Nodes and Shader Nodes |
| **mul(float3, float3x3)**, **mul(float3, float4x4)**, **mul(float4, float4x4)** | matrix multiplication |

This list comes from what the code routes through the library; the groups actually present in a given `mme_core.blend` also depend on that file's version and on what you have imported.

The library can also contain groups for HLSL functions (`fn …`) and intrinsics (`in …`). The **Node Library** section in FX preferences shows how many groups in the current file are absent from the library.

=== "Geometry Nodes"

    <figure markdown="1">

    ![Shared Geometry Nodes groups in the FX library](../../../assets/images/ui/fx-library-geometry.webp){ width=1140 height=845 loading=lazy }

    <figcaption>Reuse camera and coordinate conversions across geometry passes.</figcaption>

    </figure>

=== "Shader Nodes"

    <figure markdown="1">

    ![Shared Shader Nodes groups in the FX library](../../../assets/images/ui/fx-library-shader.webp){ width=1080 height=915 loading=lazy }

    <figcaption>Shared shader groups let materials reuse the same calculations.</figcaption>

    </figure>

=== "Compositor"

    <figure markdown="1">

    ![Shared Compositor groups in the FX library](../../../assets/images/ui/fx-library-compositor.webp){ width=1298 height=816 loading=lazy }

    <figcaption>Add reusable effect groups to a compositor chain to process a render.</figcaption>

    </figure>

### What is *not* in the library

<!-- prettier-ignore -->
| Item | Owner and lifetime |
|---|---|
| The per-pass **wrapper** (`MME <pass label>`), the generated `MME Pass …`, `MME VS …` and `MME VS Particles …` groups | owned by the pass (tagged with an owner key); replaced when the pass is rebuilt; saved in the `.blend` |
| Your nodes in **Edit Source Mesh** and **Edit Final Geometry** | live inside the wrapper; captured and restored across rebuilds ([which edits survive](geometry-nodes-translation.md#which-edits-survive-rebuilds)) |
| The **Edit Particle Points** group | owner-keyed *stage* group (`mme_user_stage`), linked back into each rebuild, never deleted by cleanup, saved in the `.blend` |
| The **instanced material** and the pass's pixel-shader group | per-pass materials, regenerated on build ([Shader Translation](shader-translation.md#the-instanced-material)) |

## How building uses the library

FX looks up a shared group by key in the open file, then in the library. If neither contains it, FX builds the group in the open file. **Rebuild Standard** updates the standard library groups while keeping other groups already in the library.

## Keys and versions

FX uses a **key** to look up each node group in the shared library. For an HLSL function like `inv_pow`, the key includes a hash of the function definition. If two effects use the same name for different definitions, FX keeps their groups separate.

<!-- prettier-ignore -->
| Key | Group kind |
|---|---|
| `core:…:GN:v2` | fixed standard groups (camera, matrices, clip space) |
| `fn:<GN or SH>:<name>:<hash of the function>:v2` | an HLSL function, keyed by a hash of its definition |
| `in:<GN or SH>:<intrinsic signature>:v2` | an HLSL intrinsic |

The trailing **`:v2`** is `MME_CORE_VERSION`. Bumping it invalidates old groups.

## Where the file lives

<!-- prettier-ignore -->
| File | Role |
|---|---|
| `data/mme_core.blend` inside the add-on | the **bundled** library. **Read-only input**: the add-on never writes it |
| `mme_core.blend` in the add-on's user folder (`extension_path_user`, or Blender's datafiles folder `ninesync_fx` for a development install) | **your** library, the one FX reads. Survives add-on updates |

If the user folder cannot be created, the bundled file is used read-only and no new groups can be saved.

## Staying up to date

Once per session (and before the first library use), FX compares the bundled and the user library
(`mme_library_action`):

<!-- prettier-ignore -->
| Situation | Action |
|---|---|
| Your library is missing or empty | **replace**: install the bundled one |
| The bundled version is **newer** than yours | **replace** (your old file is kept as `mme_core.blend.bak`) |
| Same version, the bundled one has groups you lack | **merge**: bundled groups win duplicates; groups only you have (for example from Beamman's Thunder) stay |
| Same version, nothing new | **keep** |
| Your library is **newer** than the bundled one | **keep**, and read your file |

You can use different versions of FX with the same user folder. Older versions leave a newer library in place.

### Handling errors

- **Lock file.** Every change is done under `mme_core.blend.lock`. A lock left by a crash expires after **120 seconds**.
- **Replacing the library.** FX writes the new library to a temporary file and checks that every expected group key has the right version and that nested groups are intact. Before moving the new file into place, FX backs up the current library
  to `.bak` if it’s valid. If it’s damaged, FX keeps the existing backup.
- **Recovery.** If your library cannot be read, it is moved aside and the `.bak` is restored if it is good.
- **Fallback.** If anything fails, FX leaves your file alone and uses the bundled copy until Blender restarts.

## What this means for your files

- A `.blend` that uses an effect **appends the groups it uses**. It does not depend on your library afterwards, so you can send the file to someone else afterward.
- Editing a shared group in a `.blend` changes only that file's copy.
- If you delete `mme_core.blend` from the FX user folder, your saved Blender projects keep their node groups. The next time FX uses the library in a new session, it installs a fresh copy of the bundled groups. FX rebuilds any missing groups from imported effects as it needs them.

## Related pages

- Source: [`nodes/library_store.py`](https://github.com/sen-trie/nine-sync-fx/blob/master/nodes/library_store.py),
  [`nodes/standard_groups.py`](https://github.com/sen-trie/nine-sync-fx/blob/master/nodes/standard_groups.py),
  [`nodes/core_library.py`](https://github.com/sen-trie/nine-sync-fx/blob/master/nodes/core_library.py)
