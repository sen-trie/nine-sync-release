---
hide:
  - toc
---

# Custom Geometry Nodes with Instances

This example uses the original sprites from `Beamman's Thunder lv2`. We will use a cube to hide particle instances inside a volume.

1. **Enable editing on the original sprite pass.**

    - Import the `Thunder_lv2_2.x` accessory. In **Selected Effect → Effect Details → Passes**, select **MainTec0 / Paritcle**, as spelled in the effect.
    - In **Pass Details**, turn on **Edit Particle Instances** and **Enable Geometry Node Editing**.
    - Leave **Particle Mesh** empty to keep Thunder's original sprites.

    <figure markdown="1">

    ![Full Thunder MME modifier panel with Geometry Node Editing and Enable Instance Editing checked and Particle Mesh empty](../assets/images/examples/thunder-sprite-editing-settings.webp)

    <figcaption>Leave Particle Mesh empty to edit instances while keeping the original sprites.</figcaption>

    </figure>

2. **Set up the cutter.**

    - In Object Mode, press **Shift+A** and choose **Mesh > Cube**. Move and scale it over the particles you want to hide.
    - Set the cube's **Display As** to **Wire** so you can see the particles while positioning it.
    - In the **Geometry Nodes** editor, find **Edit Particle Instances (needs the panel checkbox)**. Insert **Delete Geometry** before **Realize Instances** and set its domain to **Instance**.
    - To match the larger sprites in the comparison, insert **Scale Instances** after **Delete Geometry** and set **Scale** to 6 on all three axes.

    <figure markdown="1">

    ![Full cutter node chain from Particles to Instances through Delete Geometry, Scale Instances, and Realize Instances, with the cube mask connected to Selection](../assets/images/examples/thunder-delete-instances-wiring.webp)

    <figcaption>Delete Geometry removes masked particles before the remaining instances are scaled.</figcaption>

    </figure>

3. **Build the cube mask.**

    - To build the cube mask, use **Object Info** set to **Relative** to read the cube's transform, then pass it through **Invert Matrix**.
    - Use **Transform Point** with that inverted matrix and the instance **Position** to get the position in the cube's local space.
    - Take the **Absolute** value, use **Separate XYZ**, and combine the three components with two **Maximum** nodes.
    - A **Less Than or Equal** comparison against `1` gives the Boolean mask for the default cube. Move, rotate or scale the cutter with its object transform.
    - Connect the comparison's Boolean output to **Selection** on **Delete Geometry**.

    <figure markdown="1">

    ![Thunder cube mask nodes transform each particle position into cube space and compare its largest absolute coordinate with 1](../assets/images/examples/thunder-cube-mask-detail.webp)

    <figcaption>Testing positions in the cube’s local space keeps the mask aligned as you move or scale the cube.</figcaption>

    </figure>

4. **Preview and bake the cut.**

    - Move the cube across the particle cloud and watch the cut move in the viewport.
    - Once the cut looks right, click **Bake Changed** under **Scene Bake** and render a frame to check it. The comparison shows the cutter as a wireframe.

    <figure markdown="1">

    ![Thunder lv2 particles before the cut on the left and with the cube mask active on the right](../assets/images/examples/thunder-particle-cube-cut-comparison.webp)

    <figcaption>The cube hides particles inside its volume and leaves those outside intact.</figcaption>

    </figure>
