(function () {
  var body = document.querySelector(".note-body");
  var list = document.querySelector(".note-toc-list");
  if (!body || !list) return;

  var headings = Array.prototype.slice.call(body.querySelectorAll("h2, h3, h4"));
  if (!headings.length) return;

  headings.forEach(function (heading, index) {
    if (!heading.id) heading.id = "note-h-" + (index + 1);
    var item = document.createElement("li");
    item.className = "toc-" + heading.tagName.toLowerCase();
    var link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent.trim();
    item.appendChild(link);
    list.appendChild(item);
  });

  var links = Array.prototype.slice.call(list.querySelectorAll("a"));

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function currentHeading() {
    var offset = 128;
    var current = headings[0];
    headings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top <= offset) current = heading;
    });
    return current;
  }

  function sync() {
    var heading = currentHeading();
    if (heading) setCurrent(heading.id);
  }

  list.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;
    var heading = document.getElementById(link.getAttribute("href").slice(1));
    if (!heading) return;
    event.preventDefault();
    heading.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", link.getAttribute("href"));
    setCurrent(heading.id);
  });

  window.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  sync();

  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ block: "start" });
  }
})();
