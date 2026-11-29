/* DARKHAN ALL PAGES FRAME ENGINE */
(() => {
    "use strict";

    function initFrames() {
        const content = document.getElementById("content");

        if (!content) {
            console.warn("DARKHAN: #content табылмады");
            return;
        }

        function updateFrames() {

            // Әр түсіндірме мен мәтінге рамка
            content.querySelectorAll(
                "p, ul, ol, blockquote"
            ).forEach(element => {

                if (element.closest(
                    ".video-frame, .video-buttons, " +
                    ".student-picker, .dh-attendance, " +
                    ".left-stage-controls, " +
                    ".progress-info, .score-row, " +
                    ".figure, .image-fallback, " +
                    ".answer-option, .slide-counter"
                )) {
                    return;
                }

                const text = element.textContent
                    .replace(/\s+/g, " ")
                    .trim();

                if (text.length >= 45) {
                    element.classList.add("dh-text-frame");
                }
            });

            // Бөлімдердің өзіне қосымша рамка
            content.querySelectorAll(
                ".theory-block, .theory-section, " +
                ".explanation-block, .concept-block, " +
                ".lesson-block, .content-block"
            ).forEach(element => {
                element.classList.add("dh-section-frame");
            });
        }

        // Бірінші бет
        updateFrames();

        // Келесі бет, алдыңғы бет, ойын, конспект:
        // жаңадан шыққан мәтіндерге де рамка
        const observer = new MutationObserver(records => {
            if (records.some(record =>
                record.type === "childList" &&
                record.addedNodes.length > 0
            )) {
                updateFrames();
            }
        });

        observer.observe(content, {
            childList: true,
            subtree: true
        });

        console.log("DARKHAN: Барлық беттердің рамка жүйесі қосылды");
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initFrames,
            { once: true }
        );
    } else {
        initFrames();
    }
})();