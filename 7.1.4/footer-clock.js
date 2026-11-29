/* DARKHAN FOOTER CLOCK FIX */

(() => {
    "use strict";

    function init() {
        const footer =
            document.querySelector("footer.footer") ||
            document.querySelector(".main footer") ||
            document.querySelector("footer");

        if (!footer) return;

        function applyFrame() {
            const candidates = [
                ...footer.querySelectorAll("*")
            ];

            const target = candidates.find(element => {
                const text = element.textContent.trim();

                return /^Алматы\s*[:：]\s*\d{1,2}:\d{2}/u.test(text) &&
                    ![...element.children].some(child =>
                        /^Алматы\s*[:：]\s*\d{1,2}:\d{2}/u.test(
                            child.textContent.trim()
                        )
                    );
            });

            if (target) {
                target.classList.add("dh-footer-clock");
                return;
            }

            // If the clock is a direct text node in the footer
            for (const node of [...footer.childNodes]) {
                if (
                    node.nodeType === Node.TEXT_NODE &&
                    /^Алматы\s*[:：]\s*\d{1,2}:\d{2}/u.test(
                        node.textContent.trim()
                    )
                ) {
                    const clock = document.createElement("span");
                    clock.className = "dh-footer-clock";
                    clock.textContent = node.textContent.trim();
                    node.replaceWith(clock);
                    return;
                }
            }
        }

        applyFrame();

        new MutationObserver(applyFrame).observe(footer, {
            childList: true,
            subtree: true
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