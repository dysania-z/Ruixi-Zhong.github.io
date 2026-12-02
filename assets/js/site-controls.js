(function () {
    function currentLang() {
        return document.documentElement.classList.contains("lang-active-zh") ? "zh" : "en";
    }

    function setLang(lang) {
        var root = document.documentElement;
        root.classList.remove("lang-active-en", "lang-active-zh");
        if (lang === "zh") {
            root.classList.add("lang-active-zh");
            root.lang = "zh-CN";
        } else {
            root.classList.add("lang-active-en");
            root.lang = "en";
        }
        try {
            localStorage.setItem("site-lang", lang === "zh" ? "zh" : "en");
        } catch (err) {}
        updateLangToggle();
        relayoutMasonry();
    }

    function layoutAllMasonry() {
        if (!window.jQuery) {
            return;
        }
        var $ = window.jQuery;
        // The education card is its own Masonry (data-masonry) nested inside
        // the homepage grid. Layout the inner one first so its height is
        // current before the outer grid measures the card.
        var nodes = $("[data-masonry], .grid").toArray().filter(function (el) {
            return !!$(el).data("masonry");
        });
        nodes.sort(function (a, b) {
            if (a.contains(b)) {
                return 1;
            }
            if (b.contains(a)) {
                return -1;
            }
            return 0;
        });
        nodes.forEach(function (el) {
            $(el).masonry("layout");
        });
    }

    function relayoutMasonry() {
        if (!window.jQuery) {
            return;
        }
        var run = function () {
            layoutAllMasonry();
        };
        window.requestAnimationFrame(function () {
            run();
            window.setTimeout(run, 60);
            window.setTimeout(run, 280);
            // Masonry animates for 0.4s. Measure again after that animation,
            // and once more in case the CJK font finishes swapping late.
            window.setTimeout(run, 500);
            window.setTimeout(run, 1000);
        });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(run);
        }
        if (document.fonts && document.fonts.load) {
            var family = document.documentElement.classList.contains("lang-active-zh") ? "Noto Sans SC" : "Lato";
            document.fonts.load('16px "' + family + '"').then(run);
        }
    }

    function updateLangToggle() {
        var enLabel = document.getElementById("lang-toggle-en");
        var zhLabel = document.getElementById("lang-toggle-zh");
        if (!enLabel || !zhLabel) {
            return;
        }
        if (currentLang() === "zh") {
            zhLabel.classList.add("lang-toggle-active");
            enLabel.classList.remove("lang-toggle-active");
        } else {
            enLabel.classList.add("lang-toggle-active");
            zhLabel.classList.remove("lang-toggle-active");
        }
    }

    function setTheme(theme) {
        if (theme === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        try {
            localStorage.setItem("theme", theme === "dark" ? "dark" : "light");
        } catch (err) {}
    }

    document.addEventListener("DOMContentLoaded", function () {
        var enLabel = document.getElementById("lang-toggle-en");
        var zhLabel = document.getElementById("lang-toggle-zh");
        var themeButton = document.getElementById("theme-toggle");
        updateLangToggle();
        if (enLabel) {
            enLabel.addEventListener("click", function () { setLang("en"); });
        }
        if (zhLabel) {
            zhLabel.addEventListener("click", function () { setLang("zh"); });
        }
        if (themeButton) {
            themeButton.addEventListener("click", function () {
                var dark = document.documentElement.getAttribute("data-theme") === "dark";
                setTheme(dark ? "light" : "dark");
            });
        }
    });
})();
