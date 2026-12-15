/* MOVERSE documentation: theme, mobile nav, lightbox, copy buttons. */
(function () {
  "use strict";
  var root = document.documentElement;

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  var saved = read("moverse-docs-theme");
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store("moverse-docs-theme", next);
      toggle.innerHTML = next === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
    });

    var burger = document.querySelector("[data-docs-burger]");
    var nav = document.querySelector(".docs-nav");
    if (burger && nav) burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Copy buttons on code blocks.
    document.querySelectorAll(".code-block").forEach(function (block) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "copy";
      button.textContent = "Copy";
      button.addEventListener("click", function () {
        var text = block.querySelector("code") ? block.querySelector("code").innerText : block.innerText;
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () {
          button.textContent = "Copied";
          setTimeout(function () { button.textContent = "Copy"; }, 1400);
        });
      });
      block.appendChild(button);
    });

    // Lightbox for screenshots and gallery cards.
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox], .gallery-card"));
    if (!triggers.length) return;
    var overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button type="button" aria-label="Close">×</button><button type="button" class="prev" aria-label="Previous">‹</button><button type="button" class="next" aria-label="Next">›</button>';
    document.body.appendChild(overlay);
    var image = overlay.querySelector("img");
    var caption = overlay.querySelector("figcaption");
    var index = 0;

    function show(position) {
      index = (position + triggers.length) % triggers.length;
      var trigger = triggers[index];
      image.src = trigger.getAttribute("data-full") || trigger.getAttribute("href") || (trigger.querySelector("img") || {}).src;
      caption.textContent = trigger.getAttribute("data-caption") || (trigger.querySelector("span") || {}).textContent || "";
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function hide() { overlay.classList.remove("open"); document.body.style.overflow = ""; }
    triggers.forEach(function (trigger, position) {
      trigger.addEventListener("click", function (event) { event.preventDefault(); show(position); });
    });
    overlay.querySelector("button:not(.prev):not(.next)")?.addEventListener("click", hide);
    overlay.querySelector(".prev")?.addEventListener("click", function () { show(index - 1); });
    overlay.querySelector(".next")?.addEventListener("click", function () { show(index + 1); });
    overlay.addEventListener("click", function (event) { if (event.target === overlay) hide(); });
    document.addEventListener("keydown", function (event) {
      if (!overlay.classList.contains("open")) return;
      if (event.key === "Escape") hide();
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });
  });
})();
