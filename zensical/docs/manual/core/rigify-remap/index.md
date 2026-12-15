# Rigify Remap

Rigify Remap bakes your PMM's motion onto the controls of a Rigify rig converted with MMD Tools Append, so that an MMD animation can be edited with Rigify's hand IK, spine FK and other controls.

## Which rigs need it

MMD Tools Append can integrate a Rigify rig in two ways ([details](creating-rigify-rig.md#choosing-an-integration-mode)). NineSync recognises which one a target is and chooses its default accordingly.

| Integration mode | What happens on sync | Default **Remap** |
|---|---|---|
| MMD Compatibility Focused | The MMD bone names sit on the Rigify controls, so the ordinary PMM import already keys the controls. No extra work is needed. | **Nothing** |
| Rigify Operability Focused | The MMD bones follow Rigify's deform bones, so PMM motion on the MMD bones would not move the controls you animate with. NineSync carries the motion onto the controls. | **Rigify focused** |

## Steps

The **Rigify Remap** panel appears in the **NineSync** tab only when a sync target is a rig converted with MMD Tools Append. Other Rigify rigs are not detected.

<figure markdown="1">

![PMM Bridge model and motion clips above the matching Rigify Remap target](../../../assets/images/ui/rigify-sync-original-names.webp){ width=405 height=662 loading=lazy }

<figcaption>Rigify Remap transfers MMD motion to editable Rigify controls while keeping the original motion clip.</figcaption>

</figure>

1. In [Import Project](../pmm-sync/index.md#using-pmm-sync), select **Use Existing Rig**, choose the integrated rig and complete the first sync.
2. Open **Rigify Remap**. Each Rigify target has its own box.
3. Check **Remap**: **Rigify focused** carries the PMM motion onto the controls; **Nothing** leaves it on the MMD bones.
4. Optional: choose a **Clip** (it is independent of the **Motion** and **Shapekey** clips, and is cleared if you change the target).
5. Select **Show Mappings** to see which Rigify control each MMD bone drives, and **Edit Mappings** to change them.
6. Sync again. The remap runs after the model's motion has been imported.

!!! note "Needs a Blender window for the fast path"
    The bake switches to a temporary scene, which needs an open window. When Blender runs without one (background mode), the bake runs in the current scene instead: it briefly hides the model's meshes and switches the rigid-body world off, and the result is the same but slower. Do not edit the scene while it runs.

The result is an action named `MMDBridge_<model>_rigify` on its own NLA track, with linear keys on the controls. It is separate from the **Motion** clip, which keeps the PMM motion on the MMD bones.

<figure markdown="1">

![Blender NLA tracks for the remapped Rigify action and original motion](../../../assets/images/ui/rigify-nla.webp){ width=1410 height=296 loading=lazy }

<figcaption>Use the separate NLA track to mute or edit the remapped animation independently.</figcaption>

</figure>

## IK and FK

The remap follows the rig's IK/FK settings. For an unkeyed limb, it uses the current setting (below 0.5 counts as IK). For keyed switches, it samples the active action and enabled NLA strips, adding samples around abrupt changes so the baked controls follow the timing. Key the switches before syncing if the animation needs both modes.

- After changing the switch settings or keys, use **Preview** to check the remap update. If edited output blocks the update and you want to replace it, use **Force Resync** in the **PMM Motion Inspector**.
- MMD's leg IK targets are always carried, even with the legs in FK, because the rig still runs MMD's IK on each knee.
- With **MMD Leg IK** switched on for the model, the legs are carried through their FK controls and the switch is keyed to FK in the remap clip, since Rigify's own leg IK would choose its own knee.

The remap also handles split-spine layouts and preserves eye roll alongside gaze on supported converted rigs.

## Editing mappings

- The dialog lists PMM bones that have no control first.
- Pick the **Rigify control** for each **MMD bone** with the bone picker.
- A control bone can follow only one MMD bone. If two rows choose the same control, only the first keeps it. On the other hand, an MMD bone can drive several controls, for example an IK and an FK one.
- **Missing** means a bone the PMM actually moves that has no control, or whose mapping you cleared.

## Limitations

- The remap bakes keys on the controls using the IK/FK animation already on the rig.
- The remap matches the *evaluated pose* of the MMD bones, it does not recreate MMD's original animation channels ([why](how-it-works/index.md#what-is-preserved)).

For a worked example, see [Setting Up Rigify and Importing VMD Motion](../../../examples/rigify-vmd.md).
