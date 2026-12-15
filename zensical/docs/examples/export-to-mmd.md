---
hide:
  - toc
---

# Preparing a Blender Scene for Export to MMD

This example uses a Blender scene with Cirno, an MMD camera and an ice crystal prop. We will prepare the scene and export its models, camera, props and animation to a PMM project for MMD.

1. **Prepare the Blender scene.**
    - Import the models with mmd_tools and keep their PMX files at the paths shown in the exporter. MMD uses those files to load the models.
    - If you animated a model's root empty, use **Bake Root Motion** in **PMM Create** to transfer that motion to its bones.
    - If you want to export a camera, use **Spawn MMD Camera** and animate that rig.
    - Select the meshes you want as props and click **Add Selected Meshes**. Each exports as a text `.x` file with one colour per material and no textures.
    - Key the poses and changes you want in MMD. To hide a model, key the visibility of all its meshes.

    <figure markdown="1">

    ![Cirno in the viewport alongside the MMD camera, model and Ice crystal prop in Create MMD Project](../assets/images/examples/export-scene-inputs.webp)

    <figcaption>Select the Blender models, camera and props that MMD should load.</figcaption>

    </figure>

2. **Write the PMM project.**
    - Tick the models to include. To include animation, turn on **Export Animation** and select the channels you want (**Bones**, **Morphs**, **Visibility**, **Markers**).
    - If you plan to sync changes back from MMD, turn on **Link to Syncer**. Click **Create PMM** to save.

    <figure markdown="1">

    ![Export Animation channels, Create PMM and Link to Syncer in the export panel](../assets/images/examples/export-pmm-options.webp)

    <figcaption>Choose the animation channels to export and link the saved project for future syncs.</figcaption>

    </figure>

3. **Open and check the project in MMD.**
    - Open the PMM in MMD and play it to check the bone and morph animation, camera, visibility and props. If MMD reports a different model structure, export again using the same PMX that MMD loads.
    - If the Blender scene came from a PMM with an outside-parent binding, the export carries over the resulting bone motion. Recreate the binding in MMD if you need it there.
