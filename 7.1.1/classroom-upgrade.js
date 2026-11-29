/* DARKHAN CLASSROOM UPGRADE V1 */
(() => {
  "use strict";

  const lesson = location.pathname
    .split("/").filter(Boolean).pop();

  const record = window.DARKHAN_GAME_DATA?.[lesson];

  if (!record) return;

  const scores = [0, 0, 0];
  let step = 0;
  let answered = false;
  let lastStudent = "";

  const total = 27;
  const storageKey = "darkhan-classroom-game-" + lesson;

  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));

    if (
      saved &&
      Number.isInteger(saved.step) &&
      saved.step >= 0 &&
      saved.step <= total &&
      Array.isArray(saved.scores) &&
      saved.scores.length === 3
    ) {
      step = saved.step;
      saved.scores.forEach((value, i) => {
        scores[i] = Number(value) || 0;
      });
    }
  } catch (error) {
    console.warn("Ойын күйі жүктелмеді", error);
  }

  const $$ = id => document.getElementById(id);

  function save() {
    try {
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({ step, scores })
      );
    } catch (error) {
      console.warn("Ойын күйі сақталмады", error);
    }
  }

  function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }

  function button(text, handler, cls) {
    const node = element("button", text, cls || "dh-btn");
    node.type = "button";
    node.addEventListener("click", handler);
    return node;
  }

  function init() {
    const timer = $$("timer");
    const remaining = $$("remaining");
    const content = $$("content");
    const panel = $$("controlPanel") ||
      document.querySelector(".sidebar") ||
      document.querySelector("aside");

    if (!timer || !content || !panel) return;

    // 1. Timer and Almaty clock
    const timerBox = timer.closest(".side-section") ||
      timer.parentElement;

    if (timerBox) {
      timerBox.classList.add("dh-time-box");

      if (remaining) {
        remaining.classList.add("dh-remaining");
      }

      if (!$$("dhAlmatyClock")) {
        const clock = element("section", undefined, "dh-city-clock");
        clock.id = "dhAlmatyClock";

        const label = element("div", "АЛМАТЫ УАҚЫТЫ", "dh-clock-label");
        const value = element("strong", "", "dh-clock-value");

        clock.append(label, value);
        timerBox.append(clock);

        const format = new Intl.DateTimeFormat("kk-KZ", {
          timeZone: "Asia/Almaty",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hourCycle: "h23"
        });

        function tick() {
          value.textContent = format.format(new Date());
        }

        tick();
        setInterval(tick, 1000);
      }
    }

    // 2. Big selected-student name, top-right
    const studentBanner = element("div", undefined, "dh-student-banner");
    studentBanner.id = "dhStudentBanner";
    studentBanner.hidden = true;

    studentBanner.append(
      element("span", "СҰРАҚҚА ЖАУАП БЕРЕТІН ОҚУШЫ"),
      element("strong", "", "dh-selected-name")
    );

    document.body.append(studentBanner);

    function updateStudentBanner() {
      const custom = document.querySelector(
        ".dh-attendance-result strong"
      );

      const legacy = $$("studentResult");

      let name = "";

      if (custom) {
        name = custom.textContent
          .replace(/^[🎲\s]+/u, "")
          .trim();
      } else if (legacy) {
        const match = legacy.textContent.match(
          /Таңдалған студент:\s*(.+)/u
        );
        if (match) name = match[1].trim();
      }

      if (!name || name === lastStudent) return;

      lastStudent = name;
      studentBanner.querySelector(".dh-selected-name")
        .textContent = name;

      studentBanner.hidden = false;
    }

    document.addEventListener("click", event => {
      const target = event.target.closest("button");

      if (!target) return;

      if (
        target.classList.contains("dh-action") ||
        target.id === "pickStudent" ||
        /оқушы таңдау/i.test(target.textContent)
      ) {
        queueMicrotask(updateStudentBanner);
      }
    });

    const attendance = $$("darkhanAttendance");

    if (attendance) {
      new MutationObserver(updateStudentBanner).observe(
        attendance,
        { subtree: true, childList: true, characterData: true }
      );
    }

    // 3. Game control section in LEFT panel
    const sideGame = element("section", undefined, "side-section dh-game-controls");
    sideGame.id = "dhGameControls";
    sideGame.hidden = true;
    panel.prepend(sideGame);

    function makeTask() {
      if (step >= total) return null;

      const team = step % 3;
      const round = Math.floor(step / 3);

      if (round < 4) {
        const fact = record.facts[team * 4 + round];

        return {
          team,
          round,
          category: "ШЫН НЕМЕСЕ ЖАЛҒАН",
          text: fact[0],
          answer: Boolean(fact[1]),
          points: 5
        };
      }

      if (round < 7) {
        return {
          team,
          round,
          category: "ПРАКТИКАЛЫҚ ТАПСЫРМА",
          text: record.practice[(round - 4) * 3 + team],
          points: 10
        };
      }

      return {
        team,
        round,
        category: "КҮРДЕЛІ ТАПСЫРМА",
        text: record.hard[(round - 7) * 3 + team],
        points: 15
      };
    }

    function gamePageActive() {
      const page = $$("pageCount")?.textContent || "";
      const title = $$("stageTitle")?.textContent || "";

      return /^7\s*\//.test(page) ||
        /командалық ойын/i.test(title);
    }

    function showGame() {
      if (!gamePageActive()) {
        sideGame.hidden = true;
        return;
      }

      const card = content.querySelector(".card");

      if (!card) return;

      sideGame.hidden = false;
      card.classList.add("dh-game-mode");

      let arena = $$("dhGameArena");

      if (!arena) {
        arena = element("section", undefined, "dh-game-arena");
        arena.id = "dhGameArena";
        card.prepend(arena);
      }

      render(arena);
    }

    function render(arena) {
      arena.replaceChildren();
      sideGame.replaceChildren();

      sideGame.append(
        element("h3", "🎮 КОМАНДАЛЫҚ ОЙЫН"),
        element(
          "p",
          "4 шын/жалған · 3 тапсырма · 2 күрделі тапсырма",
          "dh-game-hint"
        )
      );

      const scoreRow = element("div", undefined, "dh-team-scores");

      scores.forEach((score, index) => {
        scoreRow.append(
          element(
            "div",
            (index + 1) + "-топ: " + score + " ұпай",
            "dh-team-score"
          )
        );
      });

      arena.append(scoreRow);

      if (step >= total) {
        arena.append(
          element("h2", "🏆 Ойын аяқталды"),
          element("p", "Барлық 27 тапсырма орындалды.")
        );

        const maximum = Math.max(...scores);
        const winners = scores
          .map((s, i) => s === maximum ? (i + 1) + "-топ" : null)
          .filter(Boolean);

        arena.append(
          element(
            "h3",
            maximum
              ? "Жеңімпаз: " + winners.join(", ")
              : "Ұпайлар қойылмады"
          )
        );

        sideGame.append(
          button("↻ Ойынды қайта бастау", resetGame)
        );

        return;
      }

      const task = makeTask();

      const top = element("div", undefined, "dh-task-header");

      top.append(
        element("span", (task.team + 1) + "-ТОП", "dh-current-team"),
        element(
          "span",
          "Тапсырма " + (step + 1) + " / " + total
        )
      );

      arena.append(top);

      arena.append(
        element("div", task.category, "dh-category"),
        element("h2", task.text, "dh-task-text")
      );

      const roundName =
        task.round < 4
          ? (task.round + 1) + "/4 — Шын немесе жалған"
          : task.round < 7
            ? (task.round - 3) + "/3 — Практикалық"
            : (task.round - 6) + "/2 — Күрделі";

      arena.append(
        element("p", roundName, "dh-round-status")
      );

      const result = element("div", "", "dh-task-feedback");
      result.setAttribute("aria-live", "polite");
      arena.append(result);

      const controls = element("div", undefined, "dh-game-actions");

      if (task.category === "ШЫН НЕМЕСЕ ЖАЛҒАН") {
        [true, false].forEach(value => {
          controls.append(
            button(
              value ? "✓ ШЫН" : "✕ ЖАЛҒАН",
              () => {
                if (answered) return;

                answered = true;

                const correct = value === task.answer;

                if (correct) {
                  scores[task.team] += task.points;
                }

                result.textContent = correct
                  ? "✅ Дұрыс! +" + task.points + " ұпай"
                  : "❌ Қате. Дұрыс жауап: " +
                    (task.answer ? "ШЫН" : "ЖАЛҒАН");

                controls.querySelectorAll("button")
                  .forEach(b => {
                    if (b.classList.contains("dh-answer-btn")) {
                      b.disabled = true;
                    }
                  });

                save();
                renderControls();
              },
              "dh-btn dh-answer-btn"
            )
          );
        });
      } else {
        controls.append(
          button(
            "✅ Дұрыс орындалды: +" + task.points,
            () => {
              if (answered) return;

              scores[task.team] += task.points;
              answered = true;

              result.textContent =
                "✅ " + (task.team + 1) +
                "-топқа " + task.points +
                " ұпай берілді.";

              save();
              renderControls();
            }
          )
        );

        controls.append(
          button("❌ Ұпай берілмейді", () => {
            if (answered) return;

            answered = true;
            result.textContent = "Бұл тапсырмаға ұпай берілмеді.";
            renderControls();
          })
        );
      }

      sideGame.append(
        element("p", "Қазір: " + (task.team + 1) + "-топ"),
        element("p", roundName),
        controls
      );

      const nextArea = element("div", undefined, "dh-next-area");
      sideGame.append(nextArea);

      function renderControls() {
        controls.querySelectorAll("button").forEach(b => {
          b.disabled = true;
        });

        nextArea.replaceChildren();

        nextArea.append(
          button("КЕЛЕСІ ТОП / ТАПСЫРМА →", () => {
            step++;
            answered = false;
            save();
            showGame();
          }, "dh-next-task")
        );

        // Refresh the visible score labels
        scoreRow.querySelectorAll(".dh-team-score")
          .forEach((node, i) => {
            node.textContent =
              (i + 1) + "-топ: " + scores[i] + " ұпай";
          });
      }

      if (answered) renderControls();

      sideGame.append(
        button("↻ Ойынды нөлдеу", resetGame, "dh-reset-game")
      );
    }

    function resetGame() {
      if (!confirm("Командалардың ойынын қайта бастаймыз ба?")) {
        return;
      }

      step = 0;
      answered = false;
      scores.fill(0);
      save();
      showGame();
    }

    let scheduled = false;

    function schedule() {
      if (scheduled) return;
      scheduled = true;

      queueMicrotask(() => {
        scheduled = false;
        showGame();
      });
    }

    new MutationObserver(schedule).observe(content, {
      childList: true
    });

    const pageCount = $$("pageCount");

    if (pageCount) {
      new MutationObserver(schedule).observe(pageCount, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    schedule();
    updateStudentBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded", init, { once: true }
    );
  } else {
    init();
  }
})();