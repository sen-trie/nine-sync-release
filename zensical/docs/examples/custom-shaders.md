---
hide:
  - toc
---

# Custom Shaders with Noise and Voronoi

This example uses `Beamman's Fire lv1`. We will add procedural textures to its generated pass material in order to change the colour of the flames.

1. **Open the pass material.**
    - Import the `Fire_lv1.x` accessory, select the object `Fire_lv1.x_MainTec0_Fire` and open the pass material in the **Shader Editor**.
    - Find the generated shader group `Fire_lv1.x_MainTec0_Fire`, and follow its **Color** output to see where the material gets its colour.

    <figure markdown="1">

    ![Fire pass selected in Blender, with its material open in the Shader Editor](../assets/images/examples/select%20fire.png)

    <figcaption>Follow the shader’s Color output to find where to change the effect’s colour.</figcaption>

    </figure>

2. **Mix Noise and Voronoi.**
    - Add a **Noise Texture** and **Voronoi Texture** node. Feed both **Vector** inputs from the same **Texture Coordinate** output, set to **Object**.
    - Add a **Mix** node set to **Color**. Connect Voronoi's **Distance** to **Factor** and Noise's **Color** to **B**, then choose a base colour for **A**.

    <figure markdown="1">

    ![Shader Editor showing Object coordinates feeding Noise and Voronoi, with the textures connected to a Mix node](../assets/images/examples/shader-noise-voronoi-nodes.webp)

    <figcaption>Voronoi controls how much of the noise texture blends into the base colour.</figcaption>

    </figure>

3. **Apply the colour and compare.**
    - Connect **Mix → MMD gamma** where the material uses the effect colour, or multiply the result with the existing colour.

    <figure markdown="1">

    ![The original orange fire on the left and the cooler multicoloured fire on the right](../assets/images/examples/shader-fire-result.webp)

    <figcaption>Mixing procedural textures into the shader varies the flame colour across the effect.</figcaption>

    </figure>
