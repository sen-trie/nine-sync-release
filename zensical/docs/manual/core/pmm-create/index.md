---
hide:
  - toc
---

# PMM Create

Export your Blender scene as an MMD project (`.pmm`), plus optional props, camera and animation.

## Steps

1. Open **Create MMD Project** in the **NineSync** tab.

    <figure markdown="1">

    ![Create MMD Project sidebar with a camera, armature and prop selected](../../../assets/images/ui/create-pmm.webp){ width=408 height=318 loading=lazy }

    </figure>

2. Refresh **MMD Armatures** and tick the mmd_tools models to include. MMD loads each model from the PMX path shown.
3. To export a camera, choose an mmd_tools rig under **MMD Camera**. **Spawn MMD Camera** creates or selects one. Leave the field empty to use MMD's default camera.
4. Add any [props](#props).
5. Select **Create PMM** to open the file browser. Choose a folder and file name.
6. In the file browser, turn on **Export Animation** and select the channels to export. With **Export Animation** off, the models and camera use their initial poses.

    <figure markdown="1">

    ![File browser showing the animation channels and Create PMM button](../../../assets/images/ui/create-pmm-options.webp){ width=278 height=318 loading=lazy }

    </figure>

7. Click **Create PMM** in the file browser to save.

The export uses the Blender scene's frame range and converts it to MMD's 30 fps timeline.

## Props

Select meshes and click **Add Selected Meshes** under **Props (.x)**. Props export as text `.x` files in the `accessories` folder beside the PMM, with transform and visibility keys at the original Blender keyframes.

Use **Read Materials** (the prop's colour button) to set colours. Each material exports as a single colour without textures.

## Settings

- **Bake Root Motion** transfers motion from the root empty to the model’s parent bones so it can export.
- **Visibility** hides a model in MMD when all its meshes are hidden in Blender’s viewport or render.
- **Markers** exports timeline markers as keys on a hidden accessory.
- **Clean MMD Labels** creates PMX copies with English names and unhides keyed bones in those copies.
- **Link to Syncer** makes the exported file the active project in **PMM Bridge** and maps its models to your Blender objects.

## Limitations

MMD checks the PMM against the PMX when opening a project. If MMD reports a different model structure, export again using the same PMX that MMD loads. See [Common Issues](../../../issues.md#pmm-create).

For a walkthrough, see [Preparing a Blender Scene for Export to MMD](../../../examples/export-to-mmd.md).
