---
hide:
  - toc
---

# MMD and Blender Collaboration

This example shows how two animators can collaborate on the same project, one working in MMD and the other in Blender.

<div class="arch-figure workflow-figure" markdown="1" tabindex="0" role="region" aria-label="Workflow diagram">

<figure markdown="1">

![The storyboard guides the initial blocking in Blender. NineSync Core exports that blocking to MMD so both animators can work in parallel. The MMD animation syncs back into Blender, where it joins the existing NLA strips before lighting, rendering and compositing.](../assets/images/workflow.svg){ .no-lightbox }

<figcaption>Blender and MMD animation tracks come together before lighting and rendering.</figcaption>

</figure>

</div>

1. **Block out the scene in Blender.**
    - Use the storyboard to set the initial character poses, place location markers and reference meshes, and sketch out the camera moves.

2. **Send the blocking to MMD.**
    - Open **Create MMD Project** in NineSync Core and select the models and animation channels to send. Turn on **Link to Syncer**, then click **Create PMM** to set the exported file as the **Source PMM** and map its models to the Blender scene.
    - Send the project to the MMD animator.

3. **Animate in parallel.**
    - The MMD animator opens the exported PMM, animates their part and saves the updated project.
    - The Blender animator continues in the original scene and keeps their animation on separate NLA tracks. They can also animate with Rigify controls.

4. **Sync the MMD animation and layer it in Blender.**
    - In the **NineSync** tab, check that **Source PMM** points to the updated project and that each **Model** field points to the right rig. If a model is missing from the Blender scene, import its PMX with mmd_tools.
    - Choose your sync settings and click **Sync Now**.

    <div class="ns-media"><strong>Screenshot</strong><span>The NineSync panel after the first sync.</span></div>

    - NineSync puts the imported motion and morphs in separate NLA clips. Layer your Blender animation on higher tracks so your existing strips stay intact when you sync again. You can also sync camera animation and global lighting. With NineSync FX installed, static `.x` accessories and some MMEffects can follow.
    - For later revisions, click **Preview** to check what changed in the PMM, then click **Sync Now** to apply the updates.
    - If you edited an imported clip directly, save your edits in a separate action or NLA strip before syncing. Resyncing a changed clip can replace the keys in the imported action.

5. **Finish the shot in Blender.**
    - Once the Blender and MMD animation are layered together, finish the lighting and materials, render the shot and composite it in Blender.
