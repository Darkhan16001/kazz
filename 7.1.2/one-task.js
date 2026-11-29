/* DARKHAN: ONE STUDENT = ONE TASK, V3 */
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

  const subjects = {
    "7.1.1": [
      "Қоғамдық-саяси ойдың анықтамасын жаз және оның екі белгісін анықта.",
      "Әл-Фарабидің қайырымды қала идеясындағы үш маңызды қағиданы көрсет.",
      "Жүсіп Баласағұнидің «Құтты білік» еңбегіндегі негізгі құндылықтарды анықта.",
      "Орхон жазбаларындағы ел бірлігі идеясын екі тарихи дерекпен түсіндір.",
      "Махмұд Қашқаридың еңбегінің тарихи маңызын сипатта.",
      "Қожа Ахмет Ясауи мұрасындағы адамгершілік идеяларын анықта."
    ],
    "7.1.2": [
      "Керей мен Жәнібек хандардың Қазақ хандығының құрылуындағы рөлін анықта.",
      "Қасым ханның қасқа жолы туралы үш маңызды мәлімет жаз.",
      "Есім ханның ескі жолының тарихи маңызын түсіндір.",
      "Тәуке ханның Жеті жарғысымен байланысты мәселелерді анықта.",
      "Хан мен бидің қоғамдық қызметін салыстыр.",
      "Жыраулардың ел бірлігі туралы көзқарастарын сипатта."
    ],
    "7.1.3": [
      "Зар заман ағымының пайда болуына әсер еткен үш себепті анықта.",
      "Дулат Бабатайұлы шығармаларындағы қоғамдық сынды түсіндір.",
      "Шортанбай Қанайұлы көтерген екі құндылықты анықта.",
      "Мұрат Мөңкеұлы шығармаларындағы жер мәселесін сипатта.",
      "XIX ғасырдағы өзгерістер мен Зар заман поэзиясының байланысын көрсет.",
      "Дулат, Шортанбай және Мұрат шығармаларындағы ортақ мәселені анықта."
    ],
    "7.1.4": [
      "Шоқан Уәлихановтың ғылыми қызметіндегі үш бағытты көрсет.",
      "Ыбырай Алтынсариннің білім саласындағы еңбектерін анықта.",
      "Абай Құнанбайұлының қара сөздеріндегі адамгершілік идеяларын сипатта.",
      "Шоқан мен Ыбырайдың қоғамдық қызметін салыстыр.",
      "Абайдың білім және еңбек туралы көзқарасын түсіндір.",
      "Үш ағартушының қазақ қоғамына қосқан үлесін салыстыр."
    ],
    "7.2.1": [
      "Алаш ұлттық идеясының негізгі бес бағытын көрсет.",
      "Алаш бағдарламасындағы жер мәселесінің маңызын анықта.",
      "Алаш қозғалысының білім мен тілге қатысты мақсаттарын түсіндір.",
      "Автономия мен тәуелсіздік ұғымдарының айырмасын көрсет.",
      "1913 жылдан шыққан «Қазақ» газетінің қоғамдық рөлін сипатта.",
      "Әлихан Бөкейхан, Ахмет Байтұрсынұлы және Міржақып Дулатұлының қызметін салыстыр."
    ],
    "7.2.2": [
      "1905 жылғы Қарқаралы петициясының тарихи маңызын анықта.",
      "1917 жылғы Бірінші жалпықазақ съезінің негізгі мәселелерін көрсет.",
      "Екінші жалпықазақ съезі мен Алашорданың құрылуын байланыстырып түсіндір.",
      "Алаш партиясы мен Алашорда үкіметінің айырмасын анықта.",
      "Әлихан Бөкейхан мен Сәкен Сейфуллиннің саяси бағыттарын салыстыр.",
      "Тұрар Рысқұловтың қоғамдық-саяси қызметін сипатта."
    ]
  };

  const methods = [
    "Дәптерге қысқаша жауап жаз. Нақты үш тарихи мәлімет келтір.",
    "Кесте жаса: тарихи дерек, түсіндірме, маңызы.",
    "Схема құрастыр: негізгі ой, екі дәлел және қорытынды.",
    "Себеп пен салдарды анықта. Жауабыңды төрт тармақпен жаз."
  ];

  const lesson = location.pathname
    .split("/").filter(Boolean).pop();

  const baseTasks = subjects[lesson];
  if (!baseTasks) return;

  const attendanceKey = "darkhan-attendance-" + lesson;

  // 6 тақырыптық тапсырма x 4 орындау тәсілі = 24 нұсқа.
  const tasks = Array.from({ length: 24 }, (_, i) => ({
    number: i + 1,
    title: baseTasks[i % baseTasks.length],
    instruction: methods[Math.floor(i / baseTasks.length)]
  }));

  let studentIndex = 0;
let randomOrder = [];
let attendanceSnapshot = "";

