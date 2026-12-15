# Getting Started

## Before you start

- Keep the `.x`, its textures and any `.fx` together in their **original folder structure**. Effects usually look for
  textures with relative paths such as `../Texture/Line.png`.
- **EEVEE** is recommended for starting out. Cycles can work but needs per-effect adjustments (see [Shader Nodes Setup](shader-nodes.md#rendering)).

## Import FX directly

1. Choose **File > Import > MMD Accessory (.x)** and select the file, or use **Import MMD Accessory** in the NineSync panel.

    <figure markdown="1">

    ![MMD Accessory (.x) highlighted in the Blender File > Import menu](../../assets/images/ui/fx-import-menu.webp){ width=490 height=665 loading=lazy }

    <figcaption>Import an accessory directly from an .x file without opening a PMM project.</figcaption>

    </figure>

2. If a matching `.fx` sits beside the `.x`, FX uses it automatically. To choose a different file, open **Accessory Directory** and use the file picker beside the accessory.

Select the accessory in **Accessories (.x)** to inspect its **Selected Effect** controls. FX builds one object per supported effect pass.

<figure markdown="1">

![Thunder accessory selected with effect parameters and pass details expanded](../../assets/images/ui/fx-sidebar.webp){ width=471 height=864 loading=lazy }

<figcaption>Select an accessory to adjust its effect parameters and inspect individual passes.</figcaption>

</figure>

## Apply an effect to an existing mesh

**1. Select the mesh.** In **Object Mode**, open **NineSync > MME Materials** and choose **Apply Effect to Selected Mesh**. You can also find the command with **F3**.

<figure markdown="1">

![Global and material-specific pass settings for the selected mesh](../../assets/images/ui/fx-materials.webp){ width=437 height=461 loading=lazy }

<figcaption>Apply an effect to an existing mesh and manage settings shared by its materials.</figcaption>

</figure>

**2. Choose the effect.** Select the `.fx` file. For material effects, set **Apply To** in the file browser to **Active Slot** or **All Materials**. A supported mesh deformation effect adds a Geometry Nodes modifier instead.

<figure markdown="1">

![Confirm the material conversion and optionally create and bind a Sun](../../assets/images/ui/fx-material-apply.webp){ width=505 height=170 loading=lazy }

<figcaption>Check which material slots will change and whether the effect needs a new Sun.</figcaption>

</figure>

**3. Confirm the destination.** Check which slots will change and review the controller assignments. If the effect needs a camera, set the active scene camera. For lighting, choose a Sun or enable **Create and Bind Sun** when available. Click **Apply Effect**.

<figure markdown="1">

![MME Pass inheriting light settings from the global pass](../../assets/images/ui/fx-mme-pass.webp){ width=368 height=157 loading=lazy }

<figcaption>Inherit Global Pass lets a material share the effect’s lighting settings.</figcaption>

</figure>

**4. Inspect the material.** In **MME Materials**, select a material under **Specific Pass**. In **Material Properties > MME Pass**, leave **Inherit Global Pass** enabled to share the global light settings, or turn it off to adjust this pass independently.

## Import via a PMM

In [Import Project](../core/pmm-sync/index.md#using-pmm-sync), review **Accessories** and **MME Effects** before confirming. FX imports and animates the selected accessories. For later updates, enable **Sync Accessories** and click **Sync Now**. The **Sync From PMM** toggle beside each accessory controls whether it follows the PMM.

<figure markdown="1">

![Accessory Directory showing the file path for Thunder_lv3.x](../../assets/images/ui/fx-accessory-directory.webp){ width=437 height=64 loading=lazy }

<figcaption>Use the file picker to override the effect assigned to an accessory.</figcaption>

</figure>

To override the effect, use the **Effect File** picker in **Accessory Directory**. See [how PMM Sync picks an effect](../core/pmm-sync/accessories-and-effects.md#which-effect-is-used) for the automatic selection rules.

### Moving a project: stored file paths

When FX picks a `.fx` or `.x`, the path is stored **relative to the saved `.blend`**. A path is stored as absolute when the `.blend` is not saved yet, when the file is on another drive, or when you chose the effect by hand with **Effect File**. Save the project before importing if you want portable paths.

If a recorded file is missing later (such as a moved folder, an unmounted drive):

**Rebuild** reports "Not rebuilt" and leaves the working passes alone. **Bake** reports "Not baked". Restore the folder or update **Effect File** and, for a PMM sync, **Accessory Folder**. Then rebuild.

## Accessory Scale and Opacity

PMM accessories have **Tr** (opacity) and **Si** (scale) keys. FX stores them on the accessory root as `mme_tr` and `mme_si` and keys them from the PMM.


Accessories **without** an effect fade with Tr; accessories **with** an effect
receive Tr as the value of the effect's `Tr` input. Many MME effects use it as a progress control, and passes that FX
proves are empty at Tr = 0 are switched off then.


## Selected Effect Settings

| Option | What it does |
| ------------------------------ | ------------------------------------------------------------------------------------------- |
| **Use Effect** | Off imports the plain accessory mesh without running the effect |
| **Sync Accessories** | Import and animate the PMM's accessories (static meshes only) |
| **Accessory Folder** | Extra folder searched for `.x` files when the path stored in the PMM does not exist |
| **Sphere Maps** | Rebuild `.sph`/`.spa` sphere maps from accessory textures with a camera-space normal lookup |
| **Effect File** | Choose the `.fx` for the selected accessory |
| **Parent Bone** | Override the parent bone stored in the PMM |
| **Keyframe Visibility** | Inserts a visibility key (hide in viewport and in renders) at the current frame |

## Troubleshooting

- **Effect not applied:** check **Accessory Directory** for a note, and the **Effect File** path.
- **Project made with an older version of NineSync FX:** use **Rebuild Changed Effects** to update its effects.
