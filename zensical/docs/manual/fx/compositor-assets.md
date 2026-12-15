---
hide:
  - toc
---

# Compositor Assets

1. Open Blender's **Compositing** workspace.
2. In the **Asset Browser**, select **NineSync MME Compositors** and open the **NineSync** catalog. You can also find the catalog in the **Compositor Asset Shelf**.
3. Drag a group into the compositor.

=== "Asset Browser"

    <figure markdown="1">

    ![NineSync compositor catalog with effect previews in the Asset Browser](../../assets/images/ui/fx-compositor-assets.webp){ width=1352 height=826 loading=lazy }

    <figcaption>Compare effects on a common preview before adding one to the compositor.</figcaption>

    </figure>

=== "Node setup"

    <figure markdown="1">

    ![Two effect groups connected between Render Layers and the compositor output](../../assets/images/ui/fx-compositor-groups.webp){ width=1296 height=413 loading=lazy }

    <figcaption>Chain groups to apply each effect to the output of the previous one.</figcaption>

    </figure>

The **Enable Compositor Groups** setting in NineSync's add-on preferences is on by default.

## Live compositor groups

Live groups apply the effect to your own render passes or images. [Set Up AutoLuminous](../../examples/autoluminous.md) shows how to use a Color AOV to choose which materials glow.

<div class="compositor-grid" markdown="1">

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/autoluminous-basic.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>AutoLuminous Basic</code><span>Adds selective glow from a color emitter pass.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/autoluminous-full.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>AutoLuminous Full</code><span>Adds multi-band glow from a color emitter pass, with optional history for afterglow.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-brightness.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter Brightness</code><span>Remaps the dark and bright ends of the tonal range.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-contrast.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter Contrast</code><span>Adjusts tonal contrast around the midtones.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-gamma.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter Gamma</code><span>Adjusts midtone brightness with a gamma curve.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-gray.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter Gray</code><span>Converts the incoming image to grayscale.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-hsv.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter HSV</code><span>Adjusts hue, saturation, and value independently.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-nega.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter Nega</code><span>Inverts the RGB channels for a photographic negative.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-negabright.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter NegaBright</code><span>Inverts brightness while retaining the image's hue.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-rgb.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter RGB</code><span>Adjusts red, green, and blue independently.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/colorfilter-sepia.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorFilter Sepia</code><span>Tints the tonal range with a brown sepia palette.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/diffusion.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Diffusion</code><span>Blends a soft halo into the scene while retaining the base image.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-afterglow.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Afterglow</code><span>Spreads bright areas into a soft glow.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-bleachbypass.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>BleachBypass</code><span>Reduces saturation and hardens contrast for a bleach-bypass look.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-colorhalftone-3p.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorHalfTone 3P</code><span>Recreates color as a three-channel halftone dot pattern.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-colorhalftone-4p.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ColorHalfTone 4P</code><span>Recreates color as a four-channel print-style halftone.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-diffusion.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Diffusion</code><span>Softens contrast with a tinted diffusion glow.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-dlaa.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>DLAA</code><span>Smooths diagonal edges using directional local antialiasing.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-likehdr.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>LikeHDR</code><span>Boosts local contrast and saturation for a dramatic grade.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-monochrome.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Monochrome</code><span>Converts the image to monochrome with adjustable channel weighting.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-pixeledgeblur.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>PixelEdgeBlur</code><span>Softens high-contrast edges with adjustable sensitivity.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-selfoverlay.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>SelfOverlay</code><span>Overlays the image onto itself to deepen contrast and color.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-selfoverlay-soft.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>SelfOverlay Soft</code><span>Blurs a self-overlay to give contrast a softer transition.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-sepia.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Sepia</code><span>Applies a warm sepia palette with adjustable strength.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-shadowframe.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ShadowFrame</code><span>Adds a soft rectangular shadow around the image.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-shadowframe-cc.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ShadowFrame CC</code><span>Frames the image with a tinted edge shadow.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-simplepixelblur.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>SimplePixelBlur</code><span>Softens neighboring pixels with a simple screen-space blur.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-topaleproccolor.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>toPaleProcColor</code><span>Applies a lighter cross-processed grade with washed pastel tones.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-toproccolor.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>toProcColor</code><span>Applies a cross-processed color grade with stronger contrast.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-toprofilecolor.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>toProfileColor</code><span>Remaps color through the packed profile lookup.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-vignette.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Vignette</code><span>Darkens the edges with an adjustable radial vignette.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-vignette-hq.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Vignette HQ</code><span>Smooths the vignette transition with an extra blur pass.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-yoyami.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>Yoyami</code><span>Applies a dim twilight grade with cool shadows.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/postborder.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>PostBorder</code><span>Adds a configurable rectangular or circular border.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/powergaussian.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>PowerGaussian</code><span>Applies a scalable Gaussian blur to the incoming image.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/screentex.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ScreenTex</code><span>Overlays the packed screen texture with opacity and color-key controls.</span></figcaption>

    </figure>

</div>

## Sample Playback assets

These groups replay a short demo made of pre-rendered images bundled with the asset. To see the demo, connect the group's **Image** output to a **Viewer** node and scrub the timeline from frame 1. Most demos have three frames, and a few have four or five. The demo plays without a render from your own scene.

<div class="compositor-grid" markdown="1">

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/hgdof.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>HgDOF</code><span>Previews depth of field with soft near and far blur.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/hgsao.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>HgSAO</code><span>Previews ambient occlusion with broad crevice shading.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/hgssao.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>HgSSAO</code><span>Previews screen-space ambient occlusion in contact shadows.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/lightbloom.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>LightBloom</code><span>Previews a bloom pass that spreads bright highlights.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/lightbloom-dirtmap.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>LightBloom DirtMap</code><span>Previews highlight bloom modulated by a lens-dirt texture.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/mipgaussian.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>MipGaussian</code><span>Previews a soft multiscale Gaussian blur.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/mlaa.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>MLAA</code><span>Previews morphological antialiasing along detected edges.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/motionblur.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>MotionBlur</code><span>Previews directional blur from scene motion.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-opticalblur.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>OpticalBlur</code><span>Previews a soft optical blur with a weighted blur kernel.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-ssao.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>SSAO</code><span>Previews screen-space contact shadows and crevice shading.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/o-ssao-hq.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>SSAO HQ</code><span>Previews higher-quality screen-space ambient occlusion.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/opticalflares-sun.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>OpticalFlares Sun</code><span>Previews optical flare streaks and reflections from a bright source.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/postmovie-blue.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>PostMovie Blue</code><span>Previews the blue-tinted film grade and grain.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/postmovie-green.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>PostMovie Green</code><span>Previews the green-tinted film grade and grain.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/postmovie-red.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>PostMovie Red</code><span>Previews the red-tinted film grade and grain.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/powerdof.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>PowerDOF</code><span>Previews depth of field with an adjustable focus in the source effect.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/screenblur.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ScreenBlur</code><span>Previews screen history blended into a soft trail.</span></figcaption>

    </figure>

- <figure markdown="1">

    ![](../../assets/images/fx/compositor/tonemap-v2.webp){ width=192 height=192 loading=lazy }

    <figcaption><code>ToneMap v2</code><span>Previews the v2 tone-mapping and color grade.</span></figcaption>

    </figure>

</div>
