---
hide:
  - toc
---

# Setting Up Rigify and Importing VMD Motion

This example uses a Reisen model and a VMD motion. We will set up the model with MMD Tools Append, save the motion in a PMM project in MMD, and use NineSync to transfer it to the Rigify controls.

1. **Build the rig.**
    - Import the PMX with mmd_tools.
    - Create a metarig and adjust it to fit the model, then click **Generate Rig**.

2. **Convert to Rigify Armature.**
    - Select the generated Rigify armature and the imported MMD armature, click **Integrate Armatures** and choose **Rigify Operability Focused**.

    <figure markdown="1">

    ![Integrated armature in the Blender viewport with the MMD Append Rigify panel open](../assets/images/examples/rigify-mmd-tools-append.webp)

    <figcaption>Integrate the armatures so you can edit imported MMD motion with Rigify controls.</figcaption>

    </figure>

3. **Prepare the PMM.**
    - In MMD, load the model and apply the VMD to it. Save the project as a `.pmm`. The Reisen example uses `Rigify and VMD Motion.pmm`.

4. **Sync.**
    - Choose **NineSync > Import Project** and open the saved PMM. Select the model, choose **Use Existing Rig**, pick the integrated rig and confirm with **Import Project**.
    - Open **Rigify Remap** and check that **Remap** is set to **Rigify focused**.
    - If you want to reuse an action, choose it in **Clip**. Use **Show Mappings** to check for bones marked missing, then click **Sync Now**.

    - NineSync puts the control keys in a `MMDBridge_<model>_rigify` action alongside the **Motion** clip.

    <video controls playsinline preload="metadata" width="1280" height="846" style="max-width: 100%; height: auto" aria-label="Rigify motion playing in Blender after syncing the PMM">
      <source src="../assets/images/examples/rigify-motion-playback.mp4" type="video/mp4">
    </video>

5. **Edit and resync.**
    - Edit the control keys as you would any other Rigify animation.
    - To bake through a different IK/FK mode, set or key the limb's switch and check **Preview** before syncing.
