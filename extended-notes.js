/* DARKHAN EXTENDED HISTORY NOTEBOOK */
(() => {
    "use strict";

    const lesson = location.pathname
        .split("/")
        .filter(Boolean)
        .pop();

    async function init() {
        const content = document.getElementById("content");

        if (!content) return;

        let sections = [];

        try {
            const response = await fetch("../extended-notes.json");

            if (!response.ok) {
                throw new Error("Notes file not found");
            }

            const data = await response.json();
            sections = data[lesson] || [];
        } catch (error) {
            console.error("Конспект жүктелмеді:", error);
            return;
        }

        if (!sections.length) return;

        function update() {
            const stageTitle =
                document.getElementById("stageTitle")
                    ?.textContent || "";

            const count =
                document.getElementById("pageCount")
                    ?.textContent || "";

            const isNotebook =
                /конспект/i.test(stageTitle) ||
                /^5\s*\//.test(count);

            if (!isNotebook) return;

            const card = content.querySelector(".card");

            if (!card) return;

            if (card.querySelector("#dhExtendedNotes")) {
                return;
            }

            const wrapper = document.createElement("section");
            wrapper.id = "dhExtendedNotes";
            wrapper.className = "dh-expanded-notes";

            const heading = document.createElement("h2");
            heading.textContent =
                "📘 Толықтырылған тарихи конспект";

            wrapper.append(heading);

            const intro = document.createElement("p");
            intro.className = "dh-notes-intro";
            intro.textContent =
                "Тақырыпты терең түсіну үшін төмендегі " +
                "негізгі тарихи деректерді, ұғымдарды " +
                "және қорытындыларды дәптерге жазыңдар.";

            wrapper.append(intro);

            sections.forEach((section, index) => {
                const block = document.createElement("article");
                block.className = "dh-note-block";

                const title = document.createElement("h3");
                title.textContent =
                    (index + 1) + ". " + section.title;

                const paragraph = document.createElement("p");
                paragraph.textContent = section.text;

                block.append(title, paragraph);
                wrapper.append(block);
            });

            const ending = document.createElement("div");
            ending.className = "dh-note-ending";

            const strong = document.createElement("strong");
            strong.textContent = "Қайталау тапсырмасы";

            const description = document.createElement("p");
            description.textContent =
                "Конспекттен 5 негізгі ұғымды, " +
                "3 маңызды тарихи деректі және " +
                "1 қорытынды ойды бөліп жазыңдар.";

            ending.append(strong, description);
            wrapper.append(ending);

            const notebook = card.querySelector(".notebook");

            if (notebook) {
                notebook.after(wrapper);
            } else {
                card.append(wrapper);
            }
        }

        update();

        new MutationObserver(() => {
            update();
        }).observe(content, {
            childList: true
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