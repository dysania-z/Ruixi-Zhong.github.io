(function () {
    function setLang(lang) {
        document.documentElement.lang = lang === "zh" ? "zh" : "en";
        try {
            localStorage.setItem("lang", document.documentElement.lang);
        } catch (err) {}
        window.setTimeout(function () {
            if (window.jQuery) {
                var grid = window.jQuery(".grid");
                if (grid.data("masonry")) {
                    grid.masonry("layout");
                }
            }
        }, 50);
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
        var langButton = document.getElementById("lang-toggle");
        var themeButton = document.getElementById("theme-toggle");
        if (langButton) {
            langButton.addEventListener("click", function () {
                setLang(document.documentElement.lang === "zh" ? "en" : "zh");
            });
        }
        if (themeButton) {
            themeButton.addEventListener("click", function () {
                var dark = document.documentElement.getAttribute("data-theme") === "dark";
                setTheme(dark ? "light" : "dark");
            });
        }
    });
})();
