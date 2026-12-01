/* =====================================================================
   MODELO · Temas, evaluaciones y especialidades
   ---------------------------------------------------------------------
   - Pruebas 1 y 2: temas 1–37 (sin ayudantías).
   - Examen: clases extra exclusivas, ids 101–113, se escriben E1–E13.
   - Temas creados por el usuario: ids desde 201, se escriben N1, N2…
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const EVALUACIONES = {
    prueba1: { id: "prueba1", nombre: "Prueba 1", detalle: "Temas 1–17" },
    prueba2: { id: "prueba2", nombre: "Prueba 2", detalle: "Temas 18–37" },
    examen:  { id: "examen",  nombre: "Examen",   detalle: "Clases extra E1–E13" }
  };

  const RAW_ESP = [
    "Infectología", "Hematología", "Gastroenterología", "Cardiología y Vascular",
    "Nefrología", "Reumatología", "Endocrinología", "Broncopulmonar", "Medicina Crítica"
  ];
  const ESPECIALIDADES = [...RAW_ESP];

  // [id, nombre, evaluación, especialidad]
  const RAW = [
    [1, "Resistencia Antimicrobiana", "prueba1", "Infectología"],
    [2, "Diagnóstico Microbiológico", "prueba1", "Infectología"],
    [3, "Laboratorio en Hematología", "prueba1", "Hematología"],
    [4, "Medicina Transfusional", "prueba1", "Hematología"],
    [5, "Perfil Hepático Alterado", "prueba1", "Gastroenterología"],
    [6, "Hepatitis", "prueba1", "Gastroenterología"],
    [7, "Hemorragia Digestiva Alta y Baja", "prueba1", "Gastroenterología"],
    [8, "Laboratorio en Reumatología", "prueba1", "Reumatología"],
    [10, "EII", "prueba1", "Gastroenterología"],
    [11, "Síndrome Aórtico Agudo", "prueba1", "Cardiología y Vascular"],
    [12, "Tromboembolismo Pulmonar", "prueba1", "Cardiología y Vascular"],
    [13, "Anticoagulantes", "prueba1", "Cardiología y Vascular"],
    [15, "DM2: Diagnóstico y Clasificación", "prueba1", "Endocrinología"],
    [16, "DM2: Complicaciones Agudas", "prueba1", "Endocrinología"],
    [17, "Trombocitopenia Inmune", "prueba1", "Hematología"],
    [18, "Leucemias", "prueba2", "Hematología"],
    [19, "Linfomas", "prueba2", "Hematología"],
    [20, "Mieloma Múltiple y Gammapatías", "prueba2", "Hematología"],
    [21, "Mecanismos de Resistencia", "prueba2", "Infectología"],
    [22, "Insuficiencia Cardíaca", "prueba2", "Cardiología y Vascular"],
    [23, "Síndrome Coronario Agudo", "prueba2", "Cardiología y Vascular"],
    [24, "Taquiarritmias y Bradiarritmias", "prueba2", "Cardiología y Vascular"],
    [25, "Neutropenia Febril", "prueba2", "Infectología"],
    [26, "Enfermedad Renal Crónica", "prueba2", "Nefrología"],
    [28, "Síndrome Nefrótico y Nefrítico", "prueba2", "Nefrología"],
    [29, "AKI", "prueba2", "Nefrología"],
    [30, "Meningitis y Encefalitis", "prueba2", "Infectología"],
    [31, "Enfermedad del Reflujo Gastroesofágico", "prueba2", "Gastroenterología"],
    [32, "Síndrome Mononucleósico", "prueba2", "Infectología"],
    [33, "Absceso Renal y Perirrenal", "prueba2", "Infectología"],
    [34, "Hemorragia Alveolar Difusa", "prueba2", "Broncopulmonar"],
    [35, "Generalidades de la Artritis", "prueba2", "Reumatología"],
    [36, "Urgencias en Reumatología", "prueba2", "Reumatología"],
    [37, "TBC: Patogenia y Tratamiento", "prueba2", "Broncopulmonar"],
    [101, "Criterios de Ingreso a UPC", "examen", "Medicina Crítica"],
    [102, "Helicobacter pylori", "examen", "Gastroenterología"],
    [103, "Derrame Pleural", "examen", "Broncopulmonar"],
    [104, "NAC: Neumonía Adquirida en la Comunidad", "examen", "Infectología"],
    [105, "Bacteriemias", "examen", "Infectología"],
    [106, "VIH", "examen", "Infectología"],
    [107, "Diabetes, Insulinoterapia y Obesidad", "examen", "Endocrinología"],
    [108, "Asma", "examen", "Broncopulmonar"],
    [109, "Cáncer Pulmonar y Oxigenoterapia", "examen", "Broncopulmonar"],
    [110, "Hipo e Hipertiroidismo + Urgencias Endocrinas", "examen", "Endocrinología"],
    [111, "Vasculitis", "examen", "Reumatología"],
    [112, "HTA Secundaria", "examen", "Cardiología y Vascular"],
    [113, "EPID: Enfermedad Pulmonar Intersticial Difusa", "examen", "Broncopulmonar"]
  ];

  function makeTema(id, nombre, evaluacion, especialidad, codigo, custom) {
    codigo = codigo || (id > 100 ? `E${id - 100}` : String(id));
    return { id, codigo, nombre, evaluacion, especialidad, etiqueta: `${codigo} · ${nombre}`, custom: !!custom };
  }

  const TEMAS = RAW.map(([id, nombre, evaluacion, especialidad]) => makeTema(id, nombre, evaluacion, especialidad));
  const TEMA_MAP = new Map(TEMAS.map(t => [t.id, t]));

  function getTema(temaId) {
    const id = Number(temaId);
    return TEMA_MAP.get(id) || {
      id, codigo: String(temaId), nombre: `Tema ${temaId}`, etiqueta: `Tema ${temaId}`,
      evaluacion: id > 100 ? "examen" : id <= 17 ? "prueba1" : "prueba2",
      especialidad: "Medicina Interna"
    };
  }

  /* ---------------- Especialidades y temas creados por el usuario ----------------
     Se guardan en localStorage. Los temas nuevos usan ids desde 201 y códigos N1, N2…
     (así no chocan con los temas 1–37 ni con E1–E13). */
  const CUSTOM_KEY = "banco.temas_custom_v1";
  const CUSTOM_ID_BASE = 200;
  const listeners = [];
  let custom = { especialidades: [], temas: [] };

  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

  function persistCustom() {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(custom)); } catch (e) { /* sin espacio */ }
  }
  function emit() { listeners.forEach(fn => fn()); }

  function pushEspecialidad(nombre) {
    if (!ESPECIALIDADES.some(e => norm(e) === norm(nombre))) ESPECIALIDADES.push(nombre);
  }
  function pushTema(t) {
    if (TEMA_MAP.has(t.id)) return TEMA_MAP.get(t.id);
    const tema = makeTema(t.id, t.nombre, t.evaluacion, t.especialidad, t.codigo || `N${t.id - CUSTOM_ID_BASE}`, true);
    TEMAS.push(tema);
    TEMA_MAP.set(tema.id, tema);
    pushEspecialidad(tema.especialidad);
    return tema;
  }

  function loadCustom() {
    try {
      const raw = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "null");
      if (raw && typeof raw === "object") {
        custom = { especialidades: raw.especialidades || [], temas: raw.temas || [] };
      }
    } catch (e) { /* se ignora */ }
    custom.especialidades.forEach(pushEspecialidad);
    custom.temas.forEach(pushTema);
  }

  /** Crea una especialidad. Devuelve su nombre (o el existente si ya estaba). */
  function addEspecialidad(nombre) {
    nombre = String(nombre || "").trim().replace(/\s+/g, " ");
    if (!nombre) throw new Error("Escribe el nombre de la especialidad.");
    const existing = ESPECIALIDADES.find(e => norm(e) === norm(nombre));
    if (existing) return existing;
    custom.especialidades.push(nombre);
    pushEspecialidad(nombre);
    persistCustom();
    emit();
    return nombre;
  }

  /** Crea un tema { nombre, especialidad, evaluacion }. Devuelve el tema. */
  function addTema({ nombre, especialidad, evaluacion }) {
    nombre = String(nombre || "").trim().replace(/\s+/g, " ");
    if (!nombre) throw new Error("Escribe el nombre del tema.");
    if (!especialidad) throw new Error("Elige primero la especialidad del tema.");
    if (!EVALUACIONES[evaluacion]) throw new Error("Elige a qué evaluación pertenece el tema.");
    const dup = TEMAS.find(t => norm(t.nombre) === norm(nombre) && t.especialidad === especialidad);
    if (dup) return dup;
    const id = Math.max(CUSTOM_ID_BASE, ...TEMAS.map(t => t.id)) + 1;
    const data = { id, nombre, especialidad, evaluacion, codigo: `N${id - CUSTOM_ID_BASE}` };
    custom.temas.push(data);
    if (!custom.especialidades.includes(especialidad) && !RAW_ESP.includes(especialidad)) custom.especialidades.push(especialidad);
    const tema = pushTema(data);
    persistCustom();
    emit();
    return tema;
  }

  /** Borra un tema creado por el usuario (los temas originales no se pueden borrar). */
  function removeTema(temaId) {
    const id = Number(temaId);
    const t = TEMA_MAP.get(id);
    if (!t || !t.custom) return false;
    TEMAS.splice(TEMAS.indexOf(t), 1);
    TEMA_MAP.delete(id);
    custom.temas = custom.temas.filter(x => Number(x.id) !== id);
    persistCustom();
    emit();
    return true;
  }

  /** Borra una especialidad creada por el usuario junto con sus temas. Devuelve los ids de temas borrados. */
  function removeEspecialidad(nombre) {
    if (RAW_ESP.includes(nombre)) return [];
    const temaIds = TEMAS.filter(t => t.especialidad === nombre && t.custom).map(t => t.id);
    temaIds.forEach(id => {
      const t = TEMA_MAP.get(id);
      TEMAS.splice(TEMAS.indexOf(t), 1);
      TEMA_MAP.delete(id);
    });
    custom.temas = custom.temas.filter(x => x.especialidad !== nombre);
    custom.especialidades = custom.especialidades.filter(e => e !== nombre);
    const i = ESPECIALIDADES.indexOf(nombre);
    if (i >= 0) ESPECIALIDADES.splice(i, 1);
    persistCustom();
    emit();
    return temaIds;
  }

  /** Datos de un tema nuevo para guardarlos junto a la pregunta (respaldo JSON). */
  function temaInfo(temaId) {
    const t = TEMA_MAP.get(Number(temaId));
    return t && t.custom ? { id: t.id, codigo: t.codigo, nombre: t.nombre, especialidad: t.especialidad, evaluacion: t.evaluacion } : null;
  }

  /** Recrea temas nuevos que vengan dentro de preguntas (al cargar un respaldo en otro equipo). */
  function registerFromQuestions(questions) {
    let changed = false;
    (questions || []).forEach(q => {
      const info = q && q.temaInfo;
      if (!info || !info.id || TEMA_MAP.has(Number(info.id)) || !EVALUACIONES[info.evaluacion]) return;
      const data = { id: Number(info.id), nombre: info.nombre, especialidad: info.especialidad || "Medicina Interna", evaluacion: info.evaluacion, codigo: info.codigo };
      custom.temas.push(data);
      if (!ESPECIALIDADES.includes(data.especialidad)) custom.especialidades.push(data.especialidad);
      pushTema(data);
      changed = true;
    });
    if (changed) { persistCustom(); emit(); }
  }

  /** filtro: "ALL" | "PRUEBAS" | "prueba1" | "prueba2" | "examen" */
  function matchEvaluacion(evaluacion, filtro) {
    if (!filtro || filtro === "ALL") return true;
    if (filtro === "PRUEBAS") return evaluacion !== "examen";
    return evaluacion === filtro;
  }

  loadCustom();

  App.Temas = {
    EVALUACIONES, ESPECIALIDADES, TEMAS, getTema, matchEvaluacion,
    addEspecialidad, addTema, removeTema, removeEspecialidad, temaInfo, registerFromQuestions,
    isCustomEspecialidad: e => !RAW_ESP.includes(e),
    onChange(fn) { listeners.push(fn); }
  };
})(window.App);
