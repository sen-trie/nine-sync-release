---
hide:
  - toc
---

# Setting Up Rigify and Importing VMD Motion

Set up your model with MMD Tools Append, load the VMD in MMD, then use NineSync to put the motion on the rig's controls. NineSync reads the motion from the saved PMM.

## 1. Build the rig

- Import the PMX with mmd_tools.
- Create a metarig and adjust it to fit the model, then click **Generate Rig**.
- Select both armatures, click **Integrate Armatures** and choose **Rigify Operability Focused**.

![Integrated armature in the Blender viewport with the MMD Append Rigify panel open](../assets/images/examples/rigify-mmd-tools-append.webp)

## 2. Prepare the PMM

- In MMD, load the model and apply the VMD to it. Save the project as a `.pmm`.

## 3. Sync

- In NineSync, set **Source PMM** to the project you saved. Choose the integrated armature as the model's **Target**.
- Open **Rigify Remap** and check that **Remap** is set to **Rigify focused**.
- If you want to reuse an action, choose it in **Clip**. Use **Show Mappings** to check for bones marked missing, then click **Sync Now**.

NineSync puts the control keys in a `MMDBridge_<model>_rigify` action alongside the **Motion** clip.

<video controls playsinline preload="metadata" width="1280" height="846" style="max-width: 100%; height: auto" aria-label="Rigify motion playing in Blender after syncing the PMM">
  <source src="../assets/images/examples/rigify-motion-playback.mp4" type="video/mp4">
</video>

## 4. Edit and resync

Edit the control keys as you would any other Rigify animation. To import the motion in a different IK/FK mode, change the limb's switch, then use **Force Resync** in the **PMM Motion Inspector**.
