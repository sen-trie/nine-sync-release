---
hide:
  - toc
---

# Accessories and Effects in a PMM Sync

Your PMM contains a list of accessories and their animation. If you use MME, an `.emm` file beside the PMM can also tell NineSync which effects were assigned to them.

During a sync, Core reads the PMM and passes the accessory information to FX. FX then imports the `.x` files, applies their animation and builds their effects. If FX is not installed, Core shows a notice when the project contains accessories. You can also use FX on its own to import `.x` files directly ([FX Import](../../fx/index.md)).

## Which effect is used?

1. If you chose an **Effect File** in the **Accessory Directory** panel, FX uses it.
2. Otherwise, FX looks beside the PMM for an `.emm` with the same name. It checks the accessory's `[Effect]` entry first, then the file's `Default`. A value of `none` leaves the accessory without an effect. A value of `hide` hides it.
3. If there’s no assignment, FX looks beside the `.x` accessory for an `.fx` with the same name.

If the `.emm` points to a missing file, FX reports “Effect not found” and stops looking for that accessory's effect. The `.emm` can also assign effects to individual material subsets.

MME and the PMM can list accessories in different orders, so FX matches them by path. It also accounts for repeated accessories and can fall back to the file name when there is only one possible match.

## Cleaning up

Core's **Clean** button also asks FX to remove the accessories and effects it created. If an FX error occurs during a sync, it is logged and the rest of the sync can continue.

How the hand-over works is in [Accessory and FX Integration](how-it-works/accessory-fx-integration.md).
