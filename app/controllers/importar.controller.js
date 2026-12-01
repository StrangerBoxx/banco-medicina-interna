/* =====================================================================
   CONTROLADOR · Subir preguntas (Word/texto), respaldos JSON y menú Banco
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const { Banco, Importador, ImportarView, UI } = App;
  const $ = id => document.getElementById(id);

  const { Temas } = App;
  let parsed = [];

  /* ---------------- Paso 1: especialidad / tema / origen ---------------- */
  const sel = { especialidad: "", temaId: "", origen: Banco.ORIGENES.MIAS };

  function renderTarget() { ImportarView.renderTarget(sel); }

  function onEspecialidad(value) {
    sel.especialidad = value;
    if (sel.temaId && Temas.getTema(sel.temaId).especialidad !== value) sel.temaId = "";
    ImportarView.toggleCreateForm("form-new-tema", false);
    renderTarget();
  }

  function onTema(value) {
    sel.temaId = value;
    if (value) sel.especialidad = Temas.getTema(value).especialidad;
    renderTarget();
  }

  function openNewTema() {
    if (!sel.especialidad) {
      UI.toast("Primero elige (o crea) la especialidad del tema nuevo.");
      $("up-especialidad").focus();
      return;
    }
    ImportarView.toggleCreateForm("form-new-esp", false);
    ImportarView.toggleCreateForm("form-new-tema", true);
    $("new-tema-note").textContent = `Se creará dentro de ${sel.especialidad}. Elige en qué evaluación entra.`;
  }

  function createEspecialidad(e) {
    e.preventDefault();
    try {
      sel.especialidad = Temas.addEspecialidad($("new-esp-name").value);
      sel.temaId = "";
      ImportarView.toggleCreateForm("form-new-esp", false);
      renderTarget();
      UI.toast(`Especialidad «${sel.especialidad}» lista. Ahora crea o elige su tema.`);
    } catch (err) { alert(err.message); }
  }

  function createTema(e) {
    e.preventDefault();
    try {
      const tema = Temas.addTema({ nombre: $("new-tema-name").value, especialidad: sel.especialidad, evaluacion: $("new-tema-eval").value });
      sel.temaId = String(tema.id);
      ImportarView.toggleCreateForm("form-new-tema", false);
      ImportarView.renderTemasList();
      renderTarget();
      UI.toast(`Tema ${tema.codigo} · ${tema.nombre} creado. Ya puedes descargar su plantilla.`);
    } catch (err) { alert(err.message); }
  }

  function slug(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "").toLowerCase();
  }

  const asTxt = txt => "﻿" + txt.replace(/\n/g, "\r\n");

  /** Instrucciones para enviar a una IA junto con el PDF / Word / apuntes. */
  function downloadTemaTemplate() {
    if (!sel.temaId) return;
    const tema = Temas.getTema(sel.temaId);
    UI.downloadFile(`instrucciones_IA_${slug(tema.codigo + "_" + tema.nombre)}.txt`, asTxt(Importador.plantillaIA(tema, sel.origen)), "text/plain;charset=utf-8");
    UI.toast("Instrucciones descargadas: envíalas a la IA junto con tu PDF o Word.");
  }

  async function copyIaInstructions() {
    if (!sel.temaId) return;
    const txt = Importador.plantillaIA(Temas.getTema(sel.temaId), sel.origen);
    let ok = false;
    try {
      await navigator.clipboard.writeText(txt);
      ok = true;
    } catch (e) {
      // Respaldo para navegadores que no permiten el portapapeles al abrir el archivo local
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove();
    }
    UI.toast(ok ? "Instrucciones copiadas: pégalas en la IA y adjunta tu PDF o Word." : "No se pudo copiar: usa «Instrucciones para IA (.txt)».");
  }

  /** Plantilla para escribir a mano (del tema elegido, o la general si no hay tema). */
  function downloadManualTemplate() {
    if (!sel.temaId) return downloadTemplate();
    const tema = Temas.getTema(sel.temaId);
    UI.downloadFile(`plantilla_${slug(tema.codigo + "_" + tema.nombre)}.txt`, asTxt(Importador.plantillaPara(tema, sel.origen)), "text/plain;charset=utf-8");
  }

  function parseAndPreview() {
    if (/INSTRUCCIONES PARA LA IA/.test($("upload-textarea").value)) {
      alert("Eso que pegaste son las instrucciones para la IA, no las preguntas.\n\nEnvíalas a ChatGPT, Gemini o Claude junto con tu PDF o Word, y pega aquí lo que te responda la IA.");
      return;
    }
    parsed = Importador.parseText($("upload-textarea").value, { temaId: sel.temaId, origen: sel.origen });
    ImportarView.renderPreview(parsed, saveParsed);
    $("upload-preview").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function saveParsed() {
    const toSave = parsed.filter(p => !p.errors.length).map(p => p.q);
    if (!toSave.length) return;
    const { added, updated } = Banco.merge(toSave);
    parsed = [];
    $("upload-textarea").value = "";
    ImportarView.clearPreview();
    UI.closeModal("modal-upload");
    const soloMias = toSave.every(q => q.origen === Banco.ORIGENES.MIAS);
    App.EstudioController.showOrigen(soloMias ? Banco.ORIGENES.MIAS : "ALL");
    UI.toast(`Listo: ${added} pregunta${added === 1 ? "" : "s"} nueva${added === 1 ? "" : "s"}${updated ? ` y ${updated} actualizada${updated === 1 ? "" : "s"}` : ""}. Total: ${Banco.count()}.`);
  }

  async function handleDocFile(file) {
    if (!file) return;
    try {
      $("upload-textarea").value = await Importador.fileToText(file);
      parseAndPreview();
    } catch (err) {
      alert(err.message);
    }
  }

  function mergeJSON(raw) {
    const data = JSON.parse(raw);
    const items = Array.isArray(data) ? data : [data];
    Temas.registerFromQuestions(items); // recrea temas nuevos que vengan en el respaldo
    const { added, updated } = Banco.merge(items);
    UI.toast(`Banco actualizado: ${added} nuevas, ${updated} actualizadas. Total: ${Banco.count()}.`);
  }

  function downloadTemplate() {
    UI.downloadFile("plantilla_preguntas.txt", "﻿" + Importador.PLANTILLA_TXT.replace(/\n/g, "\r\n"), "text/plain;charset=utf-8");
  }

  /* ---------------- Menú "Banco" ---------------- */
  function wireMenu() {
    const btn = $("btn-menu");
    const menu = $("bank-menu");
    const setOpen = open => {
      menu.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", e => { e.stopPropagation(); setOpen(!menu.classList.contains("open")); });
    document.addEventListener("click", e => { if (!menu.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    menu.addEventListener("click", e => { if (e.target.closest(".menu-item")) setOpen(false); });
  }

  const ImportarController = {
    init() {
      ImportarView.renderTemasList();
      renderTarget();
      wireMenu();

      // Si se borra el tema o la especialidad elegidos (desde "Gestionar"), se limpia la selección
      Temas.onChange(() => {
        if (sel.temaId && !Temas.TEMAS.some(t => t.id === Number(sel.temaId))) sel.temaId = "";
        if (sel.especialidad && !Temas.ESPECIALIDADES.includes(sel.especialidad)) sel.especialidad = "";
        ImportarView.renderTemasList();
        renderTarget();
      });

      // Subir preguntas
      $("btn-open-upload").addEventListener("click", () => {
        renderTarget();
        UI.openModal("modal-upload");
        setTimeout(() => $(sel.temaId ? "upload-textarea" : "up-especialidad").focus(), 50);
      });

      // Paso 1: especialidad / tema / origen
      $("up-especialidad").addEventListener("change", e => onEspecialidad(e.target.value));
      $("up-tema").addEventListener("change", e => onTema(e.target.value));
      $("up-origen").addEventListener("change", e => { sel.origen = e.target.value; renderTarget(); });
      $("btn-new-esp").addEventListener("click", () => {
        ImportarView.toggleCreateForm("form-new-tema", false);
        ImportarView.toggleCreateForm("form-new-esp", true);
      });
      $("btn-new-tema").addEventListener("click", openNewTema);
      $("form-new-esp").addEventListener("submit", createEspecialidad);
      $("form-new-tema").addEventListener("submit", createTema);
      document.querySelectorAll("[data-cancel]").forEach(b =>
        b.addEventListener("click", () => ImportarView.toggleCreateForm(b.dataset.cancel, false)));
      $("btn-template-tema").addEventListener("click", downloadTemaTemplate);
      $("btn-copy-ia").addEventListener("click", copyIaInstructions);
      $("btn-template-manual").addEventListener("click", downloadManualTemplate);
      $("btn-parse").addEventListener("click", parseAndPreview);
      $("btn-template-txt").addEventListener("click", downloadTemplate);
      $("btn-template-txt-2").addEventListener("click", downloadTemplate);

      const drop = $("drop-zone");
      const input = $("file-input-doc");
      drop.addEventListener("click", () => input.click());
      drop.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
      input.addEventListener("change", e => { handleDocFile(e.target.files[0]); input.value = ""; });
      ["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("dragover"); }));
      ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("dragover"); }));
      drop.addEventListener("drop", e => handleDocFile(e.dataTransfer.files[0]));

      // Respaldo JSON
      $("btn-export-json").addEventListener("click", () => {
        const date = new Date().toISOString().slice(0, 10);
        UI.downloadFile(`banco_medicina_interna_${date}.json`, Banco.exportJSON(), "application/json");
      });
      const jsonInput = $("file-input-json");
      $("btn-import-json").addEventListener("click", () => jsonInput.click());
      jsonInput.addEventListener("change", e => {
        const file = e.target.files[0];
        if (!file) return;
        file.text().then(text => {
          try { mergeJSON(text); } catch (err) { alert("El archivo no tiene un formato JSON válido."); }
        });
        jsonInput.value = "";
      });
      $("btn-paste-json").addEventListener("click", () => UI.openModal("modal-json"));
      $("btn-save-json").addEventListener("click", () => {
        const raw = $("json-textarea").value.trim();
        if (!raw) return;
        try {
          mergeJSON(raw);
          $("json-textarea").value = "";
          UI.closeModal("modal-json");
        } catch (err) {
          alert("Error en el formato JSON. Verifica que esté bien copiado.");
        }
      });

      $("btn-restore").addEventListener("click", () => {
        if (confirm("¿Restaurar el banco base? Tus preguntas subidas se mantienen; se borran tus respuestas.")) {
          Banco.restoreBase();
          UI.toast("Banco base restaurado.");
        }
      });
    }
  };

  App.ImportarController = ImportarController;
})(window.App);
