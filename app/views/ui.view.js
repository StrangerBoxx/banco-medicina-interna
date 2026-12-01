/* =====================================================================
   VISTA · Utilidades de interfaz compartidas (modales, avisos, descargas)
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function toast(message) {
    const el = document.getElementById("toast");
    document.getElementById("toast-text").textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3800);
  }

  function openModal(id) {
    document.getElementById(id).classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove("active");
    if (!document.querySelector(".modal-backdrop.active")) document.body.style.overflow = "";
  }

  /** Cierra modales con [data-close], clic en el fondo y tecla Escape. */
  function wireModals() {
    document.querySelectorAll("[data-close]").forEach(btn =>
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close"))));
    document.querySelectorAll(".modal-backdrop").forEach(bd =>
      bd.addEventListener("click", e => { if (e.target === bd) closeModal(bd.id); }));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") document.querySelectorAll(".modal-backdrop.active").forEach(bd => closeModal(bd.id));
    });
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  App.UI = { escapeHtml, toast, openModal, closeModal, wireModals, downloadFile };
})(window.App);
