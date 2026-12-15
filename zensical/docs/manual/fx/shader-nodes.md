# Shader Nodes Setup

The **pixel shader** of an MME effect decides the colour and transparency of each pixel. FX turns it into **Shader Nodes**, so the effect renders with Blender's own materials. Each effect pass gets its own material.

<figure markdown="1">

![Generated shader graph connecting the effect inputs to the material output](../../assets/images/ui/fx-shader-nodes.webp){ width=1310 height=418 loading=lazy }

<figcaption>The generated shader controls the colour and transparency of each pixel.</figcaption>

</figure>

### Tr and Si

Effects read the accessory's **Tr** and **Si** through drivers. `Si` is multiplied by the accessory unit (10).

### Effect Parameters

Every plain `float`, `int` or `bool` value (and small vector such as a colour) that the `.fx` declares with an initial
value or a UI annotation becomes an editable property on the root, named `mmeP_<ParameterName>`. They are listed in
**Effect Parameters**:

<figure markdown="1">

![Thunder colour and particle controls with wrench icons beside geometry parameters](../../assets/images/ui/fx-effect-parameters.webp){ width=437 height=321 loading=lazy }

<figcaption>A wrench marks parameters that require a geometry rebuild after editing.</figcaption>

</figure>

<!-- prettier-ignore -->
| Icon | Meaning |
|---|---|
| wrench | The parameter changes **geometry** (the vertex shader reads it, or it is a loop count). Editing it marks the effect out of date; rebuild to apply, or turn on **Auto Rebuild** |
| link | A **controller** takes over this parameter while it is linked and enabled. The row is greyed out |
| none | A live value. Pixel-shader values and most Geometry Nodes values are driven, so edits show immediately |

### Linked Objects

Effects often read other things in the MMD scene with `CONTROLOBJECT`: a controller model's morph, a bone, another
accessory. **Linked Objects** lists each one and what it was matched to:

<figure markdown="1">

![Linked Objects showing controller morphs matched to live shape keys](../../assets/images/ui/fx-linked-objects.webp){ width=564 height=365 loading=lazy }

<figcaption>Link controller morphs to shape keys so the effect responds to their animation.</figcaption>

</figure>

| Shown as         | Meaning                                         |
| ---------------- | ----------------------------------------------- |
| this accessory   | the accessory's own transform, **Tr** or **Si** |
| object / model   | another object in the scene                     |
| morph (keyed)    | a morph slider, keyed on the accessory root     |
| shape key (live) | read live from a shape key on a mesh            |
| bone             | a bone of an armature                           |
| **missing**      | no match; the effect uses fixed values          |

For a **missing** link, use the eyedropper (**Assign Controller**) to choose the object or bone. The assignment is saved
with the accessory. A control that reads another object also gets a _use_ switch you can key to turn it on and off.

### Pass Material

In **Selected Effect > Pass Details**, **Pass Material** edits the last two nodes of the generated material on their own
sockets:

<figure markdown="1">

![Pass Material with Gamma and Emission controls for MainThunder](../../assets/images/ui/fx-pass-material.webp){ width=437 height=182 loading=lazy }

<figcaption>Adjust Gamma to change the colour response and Emission to control brightness.</figcaption>

</figure>

| Control                  | Node it edits                                | Origin                                                                  |
| ------------------------ | -------------------------------------------- | ----------------------------------------------------------------------- |
| **Gamma**                | the _Gamma_ node after the effect's colour   | FX applies MMD's gamma of 2.2 to the effect's colour                    |
| **Emission**             | the _Emission_ node's Strength               | the effect's colour is output as emission (light), not as a lit surface |
| **Produce Diffuse Rays** | the object's _visible diffuse_ flag (Cycles) | lets the pass light nearby surfaces when the scene has diffuse bounces  |

When a pass has several materials, each is listed under its own name, so the values are set per material. For branch-specific rendering edit the material nodes in the Shader Editor.

## Rendering

- **EEVEE is the recommended render engine for most users.** Effect materials use blended transparency (additive and multiply modes included).
- **Cycles can work**, but some effects do not display properly since they heavily rely on many alpha planes. Several stacked transparent layers can
  render black until you raise **Transparent** bounces in the render settings.
    - Though, one advantage of  Cycles is that _Produce Diffuse Rays_ lets an   effect pass light surrounding objects (which is impossible for blended effects in EEVEE).

## Textures

Textures are looked up beside the `.x`/`.fx`, using the paths the effect names (`ResourceName`). The lookup ignores
case and, if the exact name is not found, tries the same name with another image extension. A texture that cannot be found reads as transparent
black, so the pass still builds but that layer shows nothing.