function shuffleStudents(list) {
  const result = [...list];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function getRandomOrder() {
  const present = presentStudents();
  const signature = JSON.stringify(present);

  if (signature !== attendanceSnapshot) {
    randomOrder = shuffleStudents(present);
    attendanceSnapshot = signature;
    studentIndex = 0;
  }

  return randomOrder;
}
  let wasActive = false;

  function presentStudents() {
    let absent = [];

    try {
      const value = JSON.parse(
        localStorage.getItem(attendanceKey) || "[]"
      );

      if (Array.isArray(value)) absent = value;
    } catch (error) {
      console.warn("Қатысу тізімі оқылмады", error);
    }

    return students.filter(name => !absent.includes(name));
  }

  function isIndividualPage() {
    const count = document.getElementById("pageCount")
      ?.textContent || "";

    const title = document.getElementById("stageTitle")
      ?.textContent || "";

    return /^6\s*\//.test(count) ||
      /жеке тапсырма/i.test(title);
  }

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function init() {
    const content = document.getElementById("content");

    const sidebar =
      document.getElementById("controlPanel") ||
      document.querySelector(".sidebar") ||
      document.querySelector("aside");

    if (!content || !sidebar) return;

    // Ескі жеке тапсырма басқару блоктарын алып тастау.
    [
      "dhIndividualControls",
      "dhSoloControls",
      "dhOneTaskControls"
    ].forEach(id => {
      document.getElementById(id)?.remove();
    });

    const controls = node(
      "section",
      "side-section dh-one-task-controls"
    );

    controls.id = "dhOneTaskControls";
    controls.hidden = true;

    const heading = node(
      "h3",
      "",
      "👤 ЖЕКЕ ТАПСЫРМА"
    );

    const status = node("p", "dh-one-task-status", "");

    const next = node(
      "button",
      "dh-one-task-next",
      "Келесі оқушы →"
    );

    next.type = "button";

    controls.append(heading, status, next);
    sidebar.prepend(controls);

    next.addEventListener("click", () => {
      const present = getRandomOrder();
      if (!present.length) return;

      studentIndex++;

      if (studentIndex >= present.length) {
        randomOrder = shuffleStudents(presentStudents());
        studentIndex = 0;
      }

      show();
    });

    function cleanAttendanceButtons() {
      const attendance =
        document.getElementById("darkhanAttendance");

      if (!attendance) return;

      for (const button of attendance.querySelectorAll("button")) {
        if (/3\s*командаға бөлу|оқушы таңдау/i.test(
          button.textContent
        )) {
          button.remove();
        }
      }
    }

    function show() {
      if (!isIndividualPage()) return;

      const card = content.querySelector(".card");
      if (!card) return;

      const present = getRandomOrder();

      let panel = document.getElementById("dhOneTaskPanel");

      if (!panel || !card.contains(panel)) {
        panel = node("section", "dh-one-task-panel");
        panel.id = "dhOneTaskPanel";

        panel.append(
          node("span", "dh-one-task-label",
            "СҰРАҚҚА ЖАУАП БЕРЕТІН ОҚУШЫ"),
          node("strong", "dh-one-task-name", ""),
          node("span", "dh-one-task-progress", ""),
          node("div", "dh-one-task-number", ""),
          node("h3", "dh-one-task-question", ""),
          node("p", "dh-one-task-instruction", "")
        );

        card.prepend(panel);
      }

      const name = panel.querySelector(".dh-one-task-name");
      const progress = panel.querySelector(".dh-one-task-progress");
      const number = panel.querySelector(".dh-one-task-number");
      const question = panel.querySelector(".dh-one-task-question");
      const instruction = panel.querySelector(".dh-one-task-instruction");

      if (!present.length) {
        name.textContent = "Қатысқан оқушы жоқ";
        progress.textContent = "0 / 0";
        number.textContent = "";
        question.textContent = "Қатысу тізімін тексер.";
        instruction.textContent = "";
        status.textContent = "0 / 0";
        next.disabled = true;
        return;
      }

      studentIndex %= present.length;

      const selectedName = present[studentIndex];
      const task = tasks[studentIndex];

      name.textContent = selectedName;
      progress.textContent =
        (studentIndex + 1) + " / " + present.length;

      number.textContent =
        task.number + "-ТАПСЫРМА";

      question.textContent = task.title;
      instruction.textContent = task.instruction;

      status.textContent =
        selectedName + " · " +
        (studentIndex + 1) + "/" + present.length;

      next.disabled = false;
    }

    function refresh() {
      cleanAttendanceButtons();

      const active = isIndividualPage();

      if (active && !wasActive) {
        studentIndex = 0;
        randomOrder = shuffleStudents(presentStudents());
        attendanceSnapshot = JSON.stringify(presentStudents());
      }

      wasActive = active;
      controls.hidden = !active;

      document.body.classList.toggle(
        "dh-one-task-active", active
      );

      if (active) show();
    }

    const pageCount = document.getElementById("pageCount");

    if (pageCount) {
      new MutationObserver(refresh).observe(pageCount, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    new MutationObserver(refresh).observe(content, {
      childList: true
    });

    const attendance =
      document.getElementById("darkhanAttendance");

    if (attendance) {
      new MutationObserver(refresh).observe(attendance, {
        childList: true,
        subtree: true
      });
    }

    refresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });
  } else {
    init();
  }
})();