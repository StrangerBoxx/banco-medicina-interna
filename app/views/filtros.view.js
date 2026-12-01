/* =====================================================================
   VISTA · Panel de filtros
   Solo dibuja; el controlador decide qué datos mostrar.
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const { escapeHtml } = App.UI;
  const $ = id => document.getElementById(id);

  const EVAL_OPTIONS = [
    { value: "ALL", label: "Todo", icon: "layers" },
    { value: "PRUEBAS", label: "Pruebas 1 y 2", icon: "book" },
    { value: "prueba1", label: "Prueba 1", icon: null },
    { value: "prueba2", label: "Prueba 2", icon: null },
    { value: "examen", label: "Examen", icon: "target", exam: true }
  ];

  const ORIGEN_OPTIONS = [
    { value: "ALL", label: "Todos los orígenes" },
    { value: "Oficial / Pauta", label: "Oficial / Pauta" },
    { value: "Generada de Clase", label: "Generadas de clase" },
    { value: "Mis Preguntas", label: "Mis preguntas" }
  ];

  const FiltrosView = {
    EVAL_OPTIONS,
    ORIGEN_OPTIONS,

    /** handlers: { onEvaluacion, onEspecialidad, onTema, onOrigen, onSearch, onClear, onRemoveChip } */
    bind(handlers) {
      $("seg-evaluacion").addEventListener("click", e => {
        const btn = e.target.closest("button[data-value]");
        if (btn) handlers.onEvaluacion(btn.dataset.value);
      });
      $("filter-especialidad").addEventListener("change", e => handlers.onEspecialidad(e.target.value));
      $("filter-tema").addEventListener("change", e => handlers.onTema(e.target.value));
      $("filter-origen").addEventListener("change", e => handlers.onOrigen(e.target.value));
      $("search-input").addEventListener("input", e => handlers.onSearch(e.target.value));
      $("btn-clear-search").addEventListener("click", () => { $("search-input").value = ""; handlers.onSearch(""); });
      $("btn-clear-filters").addEventListener("click", handlers.onClear);
      $("active-filters").addEventListener("click", e => {
        const chip = e.target.closest("[data-chip]");
        if (chip) handlers.onRemoveChip(chip.dataset.chip);
      });
    },

    /**
     * data: {
     *   filters, evalCounts: {value: n},
     *   especialidades: [{value,label,count}], totalEsp,
     *   temas: [{value,label,count,group}], totalTema
     * }
     */
    render(data) {
      const f = data.filters;

      // Evaluación (control segmentado)
      $("seg-evaluacion").innerHTML = EVAL_OPTIONS.map(o => `
        <button type="button" role="radio" data-value="${o.value}"
          aria-checked="${f.evaluacion === o.value}"
          class="${f.evaluacion === o.value ? "active" : ""}${o.exam ? " is-exam" : ""}">
          ${o.icon ? App.icon(o.icon) : ""}${o.label}
          <span class="count">${data.evalCounts[o.value] ?? 0}</span>
        </button>`).join("");

      // Especialidad
      const esp = $("filter-especialidad");
      esp.innerHTML = `<option value="ALL">Todas las especialidades (${data.totalEsp})</option>` +
        data.especialidades.map(e => `<option value="${escapeHtml(e.value)}">${escapeHtml(e.label)} (${e.count})</option>`).join("");
      esp.value = f.especialidad;
      esp.classList.toggle("has-value", f.especialidad !== "ALL");

      // Tema (agrupado por evaluación)
      const tema = $("filter-tema");
      const groups = {};
      data.temas.forEach(t => { (groups[t.group] = groups[t.group] || []).push(t); });
      tema.innerHTML = `<option value="ALL">Todos los temas (${data.totalTema})</option>` +
        Object.entries(groups).map(([g, items]) =>
          `<optgroup label="${escapeHtml(g)}">` +
          items.map(t => `<option value="${t.value}">${escapeHtml(t.label)} (${t.count})</option>`).join("") +
          `</optgroup>`).join("");
      tema.value = f.tema;
      tema.classList.toggle("has-value", f.tema !== "ALL");

      // Origen
      const origen = $("filter-origen");
      origen.innerHTML = ORIGEN_OPTIONS.map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join("");
      origen.value = f.origen;
      origen.classList.toggle("has-value", f.origen !== "ALL");

      // Búsqueda
      if ($("search-input").value !== f.query) $("search-input").value = f.query;
      $("btn-clear-search").hidden = !f.query;

      this.renderChips(data.chips);
    },

    /** chips: [{key, label, value}] */
    renderChips(chips) {
      const el = $("active-filters");
      if (!chips.length) {
        el.innerHTML = `${App.icon("info")}<span>Sin filtros activos: estás viendo todo el banco.</span>`;
        $("btn-clear-filters").disabled = true;
        return;
      }
      $("btn-clear-filters").disabled = false;
      el.innerHTML = `<span>Filtros activos:</span>` + chips.map(c => `
        <button type="button" class="chip" data-chip="${c.key}" title="Quitar filtro">
          <span class="chip-label">${escapeHtml(c.label)}:</span>${escapeHtml(c.value)}${App.icon("x")}
        </button>`).join("");
    }
  };

  App.FiltrosView = FiltrosView;
})(window.App);
