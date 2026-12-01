/* =====================================================================
   MODELO · Banco de preguntas y respuestas del usuario
   ---------------------------------------------------------------------
   Guarda todo en localStorage (mismas claves que la versión anterior,
   así no se pierde lo que ya estaba guardado en el navegador).
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const STORAGE_KEY = "med_interna_questions_v3";
  const ANSWERS_KEY = "med_interna_answers_v3";

  const ORIGENES = {
    PAUTA: "Oficial / Pauta",
    CLASE: "Generada de Clase",
    MIAS: "Mis Preguntas"
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* sin espacio o modo privado: se ignora */
    }
  }

  /** Pregunta sin respuesta correcta confirmada todavía (correcta = null). */
  function isPending(q) {
    return !(Number.isInteger(q.correcta) && q.correcta >= 0 && q.correcta < (q.opciones || []).length);
  }

  /** Clave del caso clínico al que pertenece una pregunta (null si es suelta).
      Las preguntas de un mismo caso comparten casoId; si falta, se deriva del texto del caso. */
  function casoKey(q) {
    if (q.casoId) return q.casoId;
    if (!q.caso) return null;
    let h = 0x811c9dc5;
    const s = `${q.temaId}|${q.caso}`;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return "caso_" + (h >>> 0).toString(36);
  }

  /** Agrupa una lista en bloques: preguntas sueltas o casos con sus preguntas (en su orden 1, 2, 3…).
      Cada caso queda en la posición de su primera pregunta en la lista. */
  function groupByCaso(items) {
    const blocks = [];
    const byKey = new Map();
    items.forEach((q, i) => {
      const k = casoKey(q);
      if (!k) { blocks.push({ key: null, questions: [q] }); return; }
      if (!byKey.has(k)) {
        const b = { key: k, titulo: q.casoTitulo || "Caso clínico", texto: q.caso, questions: [] };
        byKey.set(k, b);
        blocks.push(b);
      }
      byKey.get(k).questions.push({ q, i });
    });
    blocks.forEach(b => {
      if (b.key) b.questions = b.questions
        .sort((x, y) => ((x.q.casoOrden ?? x.i) - (y.q.casoOrden ?? y.i)) || x.i - y.i)
        .map(x => x.q);
    });
    return blocks;
  }

  const listeners = [];
  let questions = [];
  let answers = {};

  function emit() { listeners.forEach(fn => fn()); }
  function persistQuestions() { save(STORAGE_KEY, questions); }
  function persistAnswers() { save(ANSWERS_KEY, answers); }

  /** Pregunta agregada por el usuario (subida o cargada por JSON): cualquiera que no venga del banco base. */
  let baseIds = null;
  function isUserQuestion(q) {
    if (String(q.id).startsWith("usr_")) return true;
    if (!baseIds) baseIds = new Set((App.BANCO_BASE || []).map(b => b.id));
    return !baseIds.has(q.id);
  }

  const Banco = {
    ORIGENES,

    init() {
      const stored = load(STORAGE_KEY, null);
      questions = Array.isArray(stored) && stored.length ? stored : [...App.BANCO_BASE];
      persistQuestions();
      const a = load(ANSWERS_KEY, {});
      answers = a && typeof a === "object" ? a : {};
    },

    onChange(fn) { listeners.push(fn); },

    all() { return questions; },
    count() { return questions.length; },
    isUserQuestion,
    isPending,
    casoKey,
    groupByCaso,
    countPending() { return questions.filter(isPending).length; },

    /** Agrega, cambia o quita (texto vacío) la explicación de una pregunta. */
    setExplicacion(id, texto) {
      const i = questions.findIndex(q => q.id === id);
      if (i < 0) return false;
      questions[i] = { ...questions[i], explicacion: String(texto || "").trim() };
      persistQuestions();
      emit();
      return true;
    },

    /** Confirma (o cambia) cuál alternativa es la correcta. */
    setCorrecta(id, idx) {
      const i = questions.findIndex(q => q.id === id);
      if (i < 0 || !Number.isInteger(idx) || idx < 0 || idx >= questions[i].opciones.length) return false;
      questions[i] = { ...questions[i], correcta: idx };
      persistQuestions();
      emit();
      return true;
    },

    getAnswer(id) { return answers[id]; },
    setAnswer(id, idx) {
      answers[id] = idx;
      persistAnswers();
    },
    resetAnswers() {
      answers = {};
      persistAnswers();
      emit();
    },

    /** Agrega o actualiza por id. Devuelve { added, updated }. */
    merge(items) {
      const map = new Map(questions.map(q => [q.id, q]));
      let added = 0, updated = 0;
      items.forEach((item, i) => {
        if (!item || !item.pregunta || !Array.isArray(item.opciones)) return;
        if (!item.id) item.id = "custom_" + Date.now() + "_" + i;
        if (map.has(item.id)) updated++; else added++;
        map.set(item.id, item);
      });
      questions = Array.from(map.values());
      persistQuestions();
      emit();
      return { added, updated };
    },

    remove(id) {
      questions = questions.filter(q => q.id !== id);
      delete answers[id];
      persistQuestions();
      persistAnswers();
      emit();
    },

    /** Elimina varias preguntas de una vez. Devuelve cuántas borró. */
    removeMany(ids) {
      const set = new Set(ids);
      const before = questions.length;
      questions = questions.filter(q => !set.has(q.id));
      set.forEach(id => { delete answers[id]; });
      persistQuestions();
      persistAnswers();
      emit();
      return before - questions.length;
    },

    /** Vuelve al banco base, conservando las preguntas subidas por el usuario. */
    restoreBase() {
      questions = [...App.BANCO_BASE, ...questions.filter(isUserQuestion)];
      answers = {};
      persistQuestions();
      persistAnswers();
      emit();
    },

    shuffle() {
      for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
      }
      emit();
    },

    exportJSON() { return JSON.stringify(questions, null, 2); }
  };

  App.Banco = Banco;
})(window.App);
