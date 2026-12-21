---
hide:
  - toc
---

# FX Import

**FX Importer** brings MMD accessories (`.x`) into Blender, converts supported MME effects (`.fx`) for accessories and existing meshes, and provides bundled compositor groups.

## MME effect support

| MME effect category | NineSync FX support | Effect examples |
|---|---|---|
| Accessory geometry and particles | ✅ **Direct conversion.** [Import the `.x` accessory](import.md#import-fx-directly) with its `.fx` file. FX converts supported geometry passes into Geometry Nodes and materials. | Beamman's Thunder lv2, Nuke2, Hit |
| Model and material shaders | ✅ **Direct conversion.** [Apply a supported `.fx` to an existing mesh](import.md#apply-an-effect-to-an-existing-mesh) to convert the pixel shader into an editable Blender material. All three examples convert partially. | ToonDX, Half Lambert, Phong |
| Mesh deformation | ✅ **Direct conversion.** The same mesh workflow converts supported vertex effects into Geometry Nodes modifiers. FunyaFunya converts partially. | FunyaFunya, animated vertex waves, morph-controlled displacement |
| Full-screen post-processing | 🟡 **Compositor only.** Selected screen-space effects are available as prebuilt compositor groups. Direct conversion is not supported. Connect Blender images or render passes to a group from the [bundled library](compositor-assets.md). | AutoLuminous, Diffusion, HgDOF, ToneMap v2 |
| Shadows and outlines | 🟡 **Compositor only.** Selected screen-space shadows and outlines are available as prebuilt compositor groups. FX skips dedicated `shadow`, `zplot` and `edge` passes during direct conversion. | HgSSAO, o_PixelEdgeBlur, o_SSAO |
| Off-screen scene capture | ❌ **Unsupported.** FX skips passes that need a capture produced by MME, including WorkingFloor's reflection. | WorkingFloor, MirrorWater, MaskMirror |
| GPU simulations | 🟡 **Partial support** for selected particle-buffer effects through Geometry Nodes. Persistent MME simulation buffers remain unsupported. | KiraKira Snow, KiraKira Heart |
| Full rendering pipelines | ❌ **Unsupported.** Complete MME renderers coordinate multiple passes and buffers across the scene. | Ray-MMD, sdPBR, ikPolishShader |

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
