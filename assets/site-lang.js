(function () {
  var bios = {
    en: "Ruixi Zhong is a master's student in Computer Science and Technology at the arcSYSu lab, Sun Yat-sen University, supervised by Associate Professor Xianwei Zhang. Her research focuses on accelerating large-model inference, including inference-framework optimization and GPU performance.",
    zh: "钟睿熙，中山大学 arcSYSu 实验室计算机科学与技术专业硕士研究生，导师为张献伟副教授。研究方向为大模型推理加速，重点关注推理框架优化和 GPU 性能。"
  };

  function currentLang() {
    return document.documentElement.classList.contains("lang-active-zh") ? "zh" : "en";
  }

  function setLang(lang) {
    var root = document.documentElement;
    var zh = lang === "zh";
    root.classList.remove("lang-active-en", "lang-active-zh");
    root.classList.add(zh ? "lang-active-zh" : "lang-active-en");
    root.lang = zh ? "zh-CN" : "en";
    document.title = zh
      ? (root.dataset.titleZh || "钟睿熙 | Ruixi Zhong")
      : (root.dataset.titleEn || "Ruixi Zhong | 钟睿熙");
    try {
      localStorage.setItem("site-lang", zh ? "zh" : "en");
    } catch (err) {}
    document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === (zh ? "zh" : "en")));
    });
    placeLangIndicators();
    window.dispatchEvent(new Event("resize"));
  }

  function placeLangIndicators() {
    document.querySelectorAll(".lang-toggle").forEach(function (group) {
      var indicator = group.querySelector(".glass-nav-indicator");
      var active = group.querySelector('[aria-pressed="true"]');
      if (!indicator || !active) return;
      indicator.style.width = active.offsetWidth + "px";
      indicator.style.transform = "translateX(" + active.offsetLeft + "px)";
    });
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 1600);
  }

  function copyText(text) {
    var done = function () {
      showToast(currentLang() === "zh" ? "已复制" : "Copied");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      done();
    } catch (err) {}
    area.remove();
  }

  document.addEventListener("DOMContentLoaded", function () {
    setLang(currentLang());
    placeLangIndicators();
    window.addEventListener("resize", placeLangIndicators);
    document.querySelectorAll(".lang-toggle").forEach(function (surface) {
      surface.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") return;
        var rect = surface.getBoundingClientRect();
        surface.style.setProperty("--shine-x", (event.clientX - rect.left) + "px");
        surface.style.setProperty("--shine-y", (event.clientY - rect.top) + "px");
      });
    });
    document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        setLang(button.dataset.lang);
      });
    });

    var email = document.getElementById("email-copy");
    if (email) {
      email.addEventListener("click", function (event) {
        event.preventDefault();
        copyText("ruixizhong04@gmail.com");
      });
    }

    var bioButton = document.getElementById("astronaut-btn");
    if (bioButton) {
      bioButton.addEventListener("click", function () {
        copyText(bios[currentLang()]);
      });
    }
  });
})();
