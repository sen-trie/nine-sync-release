---
hide:
  - toc
---

# Set Up AutoLuminous

This example uses an existing animation. We will recreate AutoLuminous using a render pass to make specific materials glow. You can use the same setup on any material in an EEVEE or Cycles scene.

<video controls loop muted playsinline preload="metadata" width="1560" height="660" style="max-width: 100%; height: auto" aria-label="Cirno running, shown with Default, AutoLuminous Basic and AutoLuminous Full from left to right">
  <source src="../assets/images/examples/autoluminous-cirno-run.mp4" type="video/mp4">
</video>

1. **Mark the material that should glow.**

    - In **View Layer Properties > Passes > Shader AOV**, add a **Color** pass named `Glow`.

    <figure markdown="1">

    ![The Glow Color pass in View Layer Properties](../assets/images/examples/autoluminous-aov-setup.webp)

    <figcaption>A Color AOV gives the compositor a separate pass for the glow source.</figcaption>

    </figure>

    - In your chosen material's **Shader Editor**, add an **AOV Output** node and enter `Glow` in its AOV name field.
    - Connect an RGB node or a texture to **Color**. *These nodes do not need to be connected to the rest of your shader setup*.

    <figure markdown="1">

    ![A Color node connected to the matching Glow AOV Output in the Shader Editor](../assets/images/examples/autoluminous-aov-shader.webp)

    <figcaption>The AOV Output node sends the material’s glow colour to the compositor.</figcaption>

    </figure>

2. **Check the Glow render pass.**
    - Render a frame. In the compositor, connect **Render Layers > Glow** to a **Viewer**. The highlighted materials should appear in colour against a black or transparent background.
    - If the **Glow** socket is missing, check the view layer and the AOV name, then render again.

    <figure markdown="1">

    ![Glow pass preview showing only Cirno's ice wings and Suzanne, with the Glow socket connected to a Viewer node](../assets/images/examples/autoluminous-glow-viewer.webp)

    <figcaption>Preview the Glow pass to check that only the intended surfaces contribute to the glow.</figcaption>

    </figure>

=== "AutoLuminous Basic"

    3. **Add and connect AutoLuminous Basic.**
        {: value="3" }
        - In the compositor, press **Shift+A** and choose **NineSync > AutoLuminous Basic**. You can also drag the group in from the **NineSync MME Compositors** asset library.
        - Connect **Render Layers > Image** to the group's **Image** input.
        - Connect **Render Layers > Glow** to **Emitter**.
        - Connect the group's **Image** output to **Group Output** or the next node in your compositor.
    4. **Adjust the glow.**
        - Render the same frame.
        - Adjust **Strength** until you can see the halo around the material.

    <figure markdown="1">

    ![AutoLuminous Basic compositor connections](../assets/images/examples/autoluminous-basic-nodes.webp)

    <figcaption>AutoLuminous Basic uses the emitter pass to add selective glow to the render.</figcaption>

    </figure>

=== "AutoLuminous Full"

    This setup assumes the animation starts at frame 1.

    3. **Add and connect AutoLuminous Full.**
        {: value="3" }
        - In the compositor, press **Shift+A** and choose **NineSync > AutoLuminous Full**. You can also drag the group in from the **NineSync MME Compositors** asset library.
        - Connect **Render Layers > Image** to the group's **Image** input.
        - Connect **Render Layers > Glow** to **Emitter**.
    4. **Set up the finished-frame sequence.**
        - Connect Full's **Image** output to **Group Output**.
        - In **Output Properties > Output**, choose an image format such as **PNG**.
        - Set an output path such as `Combined/combined-` to produce files like `combined-0002.png`.
    5. **Set up the halo sequence.**

        - Connect Full's **Halo** output to a **File Output** node set to **OpenEXR**.
        - Set a separate output folder and use a filename prefix such as `halo` with an output slot named `Frame`.
        - Leave **History** disconnected and run **Render Animation** with the frame range set to 1–1. Blender saves `haloFrame0001.exr` and the first finished frame.

        <figure markdown="1">

        ![File Output settings for the separate OpenEXR halo sequence](../assets/images/examples/autoluminous-halo-output.webp)

        <figcaption>Save the halo as a separate image sequence so later frames can reuse it.</figcaption>

        </figure>

    6. **Connect the previous halo to History.**
        - Open `haloFrame0001.exr` in an **Image** node, set its source to **Image Sequence**, and connect it to **History**.
        - Set the Image node's **Start Frame** to 2 and leave **Offset** at 0. Set **Frames** to the number of remaining frames.
        - Enable **Auto Refresh**.
    7. **Render both sequences.**
        - Set the render range from frame 2 to the last frame and choose **Render Animation**.
        - Blender reads the previous halo and writes the finished image and new halo on each frame.

    <figure markdown="1">

    ![AutoLuminous Full compositor with separate finished image and Halo outputs, and the delayed Halo sequence connected to History](../assets/images/examples/autoluminous-full-nodes.webp)

    <figcaption>Feeding the previous halo into History creates an afterglow that persists across frames.</figcaption>

    </figure>
