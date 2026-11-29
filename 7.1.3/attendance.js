/* DARKHAN_ATTENDANCE_V1 */
(() => {
  "use strict";

  const defaultStudents = [
    "Рамазан", "Тұрғанжан", "Нұрай", "Әлқуат",
    "Шырай", "Гүлсезім", "Маржан", "Мариям",
    "Жансая", "Азиза", "Ақсезім", "Нұрболсын",
    "Ақнұр", "Іңкәр", "Асхат", "Аяжан",
    "Мирас", "Санжар", "Ерасыл", "Нұрасыл",
    "Расул", "Айнұр", "Дархан", "Айкерім"
  ];

  const lessonId = location.pathname
    .split("/")
    .filter(Boolean)
    .pop() || "history";

  const storageKey = "darkhan-attendance-" + lessonId;

  let absent = new Set();
  let studentQueue = [];
  let teams = [];

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    if (Array.isArray(saved)) {
      absent = new Set(
        saved.filter(name => defaultStudents.includes(name))
      );
    }
  } catch (error) {
    console.warn("Attendance state could not be loaded.", error);
  }

  function presentStudents() {
    return defaultStudents.filter(name => !absent.has(name));
  }

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function save() {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify([...absent])
      );
    } catch (error) {
      console.warn("Attendance could not be saved.", error);
    }
  }

  function makeButton(label, className, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.className = className;
    button.addEventListener("click", onClick);
    return button;
  }

  function makeElement(tag, text, className) {
    const element = document.createElement(tag);

    element.textContent = text;

    if (className) {
      element.className = className;
    }

    return element;
  }

  function init() {
    if (document.getElementById("darkhanAttendance")) {
      return;
    }

    const panel =
      document.getElementById("controlPanel") ||
      document.querySelector("aside") ||
      document.body;

    const wrapper = document.createElement("section");
    wrapper.id = "darkhanAttendance";
    wrapper.className = "side-section dh-attendance";

    const title = makeElement(
      "h3",
      "👥 Оқушылардың қатысуы"
    );

    const counter = makeElement("p", "", "dh-counter");
    const list = document.createElement("div");
    list.className = "dh-student-list";

    const actions = document.createElement("div");
    actions.className = "dh-attendance-actions";

    const result = makeElement(
      "div",
      "Оқушы таңдау немесе командаларға бөлу батырмасын бас.",
      "dh-attendance-result"
    );

    result.setAttribute("aria-live", "polite");

    const pickButton = makeButton(
      "🎲 Оқушы таңдау",
      "dh-action",
      pickStudent
    );

    const teamsButton = makeButton(
      "👥 3 командаға бөлу",
      "dh-action",
      buildTeams
    );

    const resetButton = makeButton(
      "↻ Барлығын қатысты деп белгілеу",
      "dh-reset",
      () => {
        if (!confirm("Барлық 24 оқушыны қатысты деп белгілейміз бе?")) {
          return;
        }

        absent.clear();
        studentQueue = [];
        teams = [];

        save();
        render();

        result.textContent = "Барлық оқушы қатысты деп белгіленді.";
      }
    );

    actions.append(pickButton, teamsButton, resetButton);
    wrapper.append(title, counter, list, actions, result);

    // Always place the attendance controls in the left sidebar.
    if (panel === document.body) {
      const dock = document.createElement("aside");
      dock.className = "dh-standalone-panel";
      dock.append(wrapper);
      document.body.prepend(dock);
    } else {
      panel.prepend(wrapper);
    }

    function syncLegacyRoster() {
      const names = presentStudents();

      const textareas = document.querySelectorAll(
        "#studentNames, textarea[data-students], " +
        "textarea[id*='roster'], textarea[id*='Roster']"
      );

      for (const field of textareas) {
        const nextValue = names.join("\n");

        if (field.value !== nextValue) {
          field.value = nextValue;
          field.dispatchEvent(
            new Event("input", { bubbles: true })
          );
        }
      }
    }

    function render() {
      const present = presentStudents();

      counter.textContent =
        "Қатысқан: " + present.length +
        " / 24 · Қатыспаған: " + absent.size;

      list.replaceChildren();

      defaultStudents.forEach((name, index) => {
        const isAbsent = absent.has(name);
        const item = document.createElement("div");

        item.className =
          "dh-student-row" +
          (isAbsent ? " dh-absent" : "");

        const label = makeElement(
          "span",
          (index + 1) + ". " + name
        );

        const button = makeButton(
          isAbsent ? "↩ Қайтару" : "✕",
          isAbsent ? "dh-restore" : "dh-remove",
          () => {
            if (isAbsent) {
              absent.delete(name);
            } else {
              absent.add(name);
            }

            // Rebuild random selections after attendance changes.
            studentQueue = [];
            teams = [];

            save();
            render();

            result.textContent =
              name +
              (isAbsent
                ? " — қайта қатысты."
                : " — қатыспаған деп белгіленді.") +
              " Командаларды қайта бөлуге болады.";
          }
        );

        button.setAttribute(
          "aria-label",
          isAbsent
            ? name + " — қатысқандарға қайтару"
            : name + " — қатыспаған деп белгілеу"
        );

        item.append(label, button);
        list.append(item);
      });

      syncLegacyRoster();
    }

    function pickStudent() {
      const present = presentStudents();

      if (!present.length) {
        result.textContent = "Қатысып отырған оқушы жоқ.";
        return;
      }

      // Do not repeat a student within one round.
      studentQueue = studentQueue.filter(
        name => present.includes(name)
      );

      if (!studentQueue.length) {
        studentQueue = shuffle(present);
      }

      const selected = studentQueue.shift();

      result.replaceChildren(
        makeElement("strong", "🎲 " + selected),
        makeElement(
          "p",
          "Осы айналымда қалған оқушы: " +
          studentQueue.length
        )
      );
    }

    function buildTeams() {
      const students = shuffle(presentStudents());

      if (!students.length) {
        result.textContent = "Командаға бөлетін оқушы жоқ.";
        return;
      }

      teams = [[], [], []];

      students.forEach((name, index) => {
        teams[index % 3].push(name);
      });

      result.replaceChildren();

      teams.forEach((members, index) => {
        const group = document.createElement("div");
        group.className = "dh-team";

        group.append(
          makeElement(
            "strong",
            (index + 1) + "-команда · " +
            members.length + " оқушы"
          )
        );

        group.append(
          makeElement(
            "p",
            members.length
              ? members.join(", ")
              : "Оқушы жоқ"
          )
        );

        result.append(group);
      });
    }

    // If the lesson recreates its content when switching pages,
    // keep the original student picker in sync.
    const content = document.getElementById("content");

    if (content) {
      new MutationObserver(() => {
        syncLegacyRoster();
      }).observe(content, {
        childList: true
      });
    }

    render();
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