<p align="center">
  <img src="zensical/docs/assets/logo.png" alt="NineSync" width="420">
</p>

NineSync brings MikuMikuDance (MMD) projects into Blender. Import and sync PMM projects, including model animations, morphs, cameras, lighting, audio, accessories and certain MME effects.

[![Watch the NineSync trailer on YouTube](https://img.youtube.com/vi/LmRH-bsRmpg/hqdefault.jpg)](https://www.youtube.com/embed/LmRH-bsRmpg)

See the [NineSync documentation](https://ninesync-docs.sentrie.workers.dev/) for installation, guides and troubleshooting.

## Project Scope

NineSync is developed across two components:

- **(Core) [PMM Bridge](https://github.com/sen-trie/nine-sync-core):** Syncs MMD projects, animations, morphs, cameras, lighting and audio.
- **(FX) [FX Importer](https://github.com/sen-trie/nine-sync-fx):** Imports `.x` accessories and applies supported `.fx` effects.

## Requirements

- Blender 5.3+
- [mmd_tools](https://extensions.blender.org/add-ons/mmd-tools/) 4.5.5+

## Installation

1. In Blender, open **Edit > Preferences > Get Extensions**.
2. Open the repositories menu and choose **Add Remote Repository**.
3. Enter `https://sen-trie.github.io/nine-sync-release/index.json`.
4. Find and install **NineSync**.

Alternatively, download the NineSync ZIP from [GitHub Releases](https://github.com/sen-trie/nine-sync-release/releases) and use **Install from Disk** in Blender's extension preferences.

Install the combined extension **or** the two standalone add-ons, not both at once.

## Getting started

1. Open Blender's **3D Viewport** and press **N** to show the sidebar.
2. Select the **NineSync** tab.
3. Choose your MMD `.pmm` project and set up the models you want to sync.
4. Click **Sync Now** to import or update the project.

You can also import `.x` accessories directly with **File > Import > MMD Accessory (.x)**.

## MME effect support

| MME effect category | NineSync FX support | Effect examples |
|---|---|---|
| Accessory geometry and particles | ✅ **Direct conversion** for supported `.x` + `.fx` effects, including sprite and mesh particles. | Beamman's Thunder lv2, Nuke2 |
| Model and material shaders | ✅ **Direct conversion** for supported `.fx` shaders, as editable materials on existing meshes. ToonDX converts partially. | ToonDX |
| Mesh deformation | ✅ **Direct conversion** for supported vertex effects, as Geometry Nodes modifiers on existing meshes. | FunyaFunya |
| Full-screen post-processing | 🟡 **Compositor groups** for selected effects. | AutoLuminous Basic, AutoLuminous Full, Diffusion, HgDOF, ToneMap v2 |
| Shadows and outlines | 🟡 **Compositor groups** for selected screen-space effects. FX skips dedicated MME shadow, depth and edge passes. | HgSSAO, o_PixelEdgeBlur |
| Off-screen scene capture | ❌ **Unsupported** for passes that need MME scene captures, including WorkingFloor's reflection. | WorkingFloor |
| GPU simulations | ❌ **Unsupported** for passes that depend on persistent MME simulation buffers. | fluid2D, ParticleEX2 |
| Full rendering pipelines | ❌ **Unsupported** for complete MME renderers. | Ray-MMD, sdPBR |


## Contributing

Report problems in this repository's issue tracker. To change code, open a pull request in the repository that owns it: [nine-sync-core](https://github.com/sen-trie/nine-sync-core) or [nine-sync-fx](https://github.com/sen-trie/nine-sync-fx). Documentation, packaging, translations and release changes belong here. See [CONTRIBUTING.md](CONTRIBUTING.md) for the short version and the [Developer Guide](DEVELOPER_GUIDE.md) for setup, architecture, tests, translations and the use of AI coding tools.

## License

Copyright 2026 sentrie. GPL-3.0-or-later. See `LICENSE`.
