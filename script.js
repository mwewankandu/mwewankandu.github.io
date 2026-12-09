(function () {
  var root = document.documentElement;
  var storageKey = "theme";
  var toggle = document.getElementById("theme-toggle");
  var menuButton = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");

  root.classList.add("js");

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function readStored() {
    try {
      return localStorage.getItem(storageKey);
    } catch (err) {
      return null;
    }
  }

  function activeTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return systemTheme();
  }

  function persist(theme) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (err) {}
  }

  function syncThemeColor(theme) {
    var color = theme === "dark" ? "#0D1117" : "#FAFAF8";
    var tags = document.querySelectorAll('meta[name="theme-color"]');
    tags.forEach(function (tag) {
      tag.setAttribute("content", color);
      tag.removeAttribute("media");
    });
  }

  function syncToggle(theme) {
    if (!toggle) return;
    var dark = theme === "dark";
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  var stored = readStored();
  if (stored === "light" || stored === "dark") {
    root.setAttribute("data-theme", stored);
    syncThemeColor(stored);
  }
  syncToggle(activeTheme());

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = activeTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      persist(next);
      syncToggle(next);
      syncThemeColor(next);
    });
  }

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  if (media.addEventListener) {
    media.addEventListener("change", function () {
      var saved = readStored();
      if (saved === "light" || saved === "dark") return;
      root.removeAttribute("data-theme");
      syncToggle(systemTheme());
    });
  }

  function setMenu(open) {
    if (!nav || !menuButton) return;
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.textContent = open ? "Close" : "Menu";
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  var cvLinks = document.querySelectorAll(".cv-link");
  if (cvLinks.length) {
    fetch("/cv.pdf", { method: "HEAD" }).then(function (res) {
      if (!res.ok) return;
      var type = (res.headers.get("content-type") || "").toLowerCase();
      if (type.indexOf("text/html") !== -1) return;
      cvLinks.forEach(function (el) {
        el.hidden = false;
      });
    }).catch(function () {});
  }
})();
