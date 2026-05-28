/* global GALLERY_DATA */

const PREVIEW_SIZE = 160;

function $(sel, root = document) {
  return root.querySelector(sel);
}

function fileBaseName(path) {
  const parts = path.split("/");
  const file = parts[parts.length - 1] ?? path;
  return file.replace(/\.[^.]+$/, "");
}

function safeUrl(path) {
  // Spaces and parentheses in filenames must be URI-encoded for the browser.
  return encodeURI(path);
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.loading = "lazy";
    img.src = url;

    const done = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) resolve(img);
      else reject(new Error("Image loaded but has no dimensions"));
    };

    if (img.complete) {
      queueMicrotask(done);
      return;
    }

    img.onload = done;
    img.onerror = () => reject(new Error("Failed to load image"));
  });
}

function createCard(path) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "card";
  btn.dataset.path = path;
  btn.setAttribute("aria-label", `Open ${fileBaseName(path)} fullscreen`);

  const thumb = document.createElement("div");
  thumb.className = "thumb";

  const img = document.createElement("img");
  img.className = "thumb__img";
  img.alt = fileBaseName(path);
  img.loading = "lazy";
  img.decoding = "async";
  img.src = safeUrl(path);
  thumb.appendChild(img);

  const name = document.createElement("div");
  name.className = "card__name";
  name.textContent = fileBaseName(path);

  btn.appendChild(thumb);
  btn.appendChild(name);

  btn.addEventListener("click", () => {
    if (typeof window.openLightbox === "function") window.openLightbox(path);
  });
  return btn;
}

function renderGalleries() {
  const galleries = document.querySelectorAll("[data-gallery]");
  for (const el of galleries) {
    const key = el.getAttribute("data-gallery");
    const items = (key && GALLERY_DATA && GALLERY_DATA[key]) || [];
    el.innerHTML = "";
    for (const path of items) el.appendChild(createCard(path));
  }
}

function setupLightbox() {
  const dialog = $("#lightbox");
  const img = $("#lightbox-img");
  const title = $("#lightbox-title");
  const closeBtn = $("#lightbox-close");
  const openBtn = $("#lightbox-open");

  if (!dialog || !img || !title || !closeBtn || !openBtn) return;

  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    const clickOutside =
      e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    if (clickOutside) dialog.close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dialog.open) dialog.close();
  });

  window.openLightbox = (path) => {
    const url = safeUrl(path);
    img.src = url;
    img.alt = fileBaseName(path);
    title.textContent = fileBaseName(path);
    openBtn.href = url;
    if (!dialog.open) dialog.showModal();
  };
}

function setupDiscordCopy() {
  const btn = $("#copy-discord");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const text = "ales496";
    try {
      await navigator.clipboard.writeText(text);
      const prev = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = prev;
      }, 900);
    } catch {
      // Fallback: prompt for manual copy if clipboard is blocked.
      window.prompt("Copy Discord username:", text);
    }
  });
}

function init() {
  $("#year").textContent = String(new Date().getFullYear());

  setupLightbox();
  setupDiscordCopy();
  renderGalleries();
}

document.addEventListener("DOMContentLoaded", init);

