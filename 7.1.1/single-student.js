/* DARKHAN SINGLE STUDENT SYSTEM V2 */
(() => {
  "use strict";

  const students = [
    "Рамазан", "Тұрғанжан", "Нұрай", "Әлқуат",
    "Шырай", "Гүлсезім", "Маржан", "Мариям",
    "Жансая", "Азиза", "Ақсезім", "Нұрболсын",
    "Ақнұр", "Іңкәр", "Асхат", "Аяжан",
    "Мирас", "Санжар", "Ерасыл", "Нұрасыл",
    "Расул", "Айнұр", "Дархан", "Айкерім"
  ];

  const lesson = location.pathname
    .split("/").filter(Boolean).pop();

  const attendanceKey = "darkhan-attendance-" + lesson;

  let index = 0;
  let wasActive = false;
  let scheduled = false;

  function present() {
    let absent = [];

    try {
      const saved = JSON.parse(
        localStorage.getItem(attendanceKey) || "[]"
      );
      if (Array.isArray(saved)) absent = saved;
    } catch (error) {
      console.warn("Қатысу тізімі оқылмады", error);
    }

    return students.filter(name => !absent.includes(name));
  }

  function make(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function activePage() {
    const count = document.getElementById("pageCount")
      ?.textContent || "";

    const title = document.getElementById("stageTitle")
      ?.textContent || "";

    return /^6\s*\//.test(count) ||
      /жеке тапсырма/i.test(title);
  }

  function init() {
    const content = document.getElementById("content");

    const sidebar =
      document.getElementById("controlPanel") ||
      document.querySelector(".sidebar") ||
      document.querySelector("aside");

    if (!content || !sidebar) return;

    // One control block only.
    document.getElementById("dhIndividualControls")?.remove();

    const controls = make("section", "side-section dh-solo-controls");
    controls.id = "dhSoloControls";
    controls.hidden = true;

    const heading = make(
      "h3", "", "👤 ЖЕКЕ ТАПСЫРМАЛАР"
    );

    const status = make("p", "dh-solo-status", "");

    const next = make(
      "button", "dh-solo-next", "Келесі оқушы →"
    );

    next.type = "button";

    controls.append(heading, status, next);
    sidebar.prepend(controls);

    next.addEventListener("click", () => {
      const list = present();

      if (!list.length) return;

      index = (index + 1) % list.length;
      render();
    });

    // Remove only the old attendance buttons.
    // The history game itself remains intact.
    function cleanOldButtons() {
      const attendance =
        document.getElementById("darkhanAttendance");

      if (attendance) {
        attendance.querySelectorAll("button").forEach(button => {
          if (
            /3\s*командаға бөлу|оқушы таңдау/i.test(
              button.textContent
            )
          ) {
            button.remove();
          }
        });
      }

      sidebar.querySelectorAll("button").forEach(button => {
        if (
          button.closest("#dhSoloControls") ||
          button.closest("#darkhanAttendance")
        ) return;

        if (
          /кездейсоқ студент таңдау|3\s*командаға бөлу/i.test(
            button.textContent
          )
        ) {
          button.hidden = true;
          button.classList.add("dh-remove-old-button");
        }
      });
    }

    // Hide the old duplicate roster on the right,
    // not the questions or the lesson itself.
    function hideLegacyRoster() {
      content.querySelectorAll(
        ".student-picker, .student-roster, " +
        ".roster-editor, .roster-box"
      ).forEach(node => {
        node.classList.add("dh-hide-legacy-roster");
      });

      content.querySelectorAll("textarea").forEach(field => {
        if (
          field.closest(".dh-solo-banner") ||
          field.closest(".dh-solo-controls")
        ) return;

        let node = field.parentElement;

        for (let depth = 0; depth < 4 && node; depth++) {
          if (
            node.classList.contains("card") ||
            node.id === "content"
          ) break;

          const text = node.textContent || "";

          if (
            /Тізімді қолдану|Кездейсоқ студент таңдау|Таңдалғаны:/i
              .test(text)
          ) {
            node.classList.add("dh-hide-legacy-roster");
            break;
          }

          node = node.parentElement;
        }
      });

      content.querySelectorAll("button").forEach(button => {
        if (
          /тізімді қолдану|кездейсоқ студент таңдау|таңдауды қайта бастау/i
            .test(button.textContent)
        ) {
          button.classList.add("dh-hide-legacy-roster");
        }
      });
    }

    function getQuestions() {
      const selectors = [
        ".question",
        ".individual-task",
        ".task-card",
        "[data-task-index]"
      ];

      for (const selector of selectors) {
        const matches = [
          ...content.querySelectorAll(selector)
        ].filter(node =>
          !node.closest("#dhSoloStudent") &&
          !node.closest(".dh-hide-legacy-roster")
        );

        if (matches.length) return matches;
      }

      // Fallback for tasks stored inside collapsible details.
      const details = [
        ...content.querySelectorAll("details")
      ].find(node =>
        /барлық\s+\d+\s+тапсырма/i.test(
          node.querySelector("summary")?.textContent || ""
        )
      );

      if (details) {
        details.open = true;

        const items = [
          ...details.querySelectorAll("li")
        ];

        if (items.length) return items;
      }

      return [];
    }

    function createBanner(card) {
      let banner = document.getElementById("dhSoloStudent");

      if (banner && card.contains(banner)) return banner;

      banner = make("section", "dh-solo-banner");
      banner.id = "dhSoloStudent";

      banner.append(
        make(
          "span",
          "dh-solo-label",
          "СҰРАҚҚА ЖАУАП БЕРЕТІН ОҚУШЫ"
        ),
        make("strong", "dh-solo-name", ""),
        make("span", "dh-solo-number", ""),
        make("p", "dh-solo-question", "")
      );

      card.prepend(banner);
      return banner;
    }

    function render() {
      if (!activePage()) return;

      const card = content.querySelector(".card");
      if (!card) return;

      const list = present();

      if (index >= list.length) index = 0;

      const banner = createBanner(card);
      const nameNode = banner.querySelector(".dh-solo-name");
      const numberNode = banner.querySelector(".dh-solo-number");
      const questionNode = banner.querySelector(".dh-solo-question");

      if (!list.length) {
        nameNode.textContent = "Қатысқан оқушы жоқ";
        numberNode.textContent = "0 / 0";
        questionNode.textContent =
          "Алдымен қатысу тізімін тексер.";

        status.textContent = "0 / 0";
        next.disabled = true;
        return;
      }

      const name = list[index];

      nameNode.textContent = name;
      numberNode.textContent =
        (index + 1) + " / " + list.length;

      status.textContent =
        name + " · " + (index + 1) + "/" + list.length;

      next.disabled = false;

      const questions = getQuestions();

      questions.forEach(node => {
        node.classList.remove("dh-solo-current-question");
      });

      if (questions.length) {
        const selected = questions[index % questions.length];

        selected.classList.add("dh-solo-current-question");

        const heading = selected.querySelector(
          "strong, h3, h4, .question-text"
        );

        const questionText = (
          heading?.textContent || selected.textContent || ""
        ).replace(/\s+/g, " ").trim();

        questionNode.textContent =
          "ТАПСЫРМА: " + questionText.slice(0, 280);

        const hiddenDetails = selected.closest("details");

        if (hiddenDetails) hiddenDetails.open = true;
      } else {
        questionNode.textContent =
          "Төмендегі жеке тапсырманы орында.";
      }

      hideLegacyRoster();
    }

    function refresh() {
      cleanOldButtons();

      const current = activePage();

      if (current && !wasActive) index = 0;

      wasActive = current;
      controls.hidden = !current;

      document.body.classList.toggle(
        "dh-solo-active",
        current
      );

      if (current) render();
    }

    function schedule() {
      if (scheduled) return;

      scheduled = true;

      queueMicrotask(() => {
        scheduled = false;
        refresh();
      });
    }

    const pageCount = document.getElementById("pageCount");

    if (pageCount) {
      new MutationObserver(schedule).observe(pageCount, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    new MutationObserver(schedule).observe(content, {
      childList: true
    });

    const attendance =
      document.getElementById("darkhanAttendance");

    if (attendance) {
      new MutationObserver(schedule).observe(attendance, {
        childList: true,
        subtree: true
      });
    }

    refresh();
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