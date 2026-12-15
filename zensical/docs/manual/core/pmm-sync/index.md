# PMM Sync

PMM Sync imports animation from MikuMikuDance projects and other supported project formats into Blender through mmd_tools. Run **Sync Now** again after saving changes in MMD.

- [Supported Project Formats](supported-project-formats.md)
- [PMM Reading and Writing](reading-and-writing.md)
- [Synchronization](synchronization.md)
- [Accessories and Effects in a PMM Sync](accessories-and-effects.md)
- [How PMM Sync Works](how-it-works/index.md)

## Using PMM Sync

### Import a project

1. In the 3D Viewport, press **N**, open **NineSync** and choose **Import Project** in **PMM Bridge**. Select your [project file](supported-project-formats.md). You can also drop the file into the viewport.

    <figure markdown="1">

    ![Choose models and an existing rig before selecting Import Project](../../../assets/images/ui/pmm-import.webp){ width=824 height=482 loading=lazy }

    <figcaption>Choose which parts of the project to import and whether to reuse an existing rig.</figcaption>

    </figure>

2. Choose which tracks to import at the top of the dialog. Here **Camera** and **Light** are enabled. **Audio** is unavailable when NineSync cannot find an audio file.
3. Under **Models**, tick the models you want to sync. Select a row to review its source. If the scene contains a compatible rig, choose **Use Existing Rig** and pick it from the list, or choose **Create New** to import a separate copy. Each selected model needs its own rig.
4. With FX installed, review **Accessories** and **MME Effects**. Clear the checkboxes for items you want to skip.
5. Open **Advanced Options** to review the [settings](#settings) if needed. Select **Import Project** to link the models and run the first sync.

### Check the first sync

<figure markdown="1">

![PMM Bridge with the synced model and its Motion and Shapekey clips](../../../assets/images/ui/pmm-after-import.webp){ width=405 height=535 loading=lazy }

<figcaption>Assign motion and morphs to separate clips so you can edit them independently.</figcaption>

</figure>

The project selector at the top of **PMM Bridge** shows the linked project. Expand **PMX Models** and check **Model** for each selected row. **Motion** and **Shapekey** hold separate NLA clips for bone animation and morphs. You can choose existing actions or leave the fields empty to create clips on sync.

For a missing PMX, check the path saved in MMD. NineSync also searches the PMM folder and its subfolders by file name. If you already have the rig in Blender, assign it in **Model**. Compatible MMD Tools Append rigs also show [Rigify Remap](../rigify-remap/index.md).

## Re-syncing and Force Resync

After saving in MMD, select [Preview](synchronization.md#reading-preview) to check what will change, then **Sync Now** to apply the changes. If you added models in MMD, refresh **PMX Models** and check their assignments first.

Use **Force Resync** in the **PMM Motion Inspector** to replace a clip with the MMD version. The Inspector also shows how many animated bones and morphs match your target. See [What happens to your edits](synchronization.md#what-happens-to-your-edits) and [Reading a PMM](reading-and-writing.md#reading-a-pmm).

## Settings

Expand the model row, **Options**, **Camera & Light** and **Audio** in **PMM Bridge** to review the settings for the next sync.

<figure markdown="1">

![PMM Bridge with the model and Options on the left and Camera & Light and Audio on the right](../../../assets/images/ui/pmm-settings.webp){ width=828 height=504 loading=lazy }

<figcaption>Control which tracks and model settings update on the next sync.</figcaption>

</figure>

| Panel | Option | What it does |
|---|---|---|
| PMX Models | MMD Leg IK | Bake the leg pose with separate foot and toe IK switches. Off by default. |
| Options | Retime to Scene FPS | Keep playback speed when the scene frame rate differs from MMD's. See [Retiming](synchronization.md#retiming). |
| Options | Auto Scale From Model / Scale | Use the first enabled model's scale or enter a scale manually. |
| Options | UV Morphs | Animate UV offsets in material nodes. |
| Options | Sync Model Visibility | Apply visibility keys in the viewport and renders. |
| Options | Sync Model Constraints | Apply outside-parent bindings between models. |
| Options | MMDBridge Physics (Experimental) | Layer a baked physics VMD over the PMM clip. |
| Camera & Light | Sync Camera / Sync Light | Import camera and light animation independently. |
| Camera & Light | Sync Constraints / Follow Bone Rotation | Follow the model and bone in each camera key. Enable rotation to follow the bone's orientation too. |
| Audio | Sync Audio / Audio File | Add the project's audio or a file you choose to the sequencer at frame 0. |

## Limitations and troubleshooting

- Use **Support Report** to copy a report. Find `NineSyncLog` in Blender's Text Editor. See [Reporting and Triage](../../../triage.md).
- **Clean** removes NineSync-generated data and keeps your own actions, clips and shape keys.
