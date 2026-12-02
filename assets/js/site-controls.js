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
        window.setTimeout(function () {
            if (window.jQuery) {
                var grid = window.jQuery(".grid");
                if (grid.data("masonry")) {
                    grid.masonry("layout");
                }
            }
        }, 50);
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
