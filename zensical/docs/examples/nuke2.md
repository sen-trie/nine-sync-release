---
hide:
  - toc
---

# Nuke2 Showcase

This example uses `Beamman's Nuke2`, an MME effect with a central core and several smoke passes. We will import the accessory and its effect, animate its opacity, edit a smoke pass and compare the settings that affect playback speed.

1. **Import the accessory with its effect.**
    - In the 3D Viewport, choose **File > Import > MMD Accessory (.x)**. You can also press **N** to open the sidebar and choose **NineSync > NineSync: Accessories (.x) > Import Accessory (.x)**.
    - Select the Nuke2 `.x` file, leave **MME Effect** on and import it.
    - The first import will take some time. Later imports of the same effect reuse cached results.

    <div class="ns-media"><strong>Screenshot</strong><span>The MMD Accessory (.x) import dialog with Scale, MME Effect and Effect File.</span></div>

2. **Inspect the passes.**
    - Select the accessory and open **NineSync: FX Importer > Selected Effect > Effect Details**.
    - Open **Passes**. The list shows each entry as *technique / pass*. Click a row such as **Smoke1**, **Smoke2** or **Smoke3** to select it.
    - In **Selected Pass** and **Pass Details**, check the editing switches and material settings, including **Gamma**, **Emission** and **Produce Diffuse Rays**.
    - Each pass is a separate object with its own Geometry Nodes tree. The smoke passes are expensive because their vertex shader moves many copies of the same mesh. You can change **Transparency Order** to speed them up.

    <div class="ns-media"><strong>Screenshot</strong><span>Selected Effect > Effect Details > Passes with the Smoke passes listed.</span></div>

3. **Animate Tr.**
    - **Tr (opacity)** appears under **Selected Effect**. For a standalone import, set the keys in Blender. If the accessory came from a PMM sync, change its opacity keys in MMD.
    - At frame 0, set **Tr (opacity)** to 1. Hover over the field and press **I** to insert a keyframe.
    - At frame 60, set it to 0 and press **I** again.
    - Play or scrub through frames 0 to 60 to see how the smoke responds.

    <figure markdown="1">

    ![Nuke2 opacity curve in the Graph Editor, falling from 1 at frame 0 to 0 at frame 60](../assets/images/examples/nuke-opacity-keys.webp)

    <figcaption>Keyframe Tr to control how the smoke changes over time.</figcaption>

    </figure>

4. **Edit the generated Geometry Nodes.**
    - Open a smoke pass in the **Geometry Nodes** editor. Add nodes to the link inside **Edit Source Mesh** to change the mesh for each smoke copy or inside **Edit Final Geometry** to change the combined smoke geometry.
    - Each looped pass also has an **Edit Particle Points** group that survives rebuilds. Put any zones inside a group node.
    - Keep the generated frames, their input and output reroutes, the **NineSync Bake** node and modifier inputs such as **Enable Instance Editing** and **Particle Mesh** connected and named as generated. FX looks them up by name. **Edit Particle Instances** appears on sprite passes. Nuke2's smoke uses mesh copies.
    - In **Pass Details**, turn on **Enable Geometry Node Editing** to see your edits live in the viewport.

    <div class="ns-media"><strong>Screenshot</strong><span>A smoke pass tree showing the Edit Source Mesh and Edit Final Geometry frames.</span></div>

5. **Tune playback speed.**
    - **Transparency Order** controls how FX sorts the smoke meshes. Choose **Full Shader**, **MMD Order** or **Blender Sorted**. **Blender Sorted** is the fastest option and can make the smoke look lighter in EEVEE.
    - **Effect Density** in **Settings** controls how many copies the pass draws. Keep it at 1 to match MMD's density, or lower it for smoother scrubbing.
