---
hide:
  - toc
---

# Installation

## Requirements

- Blender **5.3+**
- [mmd_tools](https://extensions.blender.org/add-ons/mmd-tools/) **4.5.5+**

## Install NineSync as a Blender Extension

<div id="ninesync-install" hidden>
  <p>With Blender open, drag this button into the 3D viewport and add the remote repository.</p>
  <p><a class="md-button md-button--primary ninesync-install-link" draggable="true" data-repository="https://sen-trie.github.io/nine-sync-release/index.json">
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3"/>
    </svg>
    Drag and Drop into Blender
  </a></p>
</div>

<p id="ninesync-install-fallback">Open the <a href="https://sen-trie.github.io/nine-sync-release/">NineSync extension repository</a> and drag the NineSync package link into Blender.</p>

### Or add the repository manually

1. Open **Edit > Preferences > Get Extensions**.
2. Open the repository menu and choose **Add Remote Repository**.
3. Enter `https://sen-trie.github.io/nine-sync-release/index.json`.

After adding the repository, type **NineSync** in the searchbar and install it.

<figure markdown="1">

![NineSync listed under Available in Blender’s Get Extensions preferences, with the Install button visible](assets/images/extensions.png)

<figcaption>Install NineSync from Blender’s Get Extensions panel.</figcaption>

</figure>

Alternatively, download the combined extension ZIP from [NineSync Releases](https://github.com/sen-trie/nine-sync-release/releases) and install it with **Install from Disk**.

<!-- prettier-ignore -->
!!! warning "One install only"
    Use the combined NineSync extension as the normal installation. Do not install it alongside the standalone PMM Bridge and FX Importer add-ons.

## Getting started

1. After installation, press **N** in the **3D Viewport** and open the **NineSync** tab.
2. Select **Import Project** and choose a [supported project file](manual/core/pmm-sync/supported-project-formats.md).
3. [Review the import](manual/core/pmm-sync/index.md#using-pmm-sync), choose the models and rigs to use, then select **Import Project** to run the first sync.
4. After saving changes in MMD, click **Sync Now** to apply them.

For accessories without a PMM, use **File > Import > MMD Accessory (.x)**.
