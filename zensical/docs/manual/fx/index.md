---
hide:
  - toc
---

# FX Import

**FX Importer** brings MMD accessories (`.x`) into Blender, converts supported MME effects (`.fx`) for accessories and existing meshes, and provides bundled compositor groups.

## MME effect support

!!! warning "Support varies by effect"
    We haven't tested every MME effect, so this table is a general guide. Some effects may only partially convert or fail to convert, even in supported categories.

| MME effect category | NineSync FX support | Effect examples |
|---|---|---|
| Accessory geometry and particles | ✅ **Direct conversion** for supported `.x` + `.fx` effects, including sprite and mesh particles. | Beamman's Thunder lv2, Nuke2, Hit, Falling Stars |
| Model and material shaders | ✅ **Direct conversion** for supported `.fx` shaders, as editable materials on existing meshes. All three examples convert partially. | ToonDX, PowerShader, AdultShader, SeriousShader |
| Mesh deformation | ✅ **Direct conversion** for supported vertex effects, as Geometry Nodes modifiers on existing meshes.| FunyaFunya, MobClone, Clone Scatter |
| Full-screen post-processing | 🟡 **Compositor groups** for selected effects. | AutoLuminous Basic, AutoLuminous Full, Diffusion, HgDOF, ToneMap v2 |
| Shadows and outlines | 🟡 **Compositor groups** for selected screen-space effects. FX skips dedicated MME shadow, depth and edge passes. | HgSSAO, o_PixelEdgeBlur, o_SSAO |
| GPU simulations | 🟡 **Limited support** for selected particle-buffer effects through Geometry Nodes. Persistent MME simulation buffers are unsupported. | KiraKira Snow, KiraKira Heart |
| Off-screen scene capture | ❌ **Unsupported** for passes that need MME scene captures, including WorkingFloor's reflection. | WorkingFloor, MirrorWater, MaskMirror |
| Full rendering pipelines | ❌ **Unsupported** for complete MME renderers. | Ray-MMD, sdPBR, ikPolishShader |

## Recommended to learn in this order

<div class="grid cards" markdown>

- **1. [Getting Started](import.md)**

    Import an accessory or apply an effect to a mesh you already have.

- **2. [Geometry Nodes Setup](geometry-nodes/index.md)**

    The settings that control how heavy effects are built and baked.

- **3. [Shader Nodes Setup](shader-nodes.md)**

    The appearance of a selected effect: parameters, linked objects, opacity, the pass material.

- **4. [Compositor Assets](compositor-assets.md)**

    Add selected MME effects in Blender's compositor, including AutoLuminous.

- **5. [How FX Works](how-it-works/index.md)**

    The pipeline from `.x`/`.fx` to nodes. Read if you want a deeper understanding of how the node generation works.

</div>

## Limitations

- Direct accessory conversion skips MME full-screen passes that depend on MMD's renderer. Use the [bundled compositor groups](compositor-assets.md) for selected post-process effects.
- MME effects of binary `.x` files cannot be processed.
- **Not every vertex or pixel shader can be translated.** In that instance, FX uses a fallback; see [Geometry Nodes translation](how-it-works/geometry-nodes-translation.md#when-an-operation-cannot-be-translated)
  and [Shader translation](how-it-works/shader-translation.md#unsupported-operations-and-approximations).
- Effects cannot be guaranteed to look identical to MMD, due to difference in render engines, drawing order and lighting.
