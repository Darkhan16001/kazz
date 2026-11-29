/* DARKHAN HISTORY PHOTOS */
(() => {
  "use strict";

  async function init() {
    const content = document.getElementById("content");

    if (!content) return;

    let images = [];

    try {
      const response = await fetch("lesson-photos.json");

      if (!response.ok) throw new Error("Manifest unavailable");

      images = await response.json();
    } catch (error) {
      console.warn("Суреттер тізімі жүктелмеді", error);
      return;
    }

    if (!images.length) return;

    function makeGallery(items, heading) {
      const section = document.createElement("section");
      section.className = "dh-photo-section";

      const title = document.createElement("h3");
      title.className = "dh-photo-heading";
      title.textContent = heading;
      section.append(title);

      const grid = document.createElement("div");
      grid.className = "dh-photo-grid";

      items.forEach(item => {
        const figure = document.createElement("figure");
        figure.className = "dh-photo-card";

        const image = document.createElement("img");
        image.src = item.file;
        image.alt = item.name + " — тарихи бейне";
        image.loading = "lazy";
        image.decoding = "async";

        const caption = document.createElement("figcaption");

        const name = document.createElement("strong");
        name.textContent = item.name;

        const link = document.createElement("a");
        link.href = item.source;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Сурет дереккөзі";

        caption.append(name, link);
        figure.append(image, caption);

        image.addEventListener("error", () => {
          figure.remove();

          if (!grid.children.length) {
            section.remove();
          }
        }, { once: true });

        grid.append(figure);
      });

      section.append(grid);
      return section;
    }

    function updatePhotos() {
      const card = content.querySelector(".card");

      if (!card || card.querySelector(".dh-photo-section")) {
        return;
      }

      const count = document.getElementById("pageCount");
      const page = Number(
        (count?.textContent || "").split("/")[0].trim()
      );

      // 2 — түсіндірме I
      // 3 — түсіндірме II
      // 5 — дәптерге конспект
      let selected = [];
      let heading = "";

      if (page === 2) {
        selected = images.slice(0, 2);
        heading = "Тарихи тұлғалар мен бейнелер";
      } else if (page === 3) {
        selected = images.slice(1, 3);
        heading = "Тақырыпқа қатысты тарихи суреттер";
      } else if (page === 5) {
        selected = images;
        heading = "Конспектке арналған тарихи суреттер";
      } else {
        return;
      }

      if (!selected.length) return;

      const gallery = makeGallery(selected, heading);

      if (page === 5) {
        const notebook = card.querySelector(".notebook");

        if (notebook) {
          const noteTitle = notebook.querySelector(
            ".notebook-title, h2, h3"
          );

          if (noteTitle) {
            noteTitle.after(gallery);
          } else {
            notebook.prepend(gallery);
          }

          return;
        }
      }

      const firstHeading = card.querySelector("h3");

      if (firstHeading) {
        firstHeading.after(gallery);
      } else {
        card.append(gallery);
      }
    }

    updatePhotos();

    new MutationObserver(() => {
      updatePhotos();
    }).observe(content, {
      childList: true,
      subtree: false
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }
})();