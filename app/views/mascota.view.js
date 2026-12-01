/* =====================================================================
   MASCOTA · Selector de personaje (Kuromi / My Melody) del encabezado
   ===================================================================== */
(function (App) {
  "use strict";

  const KEY = "banco.mascota";
  const SRC = { kuromi: "assets/img/kuromi.png", melody: "assets/img/melody.png" };

  function apply(name) {
    if (!SRC[name]) name = "kuromi";
    document.documentElement.dataset.theme = name;   // Kuromi = oscuro, Melody = claro
    document.getElementById("mascot-img").src = SRC[name];
    document.getElementById("favicon").href = SRC[name];
    document.querySelectorAll(".mascot-option").forEach(b => {
      const on = b.dataset.mascot === name;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", on);
    });
    try { localStorage.setItem(KEY, name); } catch (e) { /* sin almacenamiento */ }
  }

  /* Cambia de tema de una sola vez: se apagan las transiciones de los
     componentes y, si el navegador lo permite, se hace un fundido único
     de toda la página (View Transitions). */
  function switchTo(name) {
    if (document.documentElement.dataset.theme === name) return;
    const root = document.documentElement;
    const run = () => {
      root.classList.add("theme-switching");
      apply(name);
      void root.offsetHeight;                     // fuerza el repintado sin transiciones
      requestAnimationFrame(() => root.classList.remove("theme-switching"));
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(run);
    else run();
  }

  App.Mascota = {
    init() {
      const btn = document.getElementById("btn-mascot");
      const menu = document.getElementById("mascot-menu");
      const setOpen = open => {
        menu.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open);
      };
      let saved = null;
      try { saved = localStorage.getItem(KEY); } catch (e) { /* nada */ }
      apply(saved || "kuromi");

      btn.addEventListener("click", e => { e.stopPropagation(); setOpen(!menu.classList.contains("open")); });
      document.addEventListener("click", e => { if (!menu.contains(e.target)) setOpen(false); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
      menu.addEventListener("click", e => {
        const opt = e.target.closest(".mascot-option");
        if (!opt) return;
        setOpen(false);
        switchTo(opt.dataset.mascot);
      });
    }
  };
})(window.App);
