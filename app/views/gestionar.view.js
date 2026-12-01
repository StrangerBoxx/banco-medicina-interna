/* =====================================================================
   VISTA · Modal "Preguntas del banco": árbol especialidad › tema › pregunta
   Solo dibuja; el controlador decide qué mostrar y qué borrar.
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const { escapeHtml } = App.UI;
  const $ = id => document.getElementById(id);
  const LETRAS = "abcdef";

  const ORIGEN_CORTO = { "Oficial / Pauta": "Pauta", "Generada de Clase": "Clase", "Mis Preguntas": "Mías" };
  const ORIGEN_CLASE = { "Oficial / Pauta": "o-pauta", "Generada de Clase": "o-clase", "Mis Preguntas": "o-mias" };

  function shorten(text, max) {
    const t = String(text || "").replace(/\s+/g, " ").trim();
    return t.length > max ? t.slice(0, max - 1) + "…" : t;
  }

  function plural(n, uno, varios) { return `${n} ${n === 1 ? uno : varios}`; }

  const GestionarView = {
    /** origenes: [{ value, label, count }] */
    renderOrigen(origenes, current) {
      $("manage-origen").innerHTML = origenes.map(o => `
        <button type="button" role="radio" data-value="${escapeHtml(o.value)}" aria-checked="${o.value === current}"
          class="${o.value === current ? "active" : ""}">${escapeHtml(o.label)}<span class="count">${o.count}</span></button>`).join("");
    },

    /**
     * groups: [{ especialidad, custom, total, temas: [{ tema, questions: [q] }] }]
     * ui: { selected:Set, openTemas:Set, openQs:Set, query, forceOpen }
     */
    render(groups, ui) {
      const list = $("manage-list");
      if (!groups.length) {
        list.innerHTML = `
          <div class="manage-empty">
            ${App.icon(ui.query ? "search" : "folder")}
            <strong>${ui.query ? "Ninguna pregunta coincide con la búsqueda." : "No hay preguntas con este filtro."}</strong>
            <span>${ui.query ? "Prueba con otra palabra o cambia el origen." : "Cambia el origen o sube preguntas nuevas."}</span>
          </div>`;
      } else {
        list.innerHTML = groups.map(g => `
          <section class="mg-esp">
            <header class="mg-esp-head">
              <div class="mg-title">
                ${App.icon("stethoscope")}<b>${escapeHtml(g.especialidad)}</b>
                ${g.custom ? `<span class="badge badge-mias">nueva</span>` : ""}
                <span class="mg-count">${plural(g.total, "pregunta", "preguntas")}</span>
              </div>
              ${g.custom ? `<button type="button" class="btn btn-danger-ghost btn-sm" data-del-esp="${escapeHtml(g.especialidad)}">${App.icon("trash")}Eliminar especialidad</button>` : ""}
            </header>
            ${g.temas.length ? g.temas.map(t => this.renderTema(t, ui)).join("") :
              `<p class="mg-empty-line">Sin temas ni preguntas.</p>`}
          </section>`).join("");
      }
      this.syncChecks(ui.selected);
    },

    renderTema({ tema, questions }, ui) {
      const open = ui.forceOpen || ui.openTemas.has(tema.id);
      const ids = questions.map(q => q.id);
      let del = "";
      if (tema.custom) {
        del = `<button type="button" class="btn btn-danger-ghost btn-sm" data-del-tema="${tema.id}" title="Borra este tema y todas sus preguntas">${App.icon("trash")}Eliminar tema</button>`;
      } else if (questions.length) {
        del = `<button type="button" class="btn btn-danger-ghost btn-sm" data-del-tema="${tema.id}" title="Borra las preguntas que estás viendo de este tema">${App.icon("trash")}Eliminar ${questions.length === 1 ? "la pregunta" : `las ${questions.length}`}</button>`;
      }
      return `
        <div class="mg-tema ${open ? "is-open" : ""}">
          <div class="mg-tema-head">
            <input type="checkbox" data-check-tema="${tema.id}" data-ids="${escapeHtml(ids.join("|"))}" aria-label="Seleccionar las preguntas de ${escapeHtml(tema.etiqueta)}" />
            <button type="button" class="mg-toggle" data-toggle-tema="${tema.id}" aria-expanded="${open}">
              ${App.icon("chevronDown", "mg-chevron")}
              <span class="badge badge-tema">${escapeHtml(tema.etiqueta)}</span>
              ${tema.custom ? `<span class="badge badge-mias">nuevo</span>` : ""}
              <span class="mg-count">${plural(questions.length, "pregunta", "preguntas")}</span>
            </button>
            ${del}
          </div>
          ${open ? (questions.length ? `<ul class="mg-questions">${App.Banco.groupByCaso(questions).map(b => b.key ? this.renderCaso(b, ui) : this.renderQuestion(b.questions[0], ui)).join("")}</ul>`
                                     : `<p class="mg-empty-line">Tema sin preguntas todavía.</p>`) : ""}
        </div>`;
    },

    /** Caso clínico: el caso una vez, con sus preguntas adentro. */
    renderCaso(block, ui) {
      const ids = block.questions.map(q => q.id);
      const open = ui.openCasos.has(block.key);
      const n = ids.length;
      return `
        <li class="mg-caso-group">
          <div class="mg-q-row mg-caso-head">
            <input type="checkbox" data-check-group data-ids="${escapeHtml(ids.join("|"))}" aria-label="Seleccionar las preguntas del caso" />
            <button type="button" class="mg-stem" data-toggle-caso="${escapeHtml(block.key)}" aria-expanded="${open}" title="${open ? "Ocultar texto del caso" : "Ver texto del caso"}">
              <b>${App.icon("file")}${escapeHtml(block.titulo)}</b> · ${n} pregunta${n === 1 ? "" : "s"}${open ? "" : ` — <span class="mg-caso-snip">${escapeHtml(shorten(block.texto, 110))}</span>`}
            </button>
            <button type="button" class="btn btn-danger-ghost btn-sm" data-del-caso="${escapeHtml(block.key)}" title="Borra el caso y sus ${n} preguntas">${App.icon("trash")}Eliminar caso</button>
          </div>
          ${open ? `<p class="mg-caso">${escapeHtml(block.texto || "")}</p>` : ""}
          <ul class="mg-questions mg-caso-questions">${block.questions.map(q => this.renderQuestion(q, ui)).join("")}</ul>
        </li>`;
    },

    /** Explicación: se ve, se agrega o se edita ahí mismo. */
    renderExplicacion(q, ui) {
      const id = escapeHtml(q.id);
      if (ui.editingExp === q.id) {
        return `
          <div class="mg-exp-edit">
            <label class="field-label" for="mg-exp-input">Explicación</label>
            <textarea id="mg-exp-input" class="input mg-exp-input" rows="4" placeholder="Por qué la alternativa correcta es la correcta (y por qué las otras no)…">${escapeHtml(ui.expDraft ?? q.explicacion ?? "")}</textarea>
            <div class="mg-exp-actions">
              <span class="mg-exp-hint">Ctrl + Enter para guardar · Esc para cancelar${q.explicacion ? " · déjala vacía para quitarla" : ""}</span>
              <button type="button" class="btn btn-ghost btn-sm" data-cancel-exp>Cancelar</button>
              <button type="button" class="btn btn-primary btn-sm" data-save-exp="${id}">${App.icon("save")}Guardar</button>
            </div>
          </div>`;
      }
      if (q.explicacion) {
        return `
          <div class="mg-exp">
            <p><b>Explicación:</b> ${escapeHtml(q.explicacion)}</p>
            <button type="button" class="link-btn" data-edit-exp="${id}">${App.icon("file")}Editar explicación</button>
          </div>`;
      }
      return `<button type="button" class="link-btn mg-exp-add" data-edit-exp="${id}">${App.icon("plus")}Agregar explicación</button>`;
    },

    renderQuestion(q, ui) {
      const open = ui.openQs.has(q.id);
      return `
        <li class="${open ? "is-open" : ""}">
          <div class="mg-q-row">
            <input type="checkbox" data-qid="${escapeHtml(q.id)}" aria-label="Seleccionar pregunta" />
            <button type="button" class="mg-stem" data-toggle-q="${escapeHtml(q.id)}" aria-expanded="${open}" title="${open ? "Ocultar" : "Ver pregunta completa"}">${escapeHtml(open ? q.pregunta.trim() : shorten(q.pregunta, 150))}</button>
            ${App.Banco.isPending(q) ? `<span class="mg-origen o-pend">Pendiente</span>` : ""}
            <span class="mg-origen ${ORIGEN_CLASE[q.origen] || ""}">${escapeHtml(ORIGEN_CORTO[q.origen] || q.origen || "")}</span>
            <button type="button" class="btn btn-danger-ghost icon-btn mg-del-one" data-del-q="${escapeHtml(q.id)}" title="Eliminar esta pregunta">${App.icon("trash")}</button>
          </div>
          ${open ? `
            <div class="mg-detail">
              ${App.Banco.isPending(q) ? `<p class="mg-pend-note">${App.icon("alert")}Sin respuesta confirmada: elige la correcta con <b>Marcar correcta</b>.</p>` : ""}
              <ol>${q.opciones.map((o, i) => `
                <li class="${i === q.correcta ? "is-correct" : ""}">
                  <span><b>${LETRAS[i] || "•"})</b> ${escapeHtml(o)}${i === q.correcta ? " " + App.icon("check") : ""}</span>
                  ${i === q.correcta ? "" : `<button type="button" class="link-btn mg-set-correct" data-set-correct="${escapeHtml(q.id)}" data-idx="${i}">${App.icon("check")}Marcar correcta</button>`}
                </li>`).join("")}</ol>
              ${this.renderExplicacion(q, ui)}
            </div>` : ""}
        </li>`;
    },

    /** Actualiza casillas, "Seleccionar todo" y el botón sin redibujar la lista. */
    syncChecks(selected) {
      const list = $("manage-list");
      [...list.querySelectorAll("[data-qid]")].forEach(cb => { cb.checked = selected.has(cb.dataset.qid); });
      const allIds = [];
      list.querySelectorAll("[data-check-tema]").forEach(cb => {
        const ids = cb.dataset.ids ? cb.dataset.ids.split("|") : [];
        allIds.push(...ids);
        const n = ids.filter(id => selected.has(id)).length;
        cb.checked = ids.length > 0 && n === ids.length;
        cb.indeterminate = n > 0 && n < ids.length;
        cb.disabled = !ids.length;
      });
      // Casillas de caso clínico (no suman al total: sus preguntas ya están en el tema)
      list.querySelectorAll("[data-check-group]").forEach(cb => {
        const ids = cb.dataset.ids ? cb.dataset.ids.split("|") : [];
        const n = ids.filter(id => selected.has(id)).length;
        cb.checked = ids.length > 0 && n === ids.length;
        cb.indeterminate = n > 0 && n < ids.length;
      });

      const nSel = allIds.filter(id => selected.has(id)).length;
      const all = $("manage-check-all");
      all.checked = allIds.length > 0 && nSel === allIds.length;
      all.indeterminate = nSel > 0 && nSel < allIds.length;
      all.disabled = !allIds.length;

      $("manage-summary").textContent = `${plural(allIds.length, "pregunta", "preguntas")}${nSel ? ` · ${nSel} seleccionada${nSel === 1 ? "" : "s"}` : ""}`;

      const btn = $("btn-manage-delete");
      btn.disabled = !nSel;
      btn.innerHTML = `${App.icon("trash")}${nSel ? `Eliminar ${plural(nSel, "seleccionada", "seleccionadas")}` : "Eliminar seleccionadas"}`;
    },

    setExpandLabel(allOpen) {
      $("btn-manage-expand").innerHTML = `${App.icon("chevronDown", allOpen ? "flip" : "")}<span>${allOpen ? "Cerrar todos" : "Abrir todos"}</span>`;
    }
  };

  App.GestionarView = GestionarView;
})(window.App);
