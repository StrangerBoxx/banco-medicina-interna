/* =====================================================================
   CONTROLADOR · Preguntas del banco: ver todas las preguntas y borrar
   preguntas, temas y especialidades creadas por el usuario.
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const { Banco, Temas, GestionarView, UI } = App;
  const $ = id => document.getElementById(id);

  const ui = {
    selected: new Set(),   // ids de preguntas marcadas
    openTemas: new Set(),  // temas desplegados
    openQs: new Set(),     // preguntas con detalle abierto
    openCasos: new Set(),  // casos clínicos con su texto visible
    editingExp: null,      // id de la pregunta cuya explicación se está editando
    query: "",
    origen: "ALL",
    forceOpen: false
  };

  const ORIGENES = [
    { value: "ALL", label: "Todas" },
    { value: Banco.ORIGENES.PAUTA, label: "Pauta" },
    { value: Banco.ORIGENES.CLASE, label: "Clase" },
    { value: Banco.ORIGENES.MIAS, label: "Mías" },
    { value: "PENDING", label: "Pendientes" },
    { value: "NOEXP", label: "Sin explicación" }
  ];
  const sinExplicacion = x => !String(x.explicacion || "").trim();
  const matchesOrigen = x => {
    if (ui.origen === "ALL") return true;
    if (ui.origen === "PENDING") return Banco.isPending(x);
    if (ui.origen === "NOEXP") return sinExplicacion(x);
    return x.origen === ui.origen;
  };

  const normalize = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const isOpen = () => $("modal-manage").classList.contains("active");
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

  function matchesQuery(x, q) {
    if (!q) return true;
    const tema = Temas.getTema(x.temaId);
    return normalize(`${x.pregunta} ${x.opciones.join(" ")} ${x.explicacion || ""} ${x.caso || ""} ${tema.etiqueta} ${tema.especialidad}`).includes(q);
  }

  function visibleQuestions() {
    const q = normalize(ui.query.trim());
    return Banco.all().filter(x => matchesOrigen(x) && matchesQuery(x, q));
  }

  /** Arma el árbol especialidad › tema › preguntas. */
  function buildGroups() {
    const filtering = !!ui.query.trim() || ui.origen !== "ALL";
    const byTema = new Map();
    visibleQuestions().forEach(x => {
      const key = Number(x.temaId);
      if (!byTema.has(key)) byTema.set(key, []);
      byTema.get(key).push(x);
    });
    // Temas nuevos sin preguntas también se muestran (para poder borrarlos), salvo al filtrar
    if (!filtering) Temas.TEMAS.filter(t => t.custom && !byTema.has(t.id)).forEach(t => byTema.set(t.id, []));

    const espOrder = name => { const i = Temas.ESPECIALIDADES.indexOf(name); return i < 0 ? 999 : i; };
    const temaOrder = id => { const i = Temas.TEMAS.findIndex(t => t.id === id); return i < 0 ? 9999 : i; };

    const groups = new Map();
    [...byTema.entries()].sort((a, b) => temaOrder(a[0]) - temaOrder(b[0])).forEach(([id, questions]) => {
      const tema = Temas.getTema(id);
      if (!groups.has(tema.especialidad)) {
        const custom = Temas.isCustomEspecialidad(tema.especialidad) && Temas.ESPECIALIDADES.includes(tema.especialidad);
        groups.set(tema.especialidad, { especialidad: tema.especialidad, custom, total: 0, temas: [] });
      }
      const g = groups.get(tema.especialidad);
      g.temas.push({ tema, questions });
      g.total += questions.length;
    });
    if (!filtering) Temas.ESPECIALIDADES.filter(e => Temas.isCustomEspecialidad(e) && !groups.has(e))
      .forEach(e => groups.set(e, { especialidad: e, custom: true, total: 0, temas: [] }));

    return [...groups.values()].sort((a, b) => espOrder(a.especialidad) - espOrder(b.especialidad));
  }

  function render() {
    const existing = new Set(Banco.all().map(x => x.id));
    [...ui.selected].forEach(id => { if (!existing.has(id)) ui.selected.delete(id); });

    const all = Banco.all();
    GestionarView.renderOrigen(ORIGENES.map(o => ({
      ...o,
      count: o.value === "ALL" ? all.length
        : o.value === "PENDING" ? Banco.countPending()
        : o.value === "NOEXP" ? all.filter(sinExplicacion).length
        : all.filter(x => x.origen === o.value).length
    })).filter(o => !["PENDING", "NOEXP"].includes(o.value) || o.count > 0 || ui.origen === o.value), ui.origen);

    const groups = buildGroups();
    ui.forceOpen = !!ui.query.trim(); // al buscar, se abren todos los temas con resultados
    GestionarView.render(groups, ui);
    const temaIds = groups.flatMap(g => g.temas.map(t => t.tema.id));
    GestionarView.setExpandLabel(ui.forceOpen || (temaIds.length > 0 && temaIds.every(id => ui.openTemas.has(id))));
  }

  const visibleIds = () => visibleQuestions().map(x => x.id);

  /* ---------------- Acciones de borrado ---------------- */

  function aviso(ids) {
    const base = ids.filter(id => !Banco.isUserQuestion({ id })).length;
    return base ? `\n\n${base === 1 ? "Una es del banco base: se puede recuperar" : `${base} son del banco base: se pueden recuperar`} con Banco → Restaurar banco base.` : "";
  }

  function deleteIds(ids, pregunta) {
    if (!ids.length) return false;
    if (!confirm(`${pregunta} Esto no se puede deshacer.${aviso(ids)}`)) return false;
    const n = Banco.removeMany(ids);
    ids.forEach(id => ui.selected.delete(id));
    UI.toast(`${plural(n, "pregunta eliminada", "preguntas eliminadas")}. Total: ${Banco.count()}.`);
    return true;
  }

  function deleteSelected() {
    const ids = visibleIds().filter(id => ui.selected.has(id));
    deleteIds(ids, `¿Eliminar ${plural(ids.length, "pregunta", "preguntas")}?`);
  }

  function deleteOne(id) {
    const q = Banco.all().find(x => x.id === id);
    if (!q) return;
    deleteIds([id], `¿Eliminar esta pregunta?\n\n«${q.pregunta.replace(/\s+/g, " ").slice(0, 120)}…»`);
  }

  /** Marca (o cambia) la alternativa correcta de una pregunta. */
  function setCorrect(id, idx) {
    const q = Banco.all().find(x => x.id === id);
    if (!q) return;
    const letra = "ABCDEF"[idx] || "?";
    const msg = Banco.isPending(q)
      ? `¿Confirmar la ${letra} como respuesta correcta?

«${q.opciones[idx]}»`
      : `Esta pregunta ya tiene como correcta la ${"ABCDEF"[q.correcta]}. ¿Cambiarla a la ${letra}?

«${q.opciones[idx]}»`;
    if (!confirm(msg)) return;
    Banco.setCorrecta(id, idx);
    UI.toast(`Listo: ${letra} quedó como correcta.`);
  }

  /* ---------------- Explicaciones ---------------- */

  function editExplicacion(id) {
    ui.editingExp = id;
    ui.expDraft = null;
    ui.openQs.add(id);
    render();
    const ta = $("mg-exp-input");
    if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  }

  function cancelExplicacion() {
    ui.editingExp = null;
    ui.expDraft = null;
    render();
  }

  function saveExplicacion(id) {
    const ta = $("mg-exp-input");
    if (!ta) return;
    const q = Banco.all().find(x => x.id === id);
    const texto = ta.value.trim();
    const antes = q ? String(q.explicacion || "").trim() : "";
    ui.editingExp = null;
    ui.expDraft = null;
    if (texto === antes) { render(); return; }
    Banco.setExplicacion(id, texto);  // redibuja por Banco.onChange
    UI.toast(texto ? (antes ? "Explicación actualizada." : "Explicación agregada.") : "Explicación eliminada.");
  }

  /** Borra un caso clínico completo (todas las preguntas enlazadas a él). */
  function deleteCaso(key) {
    const qs = Banco.all().filter(x => Banco.casoKey(x) === key);
    if (!qs.length) return;
    const titulo = qs[0].casoTitulo || "Caso clínico";
    deleteIds(qs.map(x => x.id), `¿Eliminar el «${titulo}» completo, con sus ${plural(qs.length, "pregunta", "preguntas")}?`);
  }

  function deleteTema(temaId) {
    const tema = Temas.getTema(temaId);
    if (tema.custom) {
      const ids = Banco.all().filter(x => Number(x.temaId) === tema.id).map(x => x.id);
      const extra = ids.length ? ` y ${ids.length === 1 ? "su pregunta" : `sus ${ids.length} preguntas`}` : "";
      if (!confirm(`¿Eliminar el tema «${tema.etiqueta}»${extra}? Esto no se puede deshacer.`)) return;
      if (ids.length) Banco.removeMany(ids);
      Temas.removeTema(tema.id);
      UI.toast(`Tema «${tema.nombre}» eliminado${extra}.`);
    } else {
      const ids = visibleQuestions().filter(x => Number(x.temaId) === tema.id).map(x => x.id);
      const cuales = ids.length === 1 ? "la pregunta" : `las ${ids.length} preguntas`;
      const filtro = ui.origen !== "ALL" || ui.query.trim() ? " que estás viendo" : "";
      deleteIds(ids, `¿Eliminar ${cuales}${filtro} de «${tema.etiqueta}»? El tema se mantiene.`);
    }
  }

  function deleteEspecialidad(nombre) {
    const temas = Temas.TEMAS.filter(t => t.especialidad === nombre && t.custom);
    const ids = Banco.all().filter(x => Temas.getTema(x.temaId).especialidad === nombre).map(x => x.id);
    const partes = [];
    if (temas.length) partes.push(plural(temas.length, "tema", "temas"));
    if (ids.length) partes.push(plural(ids.length, "pregunta", "preguntas"));
    const extra = partes.length ? ` (incluye ${partes.join(" y ")})` : "";
    if (!confirm(`¿Eliminar la especialidad «${nombre}»${extra}? Esto no se puede deshacer.`)) return;
    if (ids.length) Banco.removeMany(ids);
    Temas.removeEspecialidad(nombre);
    UI.toast(`Especialidad «${nombre}» eliminada${extra}.`);
  }

  /* ---------------- API pública ---------------- */

  let searchTimer = null;

  const GestionarController = {
    init() {
      $("btn-open-manage").addEventListener("click", () => this.open());

      $("manage-search").addEventListener("input", e => {
        ui.query = e.target.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(render, 150);
      });

      $("manage-origen").addEventListener("click", e => {
        const btn = e.target.closest("button[data-value]");
        if (!btn || btn.dataset.value === ui.origen) return;
        ui.origen = btn.dataset.value;
        render();
      });

      $("manage-check-all").addEventListener("change", e => {
        visibleIds().forEach(id => (e.target.checked ? ui.selected.add(id) : ui.selected.delete(id)));
        GestionarView.syncChecks(ui.selected);
      });

      $("btn-manage-expand").addEventListener("click", () => {
        const ids = buildGroups().flatMap(g => g.temas.map(t => t.tema.id));
        const allOpen = ids.length > 0 && ids.every(id => ui.openTemas.has(id));
        if (allOpen || ui.query.trim()) { ui.openTemas.clear(); ui.query = ""; $("manage-search").value = ""; }
        else ids.forEach(id => ui.openTemas.add(id));
        render();
      });

      $("btn-manage-delete").addEventListener("click", deleteSelected);

      const list = $("manage-list");
      list.addEventListener("change", e => {
        const cb = e.target;
        if (cb.dataset.qid) {
          cb.checked ? ui.selected.add(cb.dataset.qid) : ui.selected.delete(cb.dataset.qid);
        } else if (cb.dataset.checkTema !== undefined || cb.dataset.checkGroup !== undefined) {
          (cb.dataset.ids ? cb.dataset.ids.split("|") : []).forEach(id => (cb.checked ? ui.selected.add(id) : ui.selected.delete(id)));
        } else return;
        GestionarView.syncChecks(ui.selected);
      });
      // Editor de explicación: guarda el borrador, Ctrl+Enter guarda, Esc cancela (sin cerrar el panel)
      list.addEventListener("input", e => {
        if (e.target.id === "mg-exp-input") ui.expDraft = e.target.value;
      });
      list.addEventListener("keydown", e => {
        if (e.target.id !== "mg-exp-input") return;
        if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); cancelExplicacion(); }
        else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); saveExplicacion(ui.editingExp); }
      });

      list.addEventListener("click", e => {
        const t = e.target;
        let el;
        if ((el = t.closest("[data-toggle-tema]"))) {
          const id = Number(el.dataset.toggleTema);
          if (ui.forceOpen) return; // con búsqueda activa todos quedan abiertos
          ui.openTemas.has(id) ? ui.openTemas.delete(id) : ui.openTemas.add(id);
          render();
        } else if ((el = t.closest("[data-toggle-q]"))) {
          const id = el.dataset.toggleQ;
          ui.openQs.has(id) ? ui.openQs.delete(id) : ui.openQs.add(id);
          render();
        } else if ((el = t.closest("[data-set-correct]"))) setCorrect(el.dataset.setCorrect, Number(el.dataset.idx));
        else if ((el = t.closest("[data-edit-exp]"))) editExplicacion(el.dataset.editExp);
        else if ((el = t.closest("[data-save-exp]"))) saveExplicacion(el.dataset.saveExp);
        else if (t.closest("[data-cancel-exp]")) cancelExplicacion();
        else if ((el = t.closest("[data-del-q]"))) deleteOne(el.dataset.delQ);
        else if ((el = t.closest("[data-toggle-caso]"))) {
          const k = el.dataset.toggleCaso;
          ui.openCasos.has(k) ? ui.openCasos.delete(k) : ui.openCasos.add(k);
          render();
        }
        else if ((el = t.closest("[data-del-caso]"))) deleteCaso(el.dataset.delCaso);
        else if ((el = t.closest("[data-del-tema]"))) deleteTema(el.dataset.delTema);
        else if ((el = t.closest("[data-del-esp]"))) deleteEspecialidad(el.dataset.delEsp);
      });

      // Si algo cambia (borrado, subida, tema nuevo) con el modal abierto, se redibuja
      Banco.onChange(() => { if (isOpen()) render(); });
      Temas.onChange(() => { if (isOpen()) render(); });
    },

    open() {
      ui.selected.clear();
      ui.openQs.clear();
      ui.editingExp = null;
      ui.query = "";
      $("manage-search").value = "";
      render();
      UI.openModal("modal-manage");
    }
  };

  App.GestionarController = GestionarController;
})(window.App);
