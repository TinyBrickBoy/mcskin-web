/* mcskin.me — site interactions (vanilla, no dependencies) */
(function () {
  "use strict";

  var API = "https://api.mcskin.me";

  /* --------------------------------------------------------------- helpers */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var toastEl = $("#toast");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1600);
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("Kopiert ✓"); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Kopiert ✓"); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function buildURL(variant, player, size) {
    var p = encodeURIComponent((player || "Notch").trim() || "Notch");
    return API + "/" + variant + "/" + p + "?size=" + size;
  }

  /* --------------------------------------------------------- footer year */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ----------------------------------------------------------- nav toggle */
  var navToggle = $("#navToggle");
  var navLinks = $("#navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $all("a", navLinks).forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------------------------------------------------- copy buttons */
  $all(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-copy");
      var pre = $("#code-" + key);
      if (pre) copy(pre.textContent.trim());
    });
  });

  /* ------------------------------------------------------------ hero tiles */
  var heroRenders = $("#heroRenders");
  if (heroRenders) {
    $all("img[data-variant]", heroRenders).forEach(function (img) {
      img.src = buildURL(img.getAttribute("data-variant"), "Notch", 128);
    });
  }

  /* ------------------------------------------------------------ playground */
  var pgGrid = $("#pgGrid");
  if (pgGrid) {
    var variants = [
      { v: "face", label: "Face" },
      { v: "head", label: "Head" },
      { v: "body", label: "Body" },
      { v: "pfp", label: "Avatar (pfp)" },
      { v: "skin", label: "Skin (raw)" }
    ];

    // Build cards once
    variants.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "pg-card";
      card.innerHTML =
        '<div class="canvas"><div class="skeleton"></div></div>' +
        '<h4>' + item.label + '</h4>' +
        '<code data-url></code><br>' +
        '<button class="copy" type="button">URL kopieren</button>';
      card.setAttribute("data-variant", item.v);
      pgGrid.appendChild(card);
    });

    var playerInput = $("#pgPlayer");
    var sizeInput = $("#pgSize");
    var sizeVal = $("#pgSizeVal");
    var runBtn = $("#pgRun");

    function render() {
      var player = playerInput.value.trim() || "Notch";
      var size = parseInt(sizeInput.value, 10) || 128;
      $all(".pg-card", pgGrid).forEach(function (card) {
        var variant = card.getAttribute("data-variant");
        var url = buildURL(variant, player, size);
        var canvas = $(".canvas", card);
        var codeEl = $("code[data-url]", card);
        var copyBtn = $(".copy", card);
        codeEl.textContent = "/" + variant + "/" + player;

        canvas.innerHTML = '<div class="skeleton"></div>';
        var img = new Image();
        img.className = "pixelated";
        img.alt = player + " " + variant;
        img.onload = function () { canvas.innerHTML = ""; canvas.appendChild(img); };
        img.onerror = function () {
          canvas.innerHTML = '<span style="color:var(--text-dim);font-size:.8rem">Nicht gefunden</span>';
        };
        img.src = url;

        copyBtn.onclick = function () { copy(url); };
      });
    }

    sizeInput.addEventListener("input", function () {
      sizeVal.textContent = sizeInput.value;
    });
    // Debounced live update on size release + name change
    sizeInput.addEventListener("change", render);
    runBtn.addEventListener("click", render);
    playerInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") render();
    });

    render(); // initial
  }

  /* ----------------------------------------------- docs: active TOC link */
  var docsNav = $(".docs-nav");
  if (docsNav) {
    var links = $all("a[href^='#']", docsNav);
    var sections = links
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          var active = byId[entry.target.id];
          if (active) active.classList.add("active");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px", threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });
  }
})();
