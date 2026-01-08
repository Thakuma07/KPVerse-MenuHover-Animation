document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const closeBtn = document.querySelector(".close-btn");
    const menuContainer = document.querySelector(".menu-container");
    const menuItems = document.querySelectorAll(".menu-item");

    /* ---------------- MENU OPEN / CLOSE ---------------- */

    menuToggle.addEventListener("click", () => {
        menuContainer.style.left = "0%";
        shuffleAll();
        animateMenuItems(menuItems, "in");
    });

    closeBtn.addEventListener("click", () => {
        menuContainer.style.left = "-50%";
        animateMenuItems(menuItems, "out");
    });

    function animateMenuItems(items, direction) {
        items.forEach((item, index) => {
            setTimeout(() => {
                item.style.left = direction === "in" ? "0px" : "-100px";
            }, index * 50);
        });
    }

    /* ---------------- SPLIT TYPE ---------------- */

    new SplitType(".menu-item a", { types: "words, chars" });
    new SplitType(".menu-item span", { types: "words, chars" });
    new SplitType(".menu-title p", { types: "words, chars" });
    new SplitType(".menu-content p", { types: "words, chars" });

    const links = document.querySelectorAll(
        ".menu-item, .menu-sub-item .menu-title, .menu-sub-item .menu-content"
    );

    /* ---------------- MENU ITEM HOVER ---------------- */

    document.querySelectorAll(".menu-item").forEach((item) => {
        const linkElement = item.querySelector(".menu-item-link a");
        const bgHover = item.querySelector(".bg-hover");
        const spanElement = item.querySelector("span");

        if (linkElement && bgHover) {
            const width = linkElement.offsetWidth;
            bgHover.style.width = width + 30 + "px";

            if (spanElement) {
                spanElement.style.left = width + 40 + "px";
            }
        }

        const chars = item.querySelectorAll("span .char");

        function colorChars() {
            chars.forEach((char, index) => {
                setTimeout(() => {
                    char.classList.add("char-active");
                }, index * 50);
            });
        }

        function clearColorChars() {
            chars.forEach((char) => {
                char.classList.remove("char-active");
            });
        }

        if (linkElement && chars.length) {
            linkElement.addEventListener("mouseenter", colorChars);
            linkElement.addEventListener("mouseleave", clearColorChars);
        }
    });

    /* ---------------- SHUFFLE ON HOVER ---------------- */

    links.forEach((link) => {
        link.addEventListener("mouseenter", () => {
            const targetElement = link.querySelector(
                ".menu-item-link a, .menu-title p, .menu-content p"
            );

            if (targetElement) {
                addShuffleEffect(targetElement);
            }

            const spanElement = link.querySelector("span");
            if (spanElement) {
                addShuffleEffect(spanElement);
            }
        });
    });

    function shuffleAll() {
        links.forEach((link) => {
            const targetElement = link.querySelector(
                ".menu-item-link a, .menu-title p, .menu-content p"
            );

            if (targetElement) {
                addShuffleEffect(targetElement);
            }
        });
    }

    /* ---------------- SHUFFLE EFFECT (FIXED) ---------------- */

    function addShuffleEffect(element) {
    // prevent re-trigger spam
    if (element.dataset.animating === "true") return;
    element.dataset.animating = "true";

    const chars = element.querySelectorAll(".char");
    if (!chars.length) {
        element.dataset.animating = "false";
        return;
    }

    const originalText = Array.from(chars).map(c => c.textContent);
    const shuffleInterval = 10;
    const resetDelay = 75;
    const additionalDelay = 150;

    const intervals = [];

    chars.forEach((char, index) => {
        setTimeout(() => {
            const interval = setInterval(() => {
                char.textContent = String.fromCharCode(
                    97 + Math.floor(Math.random() * 26)
                );
            }, shuffleInterval);

            intervals.push(interval);

            setTimeout(() => {
                clearInterval(interval);
                char.textContent = originalText[index];

                // last char finished → unlock
                if (index === chars.length - 1) {
                    element.dataset.animating = "false";
                }
            }, resetDelay + index * additionalDelay);
        }, index * shuffleInterval);
    });
}

});
