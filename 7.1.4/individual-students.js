/* DARKHAN INDIVIDUAL STUDENT SYSTEM V1 */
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
    .split("/")
    .filter(Boolean)
    .pop();

  const attendanceKey = "darkhan-attendance-" + lesson;

  let currentStudent = 0;
  let wasIndividualPage = false;
  let scheduled = false;

  function getPresentStudents() {
    let absent = [];

    try {
      const saved = JSON.parse(
        localStorage.getItem(attendanceKey) || "[]"
      );

      if (Array.isArray(saved)) {
        absent = saved;
      }
    } catch (error) {
      console.warn("Қатысу тізімін оқу мүмкін болмады", error);
    }

    return students.filter(name => !absent.includes(name));
  }

  function isIndividualPage() {
    const page = document.getElementById("pageCount")
      ?.textContent || "";

    const title = document.getElementById("stageTitle")
      ?.textContent || "";

    return /^6\s*\//.test(page) ||
      /жеке тапсырма/i.test(title);
  }

  function makeElement(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;

    if (text !== undefined) {
      node.textContent = text;
    }

    return node;
  }

  function init() {
    const content = document.getElementById("content");
    const sidebar =
      document.getElementById("controlPanel") ||
      document.querySelector(".sidebar") ||
      document.querySelector("aside");

    if (!content || !sidebar) return;

    // Remove ONLY the attendance team-split button.
    // Keep the actual three-team history game.
    function removeTeamSplitButton() {
      const attendance =
        document.getElementById("darkhanAttendance");

      if (!attendance) return;

      attendance.querySelectorAll("button").forEach(button => {
        if (/3\s*командаға бөлу/i.test(button.textContent)) {
          button.remove();
        }
      });
    }

    const controls = makeElement(
      "section",
      "side-section dh-individual-controls"
    );

    controls.id = "dhIndividualControls";
    controls.hidden = true;

    const heading = makeElement(
      "h3",
      "",
      "👤 ЖЕКЕ ТАПСЫРМА"
    );

    const position = makeElement(
      "p",
      "dh-individual-position",
      ""
    );

    const next = makeElement(
      "button",
      "dh-next-student",
      "Келесі оқушы →"
    );

    next.type = "button";

    controls.append(heading, position, next);
    sidebar.prepend(controls);

    next.addEventListener("click", () => {
      const present = getPresentStudents();

      if (!present.length) return;

      currentStudent = (currentStudent + 1) % present.length;
      showStudent();
    });

    function showStudent() {
      if (!isIndividualPage()) return;

      const card = content.querySelector(".card");
      if (!card) return;

      const present = getPresentStudents();

      let box = document.getElementById(
        "dhIndividualStudent"
      );

      if (!box || !card.contains(box)) {
        box = makeElement(
          "div",
          "dh-individual-banner"
        );

        box.id = "dhIndividualStudent";

        box.append(
          makeElement(
            "span",
            "dh-banner-label",
            "СҰРАҚҚА ЖАУАП БЕРЕТІН ОҚУШЫ"
          ),
          makeElement(
            "strong",
            "dh-banner-name",
            ""
          ),
          makeElement(
            "span",
            "dh-banner-position",
            ""
          )
        );

        card.prepend(box);
      }

      content.querySelectorAll(
        ".question.dh-active-question"
      ).forEach(node => {
        node.classList.remove("dh-active-question");
      });

      if (!present.length) {
        box.querySelector(".dh-banner-name")
          .textContent = "Қатысқан оқушы жоқ";

        box.querySelector(".dh-banner-position")
          .textContent = "Қатысу тізімін тексер";

        position.textContent = "0 / 0";
        next.disabled = true;
        return;
      }

      if (currentStudent >= present.length) {
        currentStudent = 0;
      }

      const name = present[currentStudent];

      box.querySelector(".dh-banner-name")
        .textContent = name;

      const progress =
        (currentStudent + 1) + " / " + present.length;

      box.querySelector(".dh-banner-position")
        .textContent = progress;

      position.textContent =
        name + " · " + progress;

      next.disabled = false;

      // Highlight the relevant question on the right.
      const questions = [
        ...card.querySelectorAll(".question")
      ];

      if (questions.length) {
        const questionIndex =
          currentStudent % questions.length;

        const active = questions[questionIndex];

        active.classList.add("dh-active-question");
      }

      // Old top-right student banner should not compete
      // with the sequential student banner.
      document.body.classList.add(
        "dh-individual-page-active"
      );
    }

    function refresh() {
      removeTeamSplitButton();

      const active = isIndividualPage();

      if (active && !wasIndividualPage) {
        currentStudent = 0;
      }

      wasIndividualPage = active;
      controls.hidden = !active;

      document.body.classList.toggle(
        "dh-individual-page-active",
        active
      );

      if (active) {
        showStudent();
      }
    }

    function scheduleRefresh() {
      if (scheduled) return;

      scheduled = true;

      queueMicrotask(() => {
        scheduled = false;
        refresh();
      });
    }

    const pageCount =
      document.getElementById("pageCount");

    if (pageCount) {
      new MutationObserver(scheduleRefresh).observe(
        pageCount,
        {
          childList: true,
          characterData: true,
          subtree: true
        }
      );
    }

    new MutationObserver(scheduleRefresh).observe(
      content,
      { childList: true }
    );

    const attendance =
      document.getElementById("darkhanAttendance");

    if (attendance) {
      new MutationObserver(scheduleRefresh).observe(
        attendance,
        { childList: true, subtree: true }
      );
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