(function () {
  async function setup() {
    const install = document.getElementById("ninesync-install");
    if (!install || !install.hidden) return;

    const link = install.querySelector("a");
    const fallback = document.getElementById("ninesync-install-fallback");
    const repository = link.dataset.repository;
    try {
      const response = await fetch(repository);
      if (!response.ok) return;

      const index = await response.json();
      const extension = index.data.find((entry) => entry.id === "ninesync_bundled");
      if (!extension?.archive_url) return;

      const archive = new URL(extension.archive_url, repository);
      if (archive.origin !== new URL(repository).origin || !archive.pathname.endsWith(".zip")) return;

      archive.searchParams.set("repository", repository);
      for (const key of ["blender_version_min", "blender_version_max", "platforms", "python_versions"]) {
        if (extension[key]?.length) archive.searchParams.set(key, extension[key]);
      }

      // Keep the href for native dragging into Blender, but disable browser navigation.
      if (!install.hidden) return;
      for (const type of ["click", "auxclick", "contextmenu"]) {
        link.addEventListener(type, (event) => event.preventDefault());
      }
      link.href = archive.href;
      install.hidden = false;
      fallback.hidden = true;
    } catch {
      // The repository page and manual steps stay available if the index cannot be read.
    }
  }

  if (typeof document$ !== "undefined" && document$.subscribe) document$.subscribe(setup);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
