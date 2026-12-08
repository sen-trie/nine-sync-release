---
hide:
  - toc
---

# Custom Geometry Nodes with Instances

This example uses `Beamman's Thunder lv2` and its `MainTec0_Particle` pass (The original effect misspells particle). This example uses a cube to delete the particle instances that clip inside.

## 1. Enable editing on a sprite pass

- Import the `Thunder_lv2_2.x` accessory. In **Selected Effect → Effect Details → Passes**, select **MainTec0 / Paritcle**.
- In **Pass Details**, turn on **Edit Particle Instances** and **Enable Geometry Node Editing**. The first switch makes individual sprites editable as instances. The second previews the live nodes in the viewport.

![The Paritcle pass modifier with Geometry Node Editing and Enable Instance Editing checked](../assets/images/examples/thunder-particle-pass-settings.webp)

## 2. Use a cube to delete instances

- In object mode, add a default cube, shift-A->Mesh->Cube. Position and scale it over the particles you want to remove. Set **Display As** to **Wire** and disable it in renders so it can serve as a guide.
- In the **Geometry Nodes** editor, find **Edit Particle Instances (needs the panel checkbox)**. Set **Delete Geometry** to the **Instance** domain and keep it before **Realize Instances**.
- Connect the cube mask's Boolean output to **Selection** on **Delete Geometry**. The screenshot shows the mask nodes grouped under **Inside Cutter Cube**. Add **Random Value → Scale Instances** connection to vary the sizes of the remaining particles.

![Actual Thunder particle node graph with Inside Cutter Cube feeding Delete Geometry on the Instance domain](../assets/images/examples/thunder-particle-cube-mask-nodes.webp)

## 3. Adding a cube mask

- To build the cube mask, use **Object Info** set to **Relative** to read the cube's transform, then pass it through **Invert Matrix**. 
- Use **Transform Point** with that inverted matrix and the instance **Position** to get the position in the cube's local space. 
- Take the **Absolute** value, use **Separate XYZ**, and combine the three components with two **Maximum** nodes. 
- A **Less Than or Equal** comparison against `1` gives the Boolean mask for the default cube. Move, rotate or scale the cutter with its object transform.

## 4. Preview and bake the cut

- Move the cube across the particle cloud and watch the cut move in the viewport.
- Once the cut looks right, click **Bake Changed** under **Scene Bake** and render a frame to check the baked result (Cube wireframe displayed for clarity)

![Thunder lv2 particle passbefore the cut on the left and with the cube mask active on the right](../assets/images/examples/thunder-particle-cube-cut-comparison.webp)
