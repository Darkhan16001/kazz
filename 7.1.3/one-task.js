/* DARKHAN RANDOM V4 ACTIVE */
(() => {
  "use strict";

  console.info("DARKHAN RANDOM V4 ACTIVE");

  const students = [
    "Рамазан", "Тұрғанжан", "Нұрай", "Әлқуат",
    "Шырай", "Гүлсезім", "Маржан", "Мариям",
    "Жансая", "Азиза", "Ақсезім", "Нұрболсын",
    "Ақнұр", "Іңкәр", "Асхат", "Аяжан",
    "Мирас", "Санжар", "Ерасыл", "Нұрасыл",
    "Расул", "Айнұр", "Дархан", "Айкерім"
  ];

  const subjects = {
    "7.1.1": [
      "Қоғамдық-саяси ойдың анықтамасын жаз және екі белгісін анықта.",
      "Әл-Фарабидің қайырымды қала идеясындағы үш қағиданы көрсет.",
      "«Құтты білік» еңбегінің негізгі құндылықтарын анықта.",
      "Орхон жазбаларындағы ел бірлігі идеясын түсіндір.",
      "Махмұд Қашқаридың еңбегінің тарихи маңызын сипатта.",
      "Қожа Ахмет Ясауи мұрасындағы адамгершілік идеясын анықта."
    ],
    "7.1.2": [
      "Керей мен Жәнібектің Қазақ хандығын құрудағы рөлін анықта.",
      "Қасым ханның қасқа жолы туралы үш мәлімет жаз.",
      "Есім ханның ескі жолының маңызын түсіндір.",
      "Тәуке ханның Жеті жарғысына байланысты мәселелерді анықта.",
      "Хан мен бидің қоғамдық қызметтерін салыстыр.",
      "Жыраулардың ел бірлігі туралы көзқарастарын сипатта."
    ],
    "7.1.3": [
      "Зар заман ағымының пайда болуының үш себебін анықта.",
      "Дулат Бабатайұлы шығармаларындағы қоғамдық сынды түсіндір.",
      "Шортанбай Қанайұлы көтерген екі құндылықты анықта.",
      "Мұрат Мөңкеұлы шығармаларындағы жер мәселесін сипатта.",
      "XIX ғасырдағы өзгерістер мен Зар заман поэзиясының байланысын көрсет.",
      "Зар заман ақындарының шығармаларындағы ортақ мәселені анықта."
    ],
    "7.1.4": [
      "Шоқан Уәлихановтың ғылыми қызметіндегі үш бағытты көрсет.",
      "Ыбырай Алтынсариннің білім саласындағы еңбектерін анықта.",
      "Абайдың қара сөздеріндегі адамгершілік идеясын сипатта.",
      "Шоқан мен Ыбырайдың қоғамдық қызметтерін салыстыр.",
      "Абайдың білім мен еңбек туралы көзқарасын түсіндір.",
      "Үш ағартушының қазақ қоғамына қосқан үлесін салыстыр."
    ],
    "7.2.1": [
      "Алаш ұлттық идеясының негізгі бес бағытын көрсет.",
      "Алаш бағдарламасындағы жер мәселесінің маңызын анықта.",
      "Алаш қозғалысының білім мен тілге қатысты мақсаттарын түсіндір.",
      "Автономия мен тәуелсіздіктің айырмасын көрсет.",
      "«Қазақ» газетінің қоғамдық рөлін сипатта.",
      "Әлихан, Ахмет және Міржақыптың қызметін салыстыр."
    ],
    "7.2.2": [
      "Қарқаралы петициясының тарихи маңызын анықта.",
      "Бірінші жалпықазақ съезінің негізгі мәселелерін көрсет.",
      "Екінші жалпықазақ съезі мен Алашорданың құрылуын түсіндір.",
      "Алаш партиясы мен Алашорда үкіметінің айырмасын анықта.",
      "Әлихан Бөкейхан мен Сәкен Сейфуллиннің саяси бағыттарын салыстыр.",
      "Тұрар Рысқұловтың қоғамдық-саяси қызметін сипатта."
    ]
  };

  const methods = [
    "Нақты үш тарихи мәлімет келтіріп, қысқаша жауап жаз.",
    "Кесте құр: тарихи дерек, түсіндірме, маңызы.",
    "Схема жаса: негізгі ой, екі дәлел, қорытынды.",
    "Себеп-салдарды анықтап, төрт тармақпен жаз."
  ];

  const lesson = location.pathname
    .split("/").filter(Boolean).pop();

  if (!subjects[lesson]) return;

  const attendanceKey =
    "darkhan-attendance-" + lesson;

  const tasks = Array.from(
    { length: 24 },
    (_, i) => ({
      text: subjects[lesson][i % 6],
      method: methods[Math.floor(i / 6)]
    })
  );

  let order = [];
  let taskOrder = [];
  let current = 0;
  let attendanceSignature = "";
  let wasActive = false;
  let scheduled = false;

  const $ = id => document.getElementById(id);

  function shuffle(items) {
    const arr = [...items];

    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
  }

  function presentStudents() {
    let absent = [];

    try {
      const saved = JSON.parse(
        localStorage.getItem(attendanceKey) || "[]"
      );

      if (Array.isArray(saved)) {
        absent = saved;
      }
    } catch (error) {
      console.warn("Қатысу тізімі оқылмады", error);
    }

    return students.filter(
      name => !absent.includes(name)
    );
  }

  function isIndividualPage() {
    const count = $("pageCount")?.textContent || "";
    const title = $("stageTitle")?.textContent || "";

    return /^6\s*\//.test(count) ||
      /жеке тапсырма/i.test(title);
  }

  function startNewRound(previousStudent = "") {
    const present = presentStudents();

    order = shuffle(present);

    // Avoid selecting the last student again immediately.
    if (
      order.length > 1 &&
      order[0] === previousStudent
    ) {
      [order[0], order[1]] = [order[1], order[0]];
    }

    taskOrder = shuffle(
      Array.from({ length: 24 }, (_, i) => i)
    );

    current = 0;
    attendanceSignature = JSON.stringify(present);
  }

  function create(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function init() {
    const content = $("content");

    const sidebar =
      $("controlPanel") ||
      document.querySelector(".sidebar") ||
      document.querySelector("aside");

    if (!content || !sidebar) {
      console.warn("DARKHAN V4: бет элементтері табылмады");
      return;
    }

    // Clear the previous picker controls.
    [
      "dhIndividualControls",
      "dhSoloControls",
      "dhOneTaskControls",
      "dhV4Controls"
    ].forEach(id => $(id)?.remove());

    const controls = create(
      "section",
      "side-section dh-v4-controls"
    );

    controls.id = "dhV4Controls";
    controls.hidden = true;

    const heading = create(
      "h3",
      "",
      "🎲 РАНДОМ ТАҢДАУ"
    );

    const status = create(
      "p",
      "dh-v4-status",
      ""
    );

    const next = create(
      "button",
      "dh-v4-next",
      "🎲 Келесі оқушы →"
    );

    next.type = "button";

    controls.append(heading, status, next);
    sidebar.prepend(controls);

    function removeOldControls() {
      const attendance = $("darkhanAttendance");

      attendance?.querySelectorAll("button")
        .forEach(button => {
          if (/3\s*командаға бөлу/i.test(
            button.textContent
          )) {
            button.remove();
          }
        });

      const oldPattern =
        /^(?:тізімді қолдану|кездейсоқ студент таңдау|таңдауды қайта бастау|келесі оқушы\s*→|3\s*командаға бөлу)/i;

      sidebar.querySelectorAll("button")
        .forEach(button => {
          if (controls.contains(button)) return;

          if (oldPattern.test(
            button.textContent.trim()
          )) {
            button.classList.add("dh-v4-old");
          }
        });

      sidebar.querySelectorAll(".side-section")
        .forEach(section => {
          if (
            section === controls ||
            section.contains(controls) ||
            (attendance && section.contains(attendance))
          ) return;

          const buttons = [
            ...section.querySelectorAll("button")
          ];

          if (
            buttons.length &&
            buttons.every(button =>
              button.classList.contains("dh-v4-old")
            )
          ) {
            section.classList.add("dh-v4-old");
          }
        });
    }

    function render() {
      if (!isIndividualPage()) return;

      const present = presentStudents();
      const signature = JSON.stringify(present);

      if (signature !== attendanceSignature) {
        startNewRound();
      }

      let panel = $("dhV4Panel");

      if (!panel || panel.parentElement !== content) {
        panel?.remove();

        panel = create(
          "section",
          "dh-v4-panel"
        );

        panel.id = "dhV4Panel";

        panel.append(
          create(
            "span",
            "dh-v4-label",
            "🎲 КЕЗДЕЙСОҚ ТАҢДАЛҒАН ОҚУШЫ"
          ),
          create("strong", "dh-v4-name", ""),
          create("span", "dh-v4-count", ""),
          create("span", "dh-v4-task-index", ""),
          create("h3", "dh-v4-question", ""),
          create("p", "dh-v4-method", "")
        );

        content.prepend(panel);
      }

      const nameEl = panel.querySelector(".dh-v4-name");
      const countEl = panel.querySelector(".dh-v4-count");
      const taskIndexEl = panel.querySelector(".dh-v4-task-index");
      const questionEl = panel.querySelector(".dh-v4-question");
      const methodEl = panel.querySelector(".dh-v4-method");

      if (!order.length) {
        nameEl.textContent = "Қатысқан оқушы жоқ";
        countEl.textContent = "0 / 0";
        taskIndexEl.textContent = "";
        questionEl.textContent = "Қатысу тізімін тексер.";
        methodEl.textContent = "";

        status.textContent = "0 / 0";
        next.disabled = true;
        return;
      }

      const name = order[current];
      const taskNumber = taskOrder[current];
      const task = tasks[taskNumber];

      nameEl.textContent = name;

      countEl.textContent =
        `${current + 1} / ${order.length}`;

      taskIndexEl.textContent =
        `№${taskNumber + 1} ТАПСЫРМА`;

      questionEl.textContent = task.text;
      methodEl.textContent = task.method;

      status.textContent =
        `${name} · ${current + 1}/${order.length}`;

      next.disabled = false;
    }

    next.addEventListener("click", () => {
      const present = presentStudents();

      if (!present.length) {
        render();
        return;
      }

      if (
        JSON.stringify(present) !== attendanceSignature
      ) {
        startNewRound();
      } else if (current + 1 < order.length) {
        current++;
      } else {
        // All present students completed one task.
        // Start another randomized round.
        startNewRound(order[current]);
      }

      render();
    });

    function refresh() {
      removeOldControls();

      const active = isIndividualPage();

      if (active && !wasActive) {
        startNewRound();
      }

      wasActive = active;
      controls.hidden = !active;

      document.body.classList.toggle(
        "dh-v4-active",
        active
      );

      if (active) {
        render();
      } else {
        $("dhV4Panel")?.remove();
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

    const pageCount = $("pageCount");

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

    const attendance = $("darkhanAttendance");

    if (attendance) {
      new MutationObserver(scheduleRefresh).observe(
        attendance,
        {
          childList: true,
          subtree: true
        }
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