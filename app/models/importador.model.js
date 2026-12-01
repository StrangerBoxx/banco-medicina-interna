/* =====================================================================
   MODELO · Importador de preguntas desde Word (.docx) o texto (.txt)
   ---------------------------------------------------------------------
   Formato:
     TEMA: 22            (o E4 para clases extra del examen)
     ORIGEN: Pauta       (opcional)
     1. Enunciado...
     a) alternativa
     *b) alternativa correcta   (o RESPUESTA: b, o negrita en Word)
     EXPLICACIÓN: ...    (opcional)
   Líneas que empiezan con # o // se ignoran.
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const LETRAS = "abcdef";

  function normalize(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  }

  function hash(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36);
  }

  /* ---------------- Lectura de .docx (zip + XML) ---------------- */

  async function inflateRaw(bytes) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("Tu navegador no puede abrir .docx. Actualízalo, o copia el texto de Word y pégalo en el cuadro.");
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function readZipEntries(buffer, wanted) {
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    let eocd = -1;
    for (let i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 66000); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("El archivo no parece un .docx válido.");
    const count = view.getUint16(eocd + 10, true);
    let ptr = view.getUint32(eocd + 16, true);
    const dec = new TextDecoder("utf-8");
    const out = {};
    for (let n = 0; n < count; n++) {
      if (view.getUint32(ptr, true) !== 0x02014b50) break;
      const method = view.getUint16(ptr + 10, true);
      const compSize = view.getUint32(ptr + 20, true);
      const nameLen = view.getUint16(ptr + 28, true);
      const extraLen = view.getUint16(ptr + 30, true);
      const commentLen = view.getUint16(ptr + 32, true);
      const localOff = view.getUint32(ptr + 42, true);
      const name = dec.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      ptr += 46 + nameLen + extraLen + commentLen;
      if (!wanted.includes(name)) continue;
      const start = localOff + 30 + view.getUint16(localOff + 26, true) + view.getUint16(localOff + 28, true);
      const data = bytes.subarray(start, start + compSize);
      out[name] = dec.decode(method === 0 ? data : await inflateRaw(data));
    }
    return out;
  }

  function wAttr(el, name) {
    return el ? (el.getAttributeNS(W_NS, name) ?? el.getAttribute("w:" + name)) : null;
  }

  function buildNumberingFormats(xml) {
    const map = {};
    if (!xml) return map;
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    const abstract = {};
    for (const an of doc.getElementsByTagNameNS(W_NS, "abstractNum")) {
      const lvls = {};
      for (const lvl of an.getElementsByTagNameNS(W_NS, "lvl")) {
        lvls[wAttr(lvl, "ilvl")] = wAttr(lvl.getElementsByTagNameNS(W_NS, "numFmt")[0], "val") || "";
      }
      abstract[wAttr(an, "abstractNumId")] = lvls;
    }
    for (const num of doc.getElementsByTagNameNS(W_NS, "num")) {
      map[wAttr(num, "numId")] = abstract[wAttr(num.getElementsByTagNameNS(W_NS, "abstractNumId")[0], "val")] || {};
    }
    return map;
  }

  function isBoldRun(r) {
    const rPr = r.getElementsByTagNameNS(W_NS, "rPr")[0];
    const b = rPr && rPr.getElementsByTagNameNS(W_NS, "b")[0];
    if (!b) return false;
    const v = wAttr(b, "val");
    return !(v === "0" || v === "false");
  }

  const RE_OPTION_START = /^\*?\s*\(?[a-fA-F]\s*[).:\-]\s*\S/;

  async function docxToText(buffer) {
    const files = await readZipEntries(buffer, ["word/document.xml", "word/numbering.xml"]);
    if (!files["word/document.xml"]) throw new Error("No encontré el texto dentro del .docx.");
    const numFormats = buildNumberingFormats(files["word/numbering.xml"]);
    const doc = new DOMParser().parseFromString(files["word/document.xml"], "application/xml");

    const paras = [];
    let qCount = 0;
    let letterCount = 0;

    for (const p of doc.getElementsByTagNameNS(W_NS, "p")) {
      let text = "";
      let hasText = false;
      let allBold = true;
      for (const r of p.getElementsByTagNameNS(W_NS, "r")) {
        let runText = "";
        for (const node of r.childNodes) {
          if (node.namespaceURI !== W_NS) continue;
          if (node.localName === "t") runText += node.textContent;
          else if (node.localName === "tab") runText += " ";
          else if (node.localName === "br" || node.localName === "cr") runText += "\n";
        }
        if (runText.trim()) {
          hasText = true;
          if (!isBoldRun(r)) allBold = false;
        }
        text += runText;
      }

      // Listas automáticas de Word: el número/letra no viene en el texto
      const numPr = p.getElementsByTagNameNS(W_NS, "numPr")[0];
      let fmt = "";
      if (numPr && hasText) {
        const numId = wAttr(numPr.getElementsByTagNameNS(W_NS, "numId")[0], "val");
        const ilvl = wAttr(numPr.getElementsByTagNameNS(W_NS, "ilvl")[0], "val") || "0";
        fmt = (numFormats[numId] || {})[ilvl] || "";
      }
      if (/letter/i.test(fmt)) {
        text = `${LETRAS[Math.min(letterCount, 5)]}) ${text.trim()}`;
        letterCount++;
      } else if (/^decimal/i.test(fmt)) {
        text = `${++qCount}. ${text.trim()}`;
        letterCount = 0;
      } else if (hasText) {
        letterCount = 0;
      }
      paras.push({ text, bold: hasText && allBold });
    }

    // Alternativa correcta en negrita → se marca con *
    let group = [];
    const flush = () => {
      if (group.length > 1 && !group.some(g => /^\s*\*|\*\s*$/.test(g.text))) {
        const bolds = group.filter(g => g.bold);
        if (bolds.length === 1) bolds[0].text = "*" + bolds[0].text.trim();
      }
      group = [];
    };
    paras.forEach(pp => {
      if (RE_OPTION_START.test(pp.text.trim())) group.push(pp);
      else if (pp.text.trim()) flush();
    });
    flush();

    return paras.map(pp => pp.text).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  /* ---------------- Interpretación del texto ---------------- */

  const RE_TEMA = /^tema\s*(?:n[°ºo.]*\s*)?(?:[:=\-]\s*(.+)|(e?\d{1,2})\s*$)/i;
  const RE_ORIGEN = /^origen\s*[:=\-]\s*(.+)$/i;
  const RE_RESP_PEND = /^(?:respuesta|correcta|resp|rpta)(?:\s+correcta)?\s*[:=\-]\s*(?:\?+|pendiente|por confirmar|sin respuesta|no s[eé]|-+)?\s*$/i;
  const RE_RESP = /^(?:respuesta|correcta|resp|rpta)(?:\s+correcta)?\s*[:=\-]\s*\(?\s*([a-fA-F])\b/i;
  const RE_EXP = /^(?:explicaci[oó]n|justificaci[oó]n|comentario|porque|por qu[eé])\s*[:=\-]\s*(.*)$/i;
  const RE_QNUM = /^(?:pregunta\s*)?\d{1,3}\s*[.)\-:](?!\d)\s*(.*)$/i;
  const RE_QWORD = /^(?:pregunta\s*[:.)\-]|p\s*:)\s*(.*)$/i;
  const RE_COMMENT = /^(#|\/\/)/;
  const RE_OPT = /^(\*+)?\s*\(?([a-fA-F])\s*[).:\-]\s*(.+)$/;
  const RE_TAIL_MARK = /\s*(\*+|\(\s*correcta\s*\)|\[\s*correcta\s*\]|✓|✔|✅|<-+|←)\s*$/i;

  function resolveTema(raw) {
    const { TEMAS, getTema } = App.Temas;
    const t = String(raw || "").trim();
    const byCode = TEMAS.find(x => x.codigo.toLowerCase() === t.toLowerCase());
    if (byCode) return byCode;
    const nCode = t.match(/^\[?\s*n\s*(\d{1,3})\b/i);
    if (nCode) return TEMAS.find(x => x.codigo.toLowerCase() === "n" + Number(nCode[1])) || null;
    const e = t.match(/^\[?\s*(?:examen\s*|ex\s*|e\s*)(\d{1,2})\b/i);
    if (e) return TEMAS.find(x => x.id === 100 + Number(e[1])) || null;
    const m = t.match(/^\[?\s*(\d{1,2})\b/);
    if (m) return TEMAS.find(x => x.id === Number(m[1])) || null;
    const n = normalize(t);
    if (n.length < 3) return null;
    return TEMAS.find(x => normalize(x.nombre).includes(n)) || null;
  }

  function resolveOrigen(raw) {
    const { ORIGENES } = App.Banco;
    const n = normalize(raw);
    if (/pauta|oficial|prueba|examen|certamen/.test(n)) return ORIGENES.PAUTA;
    if (/clase/.test(n)) return ORIGENES.CLASE;
    return ORIGENES.MIAS;
  }

  function parseOptionLine(line, isFirst) {
    const m = line.match(RE_OPT);
    if (!m) return null;
    const letter = m[2].toLowerCase();
    if (isFirst && letter !== "a") return null; // evita confundir "E. coli..." del enunciado
    let text = m[3];
    let marked = !!m[1];
    if (/^\*+\s*/.test(text)) { marked = true; text = text.replace(/^\*+\s*/, ""); }
    while (RE_TAIL_MARK.test(text)) { marked = true; text = text.replace(RE_TAIL_MARK, ""); }
    text = text.trim();
    return text ? { letter, text, marked } : null;
  }

  /* ---------------- Casos clínicos ----------------
     "Caso 1" / "Caso clínico 2" (solo en su línea) o "CASO: texto…" abren un caso.
     El texto que sigue es el caso, hasta la primera pregunta. El caso se aplica a
     todas las preguntas siguientes hasta otro CASO, un TEMA: o "FIN CASO". */
  const RE_CASO_HEAD = /^caso(?:\s+cl[ií]nico)?\s*(?:n[°º.]?\s*)?(\d{1,3})?\s*[:.\-]?\s*$/i;
  const RE_CASO_INLINE = /^caso(?:\s+cl[ií]nico)?\s*(?:n[°º.]?\s*)?(\d{1,3})?\s*:\s*(.+)$/i;
  const RE_CASO_END = /^(?:fin\s+(?:del\s+)?caso|sin\s+caso)\s*[.:]?\s*$/i;
  const RE_CASO_INTRO = /^(?:en\s+base\s+a|con\s+(?:esta|la)\s+informaci[oó]n|seg[uú]n\s+(?:el\s+)?caso).*(?:responda|conteste)/i;

  /* ---------------- Limpieza de texto pegado desde PDF ----------------
     - Alternativas pegadas en una sola línea ("…?a) uno b) dos c) tres") → una por línea.
     - Pregunta siguiente pegada a la última alternativa ("…anteriores Respecto al … ¿cuál…?")
       → se separa con una línea en blanco para que empiece una pregunta nueva. */
  const RE_INLINE_OPT = /([a-f])\)\s/g;
  const RE_GLUED_STEM = /[a-záéíóúñü0-9%)\]] (?=[A-ZÁÉÍÓÚÑ¿]\S)/;

  function splitInlineOptions(line) {
    const starts = [];
    let expected = 0;
    let m;
    RE_INLINE_OPT.lastIndex = 0;
    while ((m = RE_INLINE_OPT.exec(line))) {
      const k = "abcdef".indexOf(m[1]);
      if (k === expected || (k === 0 && expected >= 2)) { // a) de nuevo = otra pregunta en la misma línea
        starts.push(m.index);
        expected = k + 1;
      }
    }
    if (starts.length < 2 || !(starts.length >= 3 || line.slice(0, starts[0]).trim() === "")) return [line];

    const out = [];
    const head = line.slice(0, starts[0]).trim();
    if (head) out.push(head);
    starts.forEach((pos, i) => {
      let seg = line.slice(pos, i + 1 < starts.length ? starts[i + 1] : undefined).trim();
      // ¿La siguiente pregunta quedó pegada a esta alternativa?
      const body = seg.slice(3);
      if (/[¿?]/.test(body)) {
        const g = body.match(RE_GLUED_STEM);
        if (g) {
          const cut = 3 + g.index + 1;
          out.push(seg.slice(0, cut).trim(), "", seg.slice(cut).trim());
          return;
        }
      }
      out.push(seg);
    });
    return out;
  }

  /** Une líneas cortadas a mitad de frase (típico al copiar de PDF) y separa "disnea.Al" → "disnea. Al". */
  function smartJoin(lines) {
    let out = "";
    lines.map(l => String(l).trim()).filter(Boolean).forEach(l => {
      if (!out) out = l;
      else out += (/[.:;!?]$/.test(out) || /^[-•*]/.test(l) ? "\n" : " ") + l;
    });
    return out
      .replace(/([a-záéíóúñ%)])\.([A-ZÁÉÍÓÚÑ][a-záéíóúñ])/g, "$1. $2")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
  }

  /** Limpia lo típico de una respuesta de IA: bloques ```, **negritas**, viñetas "- a)", texto antes de TEMA:. */
  function cleanAiLine(l) {
    let s = l.replace(/\*\*|__/g, "");                  // **negrita** / __negrita__
    s = s.replace(/^(\s*)[-•–]\s+(?=\*?\s*\(?[a-fA-F]\s*[).])/, "$1"); // "- a) texto" → "a) texto"
    s = s.replace(/^(\s*)#{1,6}\s+(?=(?:caso|tema|origen|\d))/i, "$1"); // "## Caso 1" → "Caso 1"
    return s;
  }

  function preprocess(raw) {
    let lines = String(raw || "").replace(/\r\n?/g, "\n").split("\n");
    // Respuesta de IA con bloque(s) de código: se usa solo lo de adentro (se ignora "Aquí tienes…", "¿Algo más?")
    const fences = lines.reduce((acc, l, i) => (/^\s*```/.test(l) ? acc.concat(i) : acc), []);
    if (fences.length >= 2) {
      const inside = [];
      for (let k = 0; k + 1 < fences.length; k += 2) inside.push(...lines.slice(fences[k] + 1, fences[k + 1]), "");
      lines = inside;
    }
    lines = lines.filter(l => !/^\s*```/.test(l)).map(cleanAiLine);
    // Si la IA escribió algo antes ("Aquí tienes…"), se ignora todo lo anterior a la primera línea TEMA:
    const firstTema = lines.findIndex(l => RE_TEMA.test(l.trim()));
    if (firstTema > 0) lines = lines.slice(firstTema);
    return lines.flatMap(l => (/[a-f]\)\s/.test(l) && !RE_COMMENT.test(l.trim()) ? splitInlineOptions(l) : [l]));
  }

  /**
   * defaults (opcional): { temaId, origen } elegidos en el formulario.
   * Se usan cuando el texto no trae TEMA: / ORIGEN: (si los trae, mandan esas líneas).
   */
  function parseText(raw, defaults) {
    const lines = preprocess(raw);
    const blocks = [];
    const d = defaults || {};
    let defTema = d.temaId != null && d.temaId !== "" ? App.Temas.TEMAS.find(x => x.id === Number(d.temaId)) || null : null;
    let defTemaRaw = "";
    let defOrigen = d.origen || App.Banco.ORIGENES.MIAS;
    let cur = null;
    let stage = null;   // "stem" | "opts" | "exp"
    let ended = false;

    // Caso clínico vigente y el que se está leyendo
    let caso = null;              // { titulo, texto }
    let collecting = null;        // { titulo, lines: [], introAt: -1 }

    const finish = () => {
      if (cur) blocks.push(cur);
      cur = null; stage = null; ended = false;
    };
    const start = (text, lineNo) => {
      finish();
      cur = { tema: defTema, temaRaw: defTemaRaw, origen: defOrigen, stem: [], opts: [], answerLetter: null, exp: [], line: lineNo, caso, casoOrden: caso ? ++caso.n : null };
      if (text) cur.stem.push(text);
      stage = "stem";
    };
    const joinLines = arr => smartJoin(arr.filter(Boolean));
    /** Cierra el caso en lectura. Con splitStem separa del final el enunciado de la primera pregunta. */
    const closeCase = splitStem => {
      const c = collecting;
      collecting = null;
      let caseLines = c.lines;
      let stemLines = [];
      if (splitStem) {
        if (c.introAt >= 0) {                       // "En base a esta información responda…"
          caseLines = c.lines.slice(0, c.introAt);
          stemLines = c.lines.slice(c.introAt);
        } else {
          const lastBlank = c.lines.lastIndexOf("");
          if (lastBlank >= 0 && c.lines.slice(lastBlank + 1).some(Boolean)) {
            caseLines = c.lines.slice(0, lastBlank);
            stemLines = c.lines.slice(lastBlank + 1);
          } else {                                    // no se sabe dónde parte la pregunta: todo al enunciado
            caseLines = [];
            stemLines = c.lines;
          }
        }
      }
      const texto = joinLines(caseLines);
      caso = texto ? { titulo: c.titulo, texto, id: "caso_" + hash(`${defTema ? defTema.id : "?"}|${normalize(texto)}`), n: 0 } : null;
      return stemLines.filter(Boolean);
    };

    lines.forEach((rawLine, i) => {
      const line = rawLine.replace(/ /g, " ").replace(/[\u0000-\u0008​]/g, "").trim();
      if (!line) {
        if (collecting) collecting.lines.push("");
        else if (cur && (stage === "opts" || stage === "exp")) ended = true;
        return;
      }
      if (RE_COMMENT.test(line)) return;
      let m;
      if ((m = line.match(RE_TEMA))) {
        finish();
        if (collecting) closeCase(false);
        caso = null;
        defTemaRaw = (m[1] || m[2] || "").trim();
        defTema = resolveTema(defTemaRaw);
        return;
      }
      if ((m = line.match(RE_ORIGEN))) {
        finish();
        defOrigen = resolveOrigen(m[1]);
        return;
      }
      if (RE_CASO_END.test(line)) {
        finish();
        if (collecting) closeCase(false);
        caso = null;
        return;
      }
      if ((m = line.match(RE_CASO_HEAD)) || (m = line.match(RE_CASO_INLINE))) {
        finish();
        if (collecting) closeCase(false);
        caso = null;
        collecting = { titulo: m[1] ? `Caso ${m[1]}` : "Caso clínico", lines: m[2] ? [m[2].trim()] : [], introAt: -1 };
        return;
      }
      if (collecting) {
        if ((m = line.match(RE_QNUM)) || (m = line.match(RE_QWORD))) {
          closeCase(false);
          start(m[1].trim(), i + 1);
          return;
        }
        const firstOpt = parseOptionLine(line, true);
        if (firstOpt) {
          // Primera alternativa sin pregunta numerada: el final del caso era el enunciado
          const stem = closeCase(true);
          start("", i + 1);
          cur.stem.push(...stem);
          cur.opts.push(firstOpt);
          stage = "opts";
          return;
        }
        if (RE_CASO_INTRO.test(line)) { collecting.introAt = collecting.lines.length; return; }
        collecting.lines.push(line);
        return;
      }
      if ((m = line.match(RE_QNUM)) || (m = line.match(RE_QWORD))) {
        start(m[1].trim(), i + 1);
        return;
      }
      if (cur && RE_RESP_PEND.test(line)) {   // "RESPUESTA: ?" / "pendiente" → se deja sin correcta
        cur.answerLetter = null;
        if (stage !== "exp") stage = "opts";
        return;
      }
      if (cur && (m = line.match(RE_RESP))) {
        cur.answerLetter = m[1].toLowerCase();
        if (stage !== "exp") stage = "opts";
        return;
      }
      if (cur && (m = line.match(RE_EXP))) {
        stage = "exp";
        ended = false;
        if (m[1].trim()) cur.exp.push(m[1].trim());
        return;
      }
      if (cur && stage !== "exp") {
        const opt = parseOptionLine(line, cur.opts.length === 0);
        if (opt) {
          cur.opts.push(opt);
          stage = "opts";
          ended = false;
          return;
        }
      }
      if (!cur || ended) { start(line, i + 1); return; }
      if (stage === "stem") cur.stem.push(line);
      else if (stage === "opts") cur.opts[cur.opts.length - 1].text += " " + line;
      else cur.exp.push(line);
    });
    finish();
    if (collecting) closeCase(false);

    return blocks.map(buildQuestion);
  }

  function buildQuestion(c) {
    const errors = [];
    const warnings = [];
    const pregunta = smartJoin(c.stem);
    const opciones = c.opts.map(o => o.text);
    const marked = c.opts.map((o, i) => (o.marked ? i : -1)).filter(i => i >= 0);
    let correcta = -1;

    if (!pregunta) errors.push("Falta el enunciado de la pregunta.");
    if (opciones.length < 2) errors.push("Necesita al menos 2 alternativas (a), b), …).");

    let respInvalida = false;
    if (c.answerLetter) {
      correcta = LETRAS.indexOf(c.answerLetter);
      if (correcta >= opciones.length) {
        errors.push(`RESPUESTA: ${c.answerLetter} no existe (solo hay ${opciones.length} alternativas).`);
        correcta = -1;
        respInvalida = true;
      }
    } else if (marked.length === 1) {
      correcta = marked[0];
    } else if (marked.length > 1) {
      errors.push("Marcaste más de una alternativa como correcta.");
    }
    // Sin correcta marcada: se guarda como PENDIENTE y se confirma después, al estudiarla
    const pendiente = correcta < 0 && opciones.length >= 2 && marked.length === 0 && !respInvalida;
    if (pendiente) warnings.push("Sin respuesta correcta: quedará PENDIENTE y podrás confirmarla al responderla.");

    if (!c.tema) {
      errors.push(c.temaRaw
        ? `No reconozco el tema "${c.temaRaw}". Usa el número (1–37), E1–E13 o el código de un tema nuevo (N1, N2…).`
        : "Falta el tema: elígelo arriba en «Tema», o escribe TEMA: número antes de la pregunta.");
    }

    const explicacion = c.exp.join(" ").trim();
    if (!explicacion) warnings.push("Sin explicación (es opcional).");

    const q = {
      id: "usr_" + hash(`${c.tema ? c.tema.id : "?"}|${c.caso ? normalize(c.caso.texto).slice(0, 200) : ""}|${normalize(pregunta)}`),
      temaId: c.tema ? c.tema.id : null,
      origen: c.origen,
      pregunta,
      opciones,
      correcta: pendiente ? null : correcta,
      explicacion
    };
    if (c.caso) {
      // El texto del caso viaja con cada pregunta (respaldo JSON), pero se muestra una sola vez por casoId
      q.casoId = c.caso.id;
      q.casoTitulo = c.caso.titulo;
      q.casoOrden = c.casoOrden;
      q.caso = c.caso.texto;
    }
    const info = c.tema ? App.Temas.temaInfo(c.tema.id) : null;
    if (info) q.temaInfo = info; // así un tema nuevo viaja dentro del respaldo JSON
    return { q, errors, warnings, line: c.line, tema: c.tema, pendiente };
  }

  /** Lee un File y devuelve su texto (o lanza un Error con mensaje para el usuario). */
  async function fileToText(file) {
    const name = file.name.toLowerCase();
    if (name.endsWith(".docx")) return docxToText(await file.arrayBuffer());
    if (name.endsWith(".txt") || name.endsWith(".md") || (file.type || "").startsWith("text/")) return file.text();
    if (name.endsWith(".doc")) throw new Error("Ese es un Word antiguo (.doc). En Word usa Archivo → Guardar como → Documento de Word (.docx).");
    if (name.endsWith(".pdf")) throw new Error("Los PDF no se leen bien (se pierde cuál es la correcta). Escribe las preguntas en Word (.docx) o .txt.");
    throw new Error("Sube un archivo .docx (Word) o .txt (bloc de notas).");
  }

  const PLANTILLA_TXT = `# INSTRUCCIONES (las líneas que empiezan con # se ignoran, puedes borrarlas)
# - Escribe TEMA: y el número de la clase antes de sus preguntas (pruebas: 1–37; clases extra del examen: E1–E13).
# - Cada pregunta empieza con un número (1. 2. 3.) y sus alternativas con a) b) c) d).
# - Marca la correcta con un * adelante, o escribe RESPUESTA: c (en Word también sirve dejarla en negrita).
# - ¿No sabes cuál es la correcta? No marques ninguna (o escribe RESPUESTA: ?): queda PENDIENTE y la confirmas al responderla.
# - EXPLICACIÓN: es opcional. Deja una línea en blanco entre preguntas.

TEMA: 22

1. Paciente de 72 años con disnea progresiva, ortopnea y edema de extremidades inferiores. ¿Qué examen apoya mejor el diagnóstico de insuficiencia cardíaca?
a) Troponina ultrasensible
*b) BNP / NT-proBNP
c) Dímero D
d) Procalcitonina
EXPLICACIÓN: El BNP y NT-proBNP se liberan por distensión de la pared ventricular; valores normales hacen poco probable la IC.

2. Escribe aquí tu siguiente pregunta (puede tener varias líneas)
a) Alternativa A
b) Alternativa B
c) Alternativa C
d) Alternativa D
RESPUESTA: c
EXPLICACIÓN: Escribe aquí por qué la C es la correcta.

TEMA: E4

3. Otra pregunta, ahora de una clase extra del examen (E4 = NAC)
a) Alternativa A
b) Alternativa B
*c) Alternativa C
d) Alternativa D
`;

  /** Plantilla .txt ya rellenada con el tema, la especialidad y el origen elegidos. */
  function plantillaPara(tema, origen) {
    const { ORIGENES } = App.Banco;
    const origenTxt = origen === ORIGENES.PAUTA ? "Pauta" : origen === ORIGENES.CLASE ? "Clase" : "Mías";
    const ev = App.Temas.EVALUACIONES[tema.evaluacion];
    return `# PLANTILLA DE PREGUNTAS
# Especialidad: ${tema.especialidad}
# Tema:         ${tema.codigo} · ${tema.nombre}
# Evaluación:   ${ev ? ev.nombre : ""}
#
# INSTRUCCIONES (las líneas que empiezan con # se ignoran, puedes borrarlas)
# - No cambies las líneas TEMA: y ORIGEN: de abajo: así cada pregunta queda en este tema.
# - Cada pregunta empieza con un número (1. 2. 3.) y sus alternativas con a) b) c) d).
# - Marca la correcta con un * adelante, o escribe RESPUESTA: c (en Word también sirve dejarla en negrita).
# - ¿No sabes cuál es la correcta? No marques ninguna (o escribe RESPUESTA: ?): queda PENDIENTE y la confirmas al responderla.
# - Caso clínico con varias preguntas: escribe "Caso 1" en su línea, luego el texto del caso y después
#   sus preguntas numeradas. El caso se muestra en todas ellas hasta el próximo Caso, TEMA: o FIN CASO.
# - EXPLICACIÓN: es opcional. Deja una línea en blanco entre preguntas.

TEMA: ${tema.codigo}
ORIGEN: ${origenTxt}

1. Escribe aquí el enunciado de tu primera pregunta de ${tema.nombre} (puede tener varias líneas)
a) Alternativa A
*b) Alternativa B (esta es la correcta: lleva * adelante)
c) Alternativa C
d) Alternativa D
EXPLICACIÓN: Escribe aquí por qué la B es la correcta.

2. Escribe aquí tu segunda pregunta
a) Alternativa A
b) Alternativa B
c) Alternativa C
d) Alternativa D
RESPUESTA: c
EXPLICACIÓN: Escribe aquí por qué la C es la correcta.
`;
  }

  /**
   * Instrucciones listas para enviar a cualquier IA (ChatGPT, Gemini, Claude…) junto con el
   * PDF / Word / foto / apuntes que tienen las preguntas. La IA debe devolver el texto
   * exacto que este sistema reconoce, ya con el tema y el origen elegidos.
   */
  function plantillaIA(tema, origen) {
    const { ORIGENES } = App.Banco;
    const origenTxt = origen === ORIGENES.PAUTA ? "Pauta" : origen === ORIGENES.CLASE ? "Clase" : "Mías";
    const ev = App.Temas.EVALUACIONES[tema.evaluacion];
    return `INSTRUCCIONES PARA LA IA
Copia TODO este texto en el chat de la IA (ChatGPT, Gemini, Claude, etc.) y adjunta el archivo
(PDF, Word, foto o apuntes) que tiene las preguntas. Después copia lo que te responda y pégalo
en "Subir preguntas" de la página.

----------------------------------------------------------------------------------------------

Necesito que conviertas las preguntas de selección múltiple del archivo adjunto a un formato de
texto exacto, porque un programa las va a leer automáticamente. Sigue estas reglas al pie de la letra.

DATOS DE ESTAS PREGUNTAS
- Especialidad: ${tema.especialidad}
- Tema: ${tema.codigo} · ${tema.nombre}
- Evaluación: ${ev ? ev.nombre : ""}

QUÉ DEBES HACER
1. Extrae TODAS las preguntas de selección múltiple del archivo, en el mismo orden. No omitas ninguna.
2. Copia el enunciado y las alternativas TEXTUALMENTE. No resumas, no corrijas, no reformules
   y no inventes preguntas ni alternativas.
3. Respuesta correcta:
   - Si el archivo indica cuál es la correcta (pauta, hoja de respuestas, negrita, subrayado,
     marca, tabla de respuestas al final), escribe un asterisco * justo antes de esa letra: *b)
   - Si el archivo NO lo indica, NO marques ninguna y agrega la línea: RESPUESTA: ?
   - Nunca adivines ni respondas tú la pregunta.
4. Explicación: si el archivo trae justificación o comentario de la respuesta, agrégala en una línea
   que empiece con "EXPLICACIÓN: ". Si no trae, no escribas esa línea.
5. Casos clínicos: si varias preguntas comparten un mismo caso o enunciado ("Caso 1", "En base a
   esta información responda las preguntas 1 a 3"), escribe una línea "Caso N", debajo el texto
   del caso UNA sola vez, luego sus preguntas, y al terminar ese caso una línea "FIN CASO".
   No repitas el texto del caso en cada pregunta.
6. Tablas (por ejemplo espirometrías o exámenes): conviértelas a texto, una fila por línea,
   por ejemplo "VEF1: 0,87 L (52%)".
7. Imágenes que la pregunta necesita: descríbelas brevemente entre corchetes, por ejemplo
   [Imagen: radiografía de tórax con derrame pleural izquierdo].

FORMATO OBLIGATORIO
- La primera línea debe ser exactamente:  TEMA: ${tema.codigo}
- La segunda línea debe ser exactamente:  ORIGEN: ${origenTxt}
- Cada pregunta empieza con su número y un punto: "1. ", "2. ", "3. "… (numeración seguida).
- Una alternativa por línea, con letra minúscula y paréntesis: "a) ", "b) ", "c) ", "d) ", "e) ".
- Deja una línea en blanco entre una pregunta y la siguiente.
- No uses negritas, viñetas, títulos ni ningún formato markdown dentro del texto.
- Responde SOLO con el texto final dentro de UN bloque de código, sin nada antes ni después.
- Si son demasiadas preguntas para una sola respuesta, entrega la primera parte y termina con la
  línea "# CONTINÚA". Cuando yo escriba "continúa", sigue desde la pregunta siguiente, repitiendo
  las líneas TEMA: y ORIGEN: al inicio y continuando la numeración.

EJEMPLO DEL FORMATO EXACTO (los contenidos son solo de ejemplo)

TEMA: ${tema.codigo}
ORIGEN: ${origenTxt}

Caso 1
Paciente de 64 años con disnea de 3 meses, matidez y murmullo pulmonar abolido en base izquierda.
Radiografía de tórax con derrame pleural izquierdo moderado.

1. ¿Cuál es el diagnóstico más probable?
a) Derrame paraneumónico
*b) Pleuresía tuberculosa
c) Insuficiencia cardíaca descompensada
d) Derrame paraneoplásico
EXPLICACIÓN: Exudado linfocitario con ADA elevado orienta a tuberculosis.

2. ¿Cuál es la conducta más apropiada?
a) Diuréticos de asa
b) Toracocentesis evacuadora
c) Pleurostomía
d) Ninguna de las anteriores
RESPUESTA: ?

FIN CASO

3. Pregunta que no pertenece a ningún caso
a) Alternativa
b) Alternativa
*c) Alternativa correcta
d) Alternativa

----------------------------------------------------------------------------------------------
Ahora procesa el archivo adjunto y entrega solo el texto en el formato indicado.
`;
  }

  App.Importador = { parseText, fileToText, docxToText, PLANTILLA_TXT, plantillaPara, plantillaIA };
})(window.App);
