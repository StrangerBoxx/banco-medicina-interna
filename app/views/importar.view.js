/* =====================================================================
   VISTA · Modal "Subir mis preguntas": lista de temas y revisión previa
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const { escapeHtml } = App.UI;
  const $ = id => document.getElementById(id);

  const ImportarView = {
    renderTemasList() {
      const { TEMAS } = App.Temas;
      const grupos = [
        { titulo: "Examen · Clases extra", cls: "ex", ev: "examen" },
        { titulo: "Prueba 1", cls: "", ev: "prueba1" },
        { titulo: "Prueba 2", cls: "", ev: "prueba2" }
      ];
      $("temas-cols").innerHTML = grupos.map(g =>
        `<h5 class="${g.cls}">${g.titulo}</h5>` +
        TEMAS.filter(t => t.evaluacion === g.ev)
          .map(t => `<div><code>TEMA: ${t.codigo}</code> ${escapeHtml(t.nombre)}</div>`).join("")
      ).join("");
    },

    /**
     * Paso 1 del modal: selects de especialidad / tema / origen.
     * sel: { especialidad: "" | nombre, temaId: "" | id, origen }
     */
    renderTarget(sel) {
      const { TEMAS, ESPECIALIDADES, EVALUACIONES, getTema, isCustomEspecialidad } = App.Temas;

      const esp = $("up-especialidad");
      esp.innerHTML = `<option value="">— Elige especialidad —</option>` +
        ESPECIALIDADES.map(e => `<option value="${escapeHtml(e)}">${escapeHtml(e)}${isCustomEspecialidad(e) ? " (nueva)" : ""}</option>`).join("");
      esp.value = sel.especialidad;
      esp.classList.toggle("has-value", !!sel.especialidad);

      // Temas: si hay especialidad, solo los suyos agrupados por evaluación; si no, todos agrupados por especialidad
      const pool = sel.especialidad ? TEMAS.filter(t => t.especialidad === sel.especialidad) : TEMAS;
      const groupOf = t => sel.especialidad ? EVALUACIONES[t.evaluacion].nombre : t.especialidad;
      const groups = {};
      pool.forEach(t => { (groups[groupOf(t)] = groups[groupOf(t)] || []).push(t); });
      const tema = $("up-tema");
      tema.innerHTML =
        `<option value="">${pool.length ? "— Elige tema —" : "Sin temas aún: crea uno con + Nuevo"}</option>` +
        Object.entries(groups).map(([g, items]) =>
          `<optgroup label="${escapeHtml(g)}">` +
          items.map(t => `<option value="${t.id}">${escapeHtml(t.etiqueta)}${t.custom ? " (nuevo)" : ""}</option>`).join("") +
          `</optgroup>`).join("");
      tema.value = sel.temaId ? String(sel.temaId) : "";
      tema.classList.toggle("has-value", !!sel.temaId);

      const origen = $("up-origen");
      origen.value = sel.origen;
      origen.classList.toggle("has-value", true);

      const summary = $("target-summary");
      const hasTema = !!sel.temaId;
      ["btn-template-tema", "btn-copy-ia"].forEach(id => { $(id).disabled = !hasTema; });
      $("ai-guide").classList.toggle("is-disabled", !hasTema);
      if (hasTema) {
        const t = getTema(sel.temaId);
        summary.innerHTML = `${App.icon("checkCircle")}<span>Se guardarán en <b>${escapeHtml(t.especialidad)} › ${escapeHtml(t.etiqueta)}</b> (${escapeHtml(EVALUACIONES[t.evaluacion].nombre)})</span>`;
        summary.classList.add("ok");
      } else {
        summary.innerHTML = `${App.icon("info")}<span>Elige un tema para generar sus instrucciones para IA. Sin tema, cada pregunta necesita su línea <code>TEMA:</code>.</span>`;
        summary.classList.remove("ok");
      }
    },

    /** Muestra/oculta un mini formulario de creación y enfoca su primer campo. */
    toggleCreateForm(id, open) {
      const form = $(id);
      form.hidden = !open;
      if (open) {
        form.reset();
        setTimeout(() => form.querySelector("input").focus(), 30);
      }
    },

    /** parsed: resultado de App.Importador.parseText; onSave(): guarda las válidas */
    renderPreview(parsed, onSave) {
      const box = $("upload-preview");
      if (!parsed.length) {
        box.innerHTML = `<div class="preview-summary"><span class="msg warn">${App.icon("alert")}No encontré preguntas. Revisa que cada una empiece con un número (1. 2. …) y tenga alternativas a) b) c).</span></div>`;
        return;
      }
      const ok = parsed.filter(p => !p.errors.length).length;
      const bad = parsed.length - ok;
      const pend = parsed.filter(p => !p.errors.length && p.pendiente).length;

      const items = parsed.map((p, i) => `
        <div class="preview-item ${p.errors.length ? "has-error" : ""}">
          <div class="preview-meta">Pregunta ${i + 1} · línea ${p.line} · ${escapeHtml(p.tema ? p.tema.etiqueta : "Sin tema")} · ${escapeHtml(p.q.origen)}${p.pendiente ? ` <span class="badge badge-pending">${App.icon("alert")}Pendiente</span>` : ""}</div>
          ${p.q.caso && (i === 0 || parsed[i - 1].q.casoId !== p.q.casoId)
            ? `<div class="preview-caso"><b>${escapeHtml(p.q.casoTitulo || "Caso clínico")} · ${parsed.filter(x => x.q.casoId === p.q.casoId).length} preguntas:</b> ${escapeHtml(p.q.caso.length > 260 ? p.q.caso.slice(0, 259) + "…" : p.q.caso)}</div>`
            : p.q.caso ? `<div class="preview-caso same">${App.icon("file")}Pregunta ${p.q.casoOrden} del ${escapeHtml(p.q.casoTitulo || "caso")}</div>` : ""}
          <div class="preview-stem">${escapeHtml(p.q.pregunta || "(sin enunciado)")}</div>
          <ol>${p.q.opciones.map((o, j) => `<li class="${j === p.q.correcta ? "is-correct" : ""}">${escapeHtml(o)}${j === p.q.correcta ? " " + App.icon("check") : ""}</li>`).join("")}</ol>
          ${p.q.explicacion ? `<div class="preview-exp"><b>Explicación:</b> ${escapeHtml(p.q.explicacion)}</div>` : ""}
          ${p.errors.map(e => `<div class="msg error">${App.icon("xCircle")}${escapeHtml(e)}</div>`).join("")}
          ${p.errors.length ? "" : p.warnings.map(w => `<div class="msg warn">${App.icon("alert")}${escapeHtml(w)}</div>`).join("")}
        </div>`).join("");

      box.innerHTML = `
        <div class="preview-summary">
          <div class="tally">
            <span class="ok">${App.icon("checkCircle")}<b>${ok}</b> lista${ok === 1 ? "" : "s"} para guardar</span>
            ${pend ? `<span class="pend">${App.icon("alert")}<b>${pend}</b> sin respuesta: quedarán pendientes</span>` : ""}
            ${bad ? `<span class="bad">${App.icon("xCircle")}<b>${bad}</b> con errores: corrígelas en el cuadro y vuelve a revisar</span>` : ""}
          </div>
          <button id="btn-save-upload" class="btn btn-primary" ${ok ? "" : "disabled"}>${App.icon("save")}Guardar ${ok} pregunta${ok === 1 ? "" : "s"}</button>
        </div>
        <div class="preview-list">${items}</div>`;
      $("btn-save-upload").addEventListener("click", onSave);
    },

    clearPreview() { $("upload-preview").innerHTML = ""; }
  };

  App.ImportarView = ImportarView;
})(window.App);
