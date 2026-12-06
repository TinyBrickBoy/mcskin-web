(function () {
  "use strict";

  var KEY = "mcskin-theme";
  function getTheme() {
    return localStorage.getItem(KEY) ||
      document.documentElement.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark");
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(KEY, t); } catch (_) {}
    updateToggleIcon(t);
  }
  function updateToggleIcon(t) {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.innerHTML = t === "dark"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-4"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  }

  // Theme toggle
  updateToggleIcon(getTheme());
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    setTheme(getTheme() === "dark" ? "light" : "dark");
  });

  // Mobile menu
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", !open);
    });
  }

  // Playground
  var form = document.getElementById("playground-form");
  if (form) {
    var input = form.querySelector("[name=player]");
    var slider = document.querySelector("[name=size][form=playground-form]");
    var sizeLabel = document.getElementById("size-label");
    var grid = document.getElementById("playground-grid");

    function render() {
      var player = (input.value.trim() || "Notch");
      var size = slider.value;
      if (sizeLabel) sizeLabel.textContent = size + "px";
      var variants = ["face", "head", "body", "pfp", "3dpfp", "skin"];
      var labels = ["Face", "Head", "Body", "Avatar", "3D Avatar", "Skin"];
      grid.innerHTML = "";
      for (var i = 0; i < variants.length; i++) {
        var v = variants[i];
        var url = window.API_BASE + "/" + v + "/" + encodeURIComponent(player) + "?size=" + size;
        var card = document.createElement("div");
        card.className = "card flex flex-col !p-3";
        card.innerHTML =
          '<div class="grid h-28 place-items-center rounded-lg bg-surface-2">' +
            '<div class="size-14 shimmer rounded-md" data-loader></div>' +
            '<img src="' + url + '" alt="' + player + " " + v + '" class="pixelated max-h-24 max-w-full hidden" data-img />' +
          '</div>' +
          '<div class="mt-3 flex items-center justify-between">' +
            '<span class="text-sm font-medium">' + labels[i] + '</span>' +
            '<button type="button" class="text-[11px] text-fg-subtle hover:text-accent" data-copy="' + url + '">Copy URL</button>' +
          '</div>' +
          '<code class="mt-1 truncate font-mono text-[11px] text-fg-subtle">/' + v + '/' + player + '</code>';
        grid.appendChild(card);

        (function (c) {
          var img = c.querySelector("[data-img]");
          var loader = c.querySelector("[data-loader]");
          img.onload = function () { img.classList.remove("hidden"); loader.classList.add("hidden"); };
          img.onerror = function () {
            loader.innerHTML = '<span class="text-xs text-fg-subtle">Not found</span>';
            loader.classList.remove("shimmer");
          };
          c.querySelector("[data-copy]").addEventListener("click", function () {
            var self = this;
            navigator.clipboard.writeText(this.dataset.copy).then(function () {
              self.textContent = "Copied!";
              setTimeout(function () { self.textContent = "Copy URL"; }, 1200);
            });
          });
        })(card);
      }
    }

    render();
    form.addEventListener("submit", function (e) { e.preventDefault(); render(); return false; });
    slider.addEventListener("input", function () { if (sizeLabel) sizeLabel.textContent = slider.value + "px"; });
    slider.addEventListener("change", render);
  }

  // Docs sidebar observer
  var docsNav = document.getElementById("docs-nav");
  if (docsNav) {
    var links = docsNav.querySelectorAll("a[href^='#']");
    var ids = [];
    links.forEach(function (a) { ids.push(a.getAttribute("href").slice(1)); });
    var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (sections.length) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) {
            var on = a.getAttribute("href") === "#" + e.target.id;
            a.className = "-ml-px block border-l py-1.5 pl-4 transition-colors " +
              (on ? "border-accent font-medium text-accent" : "border-transparent text-fg-muted hover:border-border-strong hover:text-fg");
          });
        });
      }, { rootMargin: "-20% 0px -70% 0px", threshold: 0 });
      sections.forEach(function (s) { observer.observe(s); });
    }
  }

  // Code block copy buttons
  document.querySelectorAll("[data-code-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.closest(".code-block").querySelector("pre").textContent;
      navigator.clipboard.writeText(code).then(function () {
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = "Copy"; }, 1500);
      });
    });
  });
})();
