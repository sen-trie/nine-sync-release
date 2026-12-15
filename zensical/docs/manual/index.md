---
hide:
  - toc
---

# Manual

This manual can be read as needed, in any order. Each feature also has an optional **"How X Works"** section, which explains the deeper design decisions.

## How the parts fit together

The diagram below shows how NineSync brings MMD scenes into Blender.

- Core reads the PMM project and sends its motion to mmd_tools, which also  imports the PMX models.
- FX imports the accessories and converts supported effects into Blender nodes.

<div class="arch-figure" markdown="1" tabindex="0" role="region" aria-label="Architecture diagram">

<figure markdown="1">

![NineSync architecture showing the flow from PMM, PMX and effect files through Core, mmd_tools and FX into Blender scene data.](../assets/images/architecture.svg){ .no-lightbox }

<figcaption>How Core and FX turn MMD files into Blender scene data.</figcaption>

</figure>

</div>

## (Core) PMM Bridge

- [PMM Create](core/pmm-create/index.md): write an MMD project from your Blender scene.
- [PMM Sync](core/pmm-sync/index.md): bring a project into Blender and keep it up to date.
    - [Supported Project Formats](core/pmm-sync/supported-project-formats.md)
    - [PMM Reading and Writing](core/pmm-sync/reading-and-writing.md)
    - [Synchronization](core/pmm-sync/synchronization.md)
    - [Accessories and Effects in a PMM Sync](core/pmm-sync/accessories-and-effects.md)
    - [How PMM Sync Works](core/pmm-sync/how-it-works/index.md)
- [Rigify Remap](core/rigify-remap/index.md): carry PMM motion onto a Rigify rig.
    - [Creating Rigify Rig from MMD](core/rigify-remap/creating-rigify-rig.md)
    - [How Rigify Remap Works](core/rigify-remap/how-it-works/index.md)

## (FX) FX Importer

- [FX Import](fx/index.md): import MME effects into Blender.
    - [Getting Started](fx/import.md)
    - [Geometry Nodes Setup](fx/geometry-nodes/index.md)
    - [Shader Nodes Setup](fx/shader-nodes.md)
    - [Compositor Assets](fx/compositor-assets.md)
    - [How FX Works](fx/how-it-works/index.md)
