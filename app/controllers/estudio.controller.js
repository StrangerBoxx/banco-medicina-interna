/* =====================================================================
   CONTROLADOR · Estudio: filtros, modo práctica/ensayo y respuestas
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const { Banco, Temas, FiltrosView, PreguntasView, UI } = App;
  const $ = id => document.getElementById(id);

  const DEFAULT_FILTERS = { evaluacion: "ALL", especialidad: "ALL", tema: "ALL", origen: "ALL", query: "" };

  const state = {
    filters: { ...DEFAULT_FILTERS },
    mode: "practice",     // "practice" | "exam"
    onlyWrong: false,
    onlyPending: false,   // solo preguntas sin respuesta confirmada
    examRevealed: false
  };

  const normalize = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* ---------------- Lógica de filtrado ---------------- */

  function matches(q, f, skip = {}) {
    const tema = Temas.getTema(q.temaId);
    if (!skip.evaluacion && !Temas.matchEvaluacion(tema.evaluacion, f.evaluacion)) return false;
    if (!skip.especialidad && f.especialidad !== "ALL" && tema.especialidad !== f.especialidad) return false;
    if (!skip.tema && f.tema !== "ALL" && String(q.temaId) !== String(f.tema)) return false;
    if (!skip.origen && f.origen !== "ALL" && q.origen !== f.origen) return false;
    return true;
  }

  function getFiltered() {
    const f = state.filters;
    const query = normalize(f.query.trim());
    return Banco.all().filter(q => {
      if (!matches(q, f)) return false;
      if (state.onlyPending && !Banco.isPending(q)) return false;
      if (state.onlyWrong) {
        const a = Banco.getAnswer(q.id);
        if (a === undefined || Banco.isPending(q) || a === q.correcta) return false;
      }
      if (query) {
        const tema = Temas.getTema(q.temaId);
        const text = normalize(`${q.pregunta} ${q.opciones.join(" ")} ${q.explicacion || ""} ${q.caso || ""} ${tema.nombre} ${tema.especialidad}`);
        if (!text.includes(query)) return false;
      }
      return true;
    });
  }

  /** Calcula opciones y conteos de cada filtro (en cascada) y corrige selecciones inválidas. */
  function buildFilterData() {
    const f = state.filters;
    const all = Banco.all();

    const evalCounts = {};
    FiltrosView.EVAL_OPTIONS.forEach(o => {
      evalCounts[o.value] = all.filter(q => matches(q, { ...f, evaluacion: o.value }, { especialidad: true, tema: true })).length;
    });

    const espPool = all.filter(q => matches(q, f, { especialidad: true, tema: true }));
    const especialidades = Temas.ESPECIALIDADES
      .map(e => ({ value: e, label: e, count: espPool.filter(q => Temas.getTema(q.temaId).especialidad === e).length }))
      .filter(e => e.count > 0 || e.value === f.especialidad);
    if (f.especialidad !== "ALL" && !especialidades.some(e => e.value === f.especialidad)) f.especialidad = "ALL";

    const temaPool = all.filter(q => matches(q, f, { tema: true }));
    const temas = Temas.TEMAS
      .filter(t => Temas.matchEvaluacion(t.evaluacion, f.evaluacion) && (f.especialidad === "ALL" || t.especialidad === f.especialidad))
      .map(t => {
        const ev = Temas.EVALUACIONES[t.evaluacion];
        return {
          value: String(t.id),
          label: t.etiqueta,
          count: temaPool.filter(q => Number(q.temaId) === t.id).length,
          group: `${ev.nombre} · ${ev.detalle}`
        };
      });
    if (f.tema !== "ALL" && !temas.some(t => t.value === String(f.tema))) f.tema = "ALL";

    const chips = [];
    if (f.evaluacion !== "ALL") chips.push({ key: "evaluacion", label: "Evaluación", value: FiltrosView.EVAL_OPTIONS.find(o => o.value === f.evaluacion).label });
    if (f.especialidad !== "ALL") chips.push({ key: "especialidad", label: "Especialidad", value: f.especialidad });
    if (f.tema !== "ALL") chips.push({ key: "tema", label: "Tema", value: Temas.getTema(f.tema).etiqueta });
    if (f.origen !== "ALL") chips.push({ key: "origen", label: "Origen", value: FiltrosView.ORIGEN_OPTIONS.find(o => o.value === f.origen).label });
    if (f.query.trim()) chips.push({ key: "query", label: "Búsqueda", value: `“${f.query.trim()}”` });
    if (state.onlyWrong) chips.push({ key: "onlyWrong", label: "Mostrando", value: "Solo incorrectas" });
    if (state.onlyPending) chips.push({ key: "onlyPending", label: "Mostrando", value: "Solo pendientes" });

    return {
      filters: f,
      evalCounts,
      especialidades,
      totalEsp: espPool.length,
      temas,
      totalTema: temaPool.length,
      chips
    };
  }

  /* ---------------- Render ---------------- */

  function cardContext() {
    return {
      mode: state.mode,
      examRevealed: state.examRevealed,
      getAnswer: id => Banco.getAnswer(id),
      isUserQuestion: q => Banco.isUserQuestion(q),
      isPending: q => Banco.isPending(q)
    };
  }

  let lastFiltered = [];

  function renderAll() {
    FiltrosView.render(buildFilterData());
    lastFiltered = getFiltered();
    PreguntasView.renderStudyBar(state, Banco.countPending());
    PreguntasView.renderStats(lastFiltered, id => Banco.getAnswer(id));
    PreguntasView.renderList(lastFiltered, cardContext(), {
      onAnswer: handleAnswer,
      onDelete: handleDelete,
      onConfirm: handleConfirm
    });
    PreguntasView.renderHeader(Banco.count(), Temas.TEMAS.length);
  }

  function handleAnswer(q, idx, card) {
    Banco.setAnswer(q.id, idx);
    if (state.onlyWrong) {
      renderAll();
    } else {
      PreguntasView.applyCardState(card, q, cardContext());
      PreguntasView.renderStats(lastFiltered, id => Banco.getAnswer(id));
    }
  }

  /** Confirma la correcta de una pregunta pendiente (o la elegida al responder). */
  function handleConfirm(q, idx) {
    const letra = "ABCDEF"[idx] || "?";
    if (!confirm(`¿Confirmar la ${letra} como respuesta correcta?

«${q.opciones[idx]}»

Desde ahora esta pregunta se corrige con esa respuesta (puedes cambiarla en Preguntas).`)) return;
    Banco.setCorrecta(q.id, idx);
    UI.toast(`Listo: ${letra} quedó como correcta.${state.onlyPending ? " La pregunta sale de «Pendientes»." : ""}`);
  }

  function handleDelete(q) {
    if (confirm("¿Eliminar esta pregunta de tu banco?")) {
      Banco.remove(q.id);
      UI.toast("Pregunta eliminada.");
    }
  }

  function setFilter(key, value) {
    state.filters[key] = value;
    state.examRevealed = false;
    renderAll();
  }

  let searchTimer = null;

  /* ---------------- API pública ---------------- */

  const EstudioController = {
    init() {
      FiltrosView.bind({
        onEvaluacion: v => setFilter("evaluacion", v),
        onEspecialidad: v => setFilter("especialidad", v),
        onTema: v => setFilter("tema", v),
        onOrigen: v => setFilter("origen", v),
        onSearch: v => {
          state.filters.query = v;
          clearTimeout(searchTimer);
          searchTimer = setTimeout(renderAll, 150);
        },
        onClear: () => this.clearFilters(),
        onRemoveChip: key => {
          if (key === "onlyWrong") state.onlyWrong = false;
          else if (key === "onlyPending") state.onlyPending = false;
          else state.filters[key] = DEFAULT_FILTERS[key];
          renderAll();
        }
      });

      $("seg-modo").addEventListener("click", e => {
        const btn = e.target.closest("button[data-value]");
        if (!btn || btn.dataset.value === state.mode) return;
        state.mode = btn.dataset.value;
        state.examRevealed = false;
        renderAll();
      });
      $("btn-shuffle").addEventListener("click", () => Banco.shuffle());
      $("btn-only-pending").addEventListener("click", () => {
        state.onlyPending = !state.onlyPending;
        renderAll();
      });
      $("btn-only-wrong").addEventListener("click", () => {
        state.onlyWrong = !state.onlyWrong;
        renderAll();
      });
      $("btn-reset-answers").addEventListener("click", () => {
        if (confirm("¿Borrar todas tus respuestas y empezar de nuevo?")) {
          state.examRevealed = false;
          state.onlyWrong = false;
          Banco.resetAnswers();
        }
      });
      $("btn-finish-exam").addEventListener("click", () => {
        state.examRevealed = true;
        renderAll();
      });

      Banco.onChange(renderAll);
      Temas.onChange(renderAll); // especialidades/temas nuevos aparecen en los filtros
      renderAll();
    },

    clearFilters() {
      state.filters = { ...DEFAULT_FILTERS };
      state.onlyWrong = false;
      state.onlyPending = false;
      state.examRevealed = false;
      renderAll();
    },

    /** Usado tras importar: muestra solo "Mis preguntas". */
    showOrigen(origen) {
      state.filters = { ...DEFAULT_FILTERS, origen };
      state.onlyWrong = false;
      state.onlyPending = false;
      renderAll();
    }
  };

  App.EstudioController = EstudioController;
})(window.App);
