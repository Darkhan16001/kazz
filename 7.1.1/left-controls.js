/* DARKHAN_LEFT_CONTROLS_START */
(() => {
  "use strict";

  function mount() {
    const body = document.body;
    const panel = document.getElementById("controlPanel");
    const content = document.getElementById("content");
    const toggle = document.getElementById("togglePanel");

    if (
      !panel ||
      !content ||
      !toggle ||
      !window.LESSON ||
      body.classList.contains("darkhan-left-controls")
    ) {
      return;
    }

    const mobile = window.matchMedia("(max-width: 950px)");
    const main = document.querySelector(".main");
    const topbar = document.querySelector(".topbar");

    const restore = document.createElement("button");
    restore.type = "button";
    restore.className = "left-controls-restore";
    restore.textContent = "☰ Сабақ мәзірі";
    restore.setAttribute("aria-controls", "controlPanel");

    const backdrop = document.createElement("div");
    backdrop.className = "left-controls-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    const dock = document.createElement("section");
    const heading = document.createElement("h4");
    const context = document.createElement("div");
    const actions = document.createElement("div");

    dock.className = "side-section left-stage-controls";
    heading.id = "leftStageHeading";
    dock.setAttribute("aria-labelledby", heading.id);

    context.className = "left-stage-context";
    context.setAttribute("aria-live", "polite");

    actions.className = "left-stage-actions";

    dock.append(heading, context, actions);

    panel.prepend(toggle);
    panel.querySelector("h3").after(dock);

    body.append(backdrop, restore);
    body.classList.add("darkhan-left-controls");

    content.tabIndex = -1;

    panel.setAttribute(
      "aria-label",
      "Сабақтың басқару мәзірі"
    );

    function setClosed(closed, focus = true) {
      const modal = mobile.matches && !closed;

      body.classList.toggle("panel-hidden", closed);
      body.classList.toggle("left-drawer-open", modal);

      toggle.textContent = closed
        ? "Мәзірді көрсету"
        : "Мәзірді жасыру";

      toggle.setAttribute(
        "aria-expanded",
        String(!closed)
      );

      restore.setAttribute(
        "aria-expanded",
        String(!closed)
      );

      if (main) main.inert = modal;
      if (topbar) topbar.inert = modal;

      if (modal) {
        panel.setAttribute("role", "dialog");
        panel.setAttribute("aria-modal", "true");
      } else {
        panel.removeAttribute("role");
        panel.removeAttribute("aria-modal");
      }

      if (focus) {
        (closed ? restore : toggle).focus({
          preventScroll: true
        });
      }
    }

    toggle.onclick = () => {
      setClosed(
        !body.classList.contains("panel-hidden")
      );
    };

    restore.onclick = () => setClosed(false);
    backdrop.onclick = () => setClosed(true);

    mobile.addEventListener("change", () => {
      setClosed(
        mobile.matches,
        panel.contains(document.activeElement) ||
        document.activeElement === restore
      );
    });

    function refresh() {
      const active = document.activeElement;
      const hadFocus = actions.contains(active);

      const wasAnswer =
        active &&
        active.dataset.answer !== undefined;

      const previousAction =
        active &&
        active.dataset.action;

      const buttons = [
        ...content.querySelectorAll("button")
      ];

      heading.textContent =
        document.getElementById("stageTitle").textContent +
        " · Әрекеттер";

      context.replaceChildren();

      content.querySelectorAll(
        ".game-box > .stage-time, " +
        ".game-box > h3, " +
        ".game-box > .notice"
      ).forEach(node => {
        const paragraph = document.createElement("p");

        paragraph.textContent = node.textContent
          .replace(/\s+/g, " ")
          .trim();

        context.append(paragraph);
      });

      actions.replaceChildren(...buttons);

      dock.hidden = buttons.length === 0;

      if (hadFocus && buttons.length) {
        const next = wasAnswer
          ? actions.querySelector(
              '[data-action="nextQuestion"]'
            )
          : ["nextQuestion", "newGame"].includes(
              previousAction
            )
            ? actions.querySelector("[data-answer]")
            : null;

        const target =
          next && !next.disabled
            ? next
            : buttons.find(button => !button.disabled);

        if (target) {
          target.focus({
            preventScroll: true
          });
        }
      }
    }

    new MutationObserver(records => {
      if (
        records.some(record => record.addedNodes.length)
      ) {
        refresh();
      }
    }).observe(content, {
      childList: true
    });

    document.addEventListener("click", event => {
      if (
        !mobile.matches ||
        body.classList.contains("panel-hidden")
      ) {
        return;
      }

      const button = event.target.closest("button");

      if (!button) return;

      const navigation = button.matches(
        "[data-page], #previous, #next"
      );

      if (button.disabled && !navigation) return;

      if (
        navigation ||
        button.matches(
          '[data-action="pick"], ' +
          '[data-action="saveRoster"], ' +
          '[data-action="copy"], ' +
          '[data-action="print"]'
        )
      ) {
        queueMicrotask(() => {
          setClosed(true, false);

          content.focus({
            preventScroll: true
          });
        });
      }
    });

    document.addEventListener("keydown", event => {
      if (
        !mobile.matches ||
        body.classList.contains("panel-hidden")
      ) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        setClosed(true);
        return;
      }

      if (event.key !== "Tab") return;

      const items = [
        ...panel.querySelectorAll(
          'button:not([disabled]), ' +
          'a[href], summary, [tabindex="0"]'
        )
      ].filter(element =>
        element.getClientRects().length
      );

      const first = items[0];
      const last = items[items.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    });

    refresh();
    setClosed(mobile.matches, false);
  }

  if (
    document.readyState === "complete" ||
    document.querySelector("#content > .card")
  ) {
    mount();
  } else {
    document.addEventListener(
      "DOMContentLoaded",
      mount,
      { once: true }
    );
  }
})();
/* DARKHAN_LEFT_CONTROLS_END */