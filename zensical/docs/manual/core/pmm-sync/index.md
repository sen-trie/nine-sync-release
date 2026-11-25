# PMM Sync

PMM Sync imports MikuMikuDance (`.pmm`) animation into Blender through mmd_tools. Run **Sync Now** again after editing the project in MMD.

- [PMM Reading and Writing](reading-and-writing.md)
- [Synchronization](synchronization.md)
- [Accessories and Effects in a PMM Sync](accessories-and-effects.md)
- [How PMM Sync Works](how-it-works/index.md)

## Using PMM Sync

### One-Click Setup

For a new scene, set **Source PMM** in the **NineSync** tab and select **One-Click Setup**. It reads the PMM and automatically imports every model the project uses. The accessories and effects are also imported in the same sync.

- **Scale.** Models are imported at scale 1.0 while **Sync Camera** is on, in order to match the MMD camera's interpolation. Otherwise they use the **Set Import Scale** preference when it is on, or else the **Scale** in **Options** (0.08 by default).
- **Finding the models.** Each PMX is looked for at the path saved in the PMM, then by file name in the PMM's folder and up to four folder levels below it.
- A project that uses the same PMX multiple times get independent imports.

<!-- SCREENSHOT: NineSync main panel with a PMM loaded -->

### Setting up by hand

1. Import the project's PMX models with mmd_tools. If you see a scale warning, use **Import at Scale 1.0 From Now On** and re-import the models.
2. Set **Source PMM** in the **NineSync** tab.
3. Refresh **PMX Models**. Tick each model to sync and choose its Blender **Target**.
4. To [check what will change](synchronization.md#reading-preview), select **Preview**. Select **Sync Now** to import.

### What to expect

- Motion and morphs go into separate NLA clips. Choose existing actions in **Motion** and **Shapekey**, or leave the fields empty to create clips.
- **Retime to Scene FPS** preserves playback speed when the scene uses a different frame rate. See [Retiming](synchronization.md#retiming).
- Accessories sync with FX installed. 
- Eligible MMD Tools Append rigs also show a [Rigify Remap](../rigify-remap/index.md) panel.

## Re-syncing and Force Resync

Use **Force Resync** in the **PMM Motion Inspector** to replace a clip with the MMD version. The Inspector also shows how many animated bones and morphs match your target. See [What happens to your edits](synchronization.md#what-happens-to-your-edits) and [Reading a PMM](reading-and-writing.md#reading-a-pmm).

## Settings

| Panel | Option | What it does |
|---|---|---|
| Options | Auto Scale From Model / Scale | Use the first enabled model's import scale or set one manually. |
| Options | UV Morphs | Animate UV offsets in material nodes. |
| Options | Sync Model Visibility | Apply model visibility to meshes in the viewport and render. |
| Options | Sync Model Constraints | Apply outside-parent bindings between models. |
| Options | MMDBridge Physics (Experimental) | Layer an MMDBridge-baked VMD over the PMM clip. See [Retiming](synchronization.md#retiming). |
| Model row | MMD Leg IK | Match MMD's knee bend by baking thigh and knee keys every frame in the PMM range. Off by default. |
| Camera & Light | Sync Camera / Sync Light | Import camera and light animation. |
| Camera & Light | Sync Constraints / Follow Bone Rotation | Follow the model and bone in each camera key, with optional bone rotation. |
| Audio | Sync Audio / Audio File | Add PMM audio or a file you choose to the sequencer at frame 0. |

## Limitations and troubleshooting

- Use **Support Report** to copy a report. Find `NineSyncLog` in Blender's Text Editor. See [Reporting and Triage](../../../triage.md).
- **Clean** removes NineSync-generated data and keeps your own actions, clips and shape keys.
