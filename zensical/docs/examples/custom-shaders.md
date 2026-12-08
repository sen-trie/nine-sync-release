---
hide:
  - toc
---

# Custom Shaders with Noise and Voronoi

This example uses `Beamman's Fire lv1`. This example add procedural textures to its generated pass material in order to change the colour of the flames.

## 1. Open the pass material

- Import the `Fire_lv1.x` accessory, select the object `Fire_lv1.x_MainTec0_Fire` and open the pass material in the **Shader Editor**. 
- Find the generated shader group `Fire_lv1.x_MainTec0_Fire`, and follow its **Color** output to see where the material gets its colour.

## 2. Mix Noise and Voronoi

- Add a **Noise Texture** and **Voronoi Texture** node. Feed both **Vector** inputs from the same **Texture Coordinate** output, set to **Object**.
- Add a **Mix** node set to **Color**. Connect Voronoi's **Distance** to **Factor** and Noise's **Color** to **B**, then choose a base colour for **A**.

![Shader Editor showing Object coordinates feeding Noise and Voronoi, with the textures connected to a Mix node](../assets/images/examples/shader-noise-voronoi-nodes.webp)

## 3. Apply the colour and compare

- Connect **Mix → MMD gamma** where the material uses the effect colour, or multiply the result with the existing colour. 

![The original orange fire on the left and the cooler multicoloured fire on the right](../assets/images/examples/shader-fire-result.webp)
