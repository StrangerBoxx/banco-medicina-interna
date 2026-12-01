/* =====================================================================
   VISTA · Tarjetas de preguntas, barra de estudio y rendimiento
   ===================================================================== */
window.App = window.App || {};

(function (App) {
  "use strict";

  const { escapeHtml } = App.UI;
  const $ = id => document.getElementById(id);
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  function origenBadge(origen) {
    if (origen === "Oficial / Pauta") return `<span class="badge badge-pauta">${App.icon("checkCircle")}Oficial / Pauta</span>`;
    if (origen === "Mis Preguntas") return `<span class="badge badge-mias">${App.icon("tag")}Mis preguntas</span>`;
    return `<span class="badge badge-clase">${App.icon("book")}${escapeHtml(origen || "Generada de Clase")}</span>`;
  }

  function evaluacionBadge(tema) {
    const ev = App.Temas.EVALUACIONES[tema.evaluacion];
    if (tema.evaluacion === "examen") return `<span class="badge badge-exam">${App.icon("target")}Examen</span>`;
    return `<span class="badge">${escapeHtml(ev ? ev.nombre : "")}</span>`;
  }

  const PreguntasView = {
    /**
     * items: preguntas filtradas
     * ctx: { mode, examRevealed, getAnswer(id), isUserQuestion(q), isPending(q) }
     * handlers: { onAnswer(q, idx), onDelete(q), onConfirm(q, idx) }
     */
    renderList(items, ctx, handlers) {
      const container = $("questions-container");
      container.innerHTML = "";

      if (!items.length) {
        container.innerHTML = `
          <div class="empty-state">
            ${App.icon("search")}
            <h3>No hay preguntas con estos filtros</h3>
            <p>Prueba quitando algún filtro, o desactiva “Solo incorrectas”.</p>
          </div>`;
        return;
      }

      const frag = document.createDocumentFragment();
      let num = 0;
      // Las preguntas de un mismo caso clínico van juntas bajo el caso, que se muestra una sola vez
      App.Banco.groupByCaso(items).forEach(block => {
        if (!block.key) {
          frag.appendChild(this.buildCard(block.questions[0], ++num, ctx, handlers, null));
          return;
        }
        const tema = App.Temas.getTema(block.questions[0].temaId);
        const n = block.questions.length;
        const group = document.createElement("section");
        group.className = "caso-group";
        group.innerHTML = `
          <header class="caso-head">
            <span class="caso-title">${App.icon("file")}${escapeHtml(block.titulo)}</span>
            <span class="caso-meta">${n} pregunta${n === 1 ? "" : "s"} · ${escapeHtml(tema.etiqueta)}</span>
          </header>
          <details class="q-caso" open>
            <summary>Texto del caso<span class="q-caso-hint">ocultar / mostrar</span></summary>
            <div class="q-caso-text">${escapeHtml(block.texto || "")}</div>
          </details>
          <div class="caso-questions"></div>`;
        const list = group.querySelector(".caso-questions");
        block.questions.forEach((q, j) => list.appendChild(this.buildCard(q, ++num, ctx, handlers, { pos: j + 1, total: n })));
        frag.appendChild(group);
      });
      container.appendChild(frag);
    },

    /** Tarjeta de una pregunta. enCaso: { pos, total } si va dentro de un caso clínico. */
    buildCard(q, num, ctx, handlers, enCaso) {
        const tema = App.Temas.getTema(q.temaId);
        const card = document.createElement("article");
        card.className = "q-card" + (enCaso ? " in-caso" : "");
        card.innerHTML = `
          <div class="q-head">
            <div class="q-badges">
              ${enCaso ? `<span class="badge badge-caso">Pregunta ${enCaso.pos} de ${enCaso.total}</span>` : ""}
              <span class="badge badge-tema">${escapeHtml(tema.etiqueta)}</span>
              ${evaluacionBadge(tema)}
              <span class="badge">${App.icon("stethoscope")}${escapeHtml(tema.especialidad)}</span>
              ${origenBadge(q.origen)}
              ${ctx.isPending(q) ? `<span class="badge badge-pending" title="Aún no se sabe cuál es la correcta">${App.icon("alert")}Pendiente</span>` : ""}
            </div>
            <div class="q-meta">
              <span>#${num}</span>
              ${ctx.isUserQuestion(q) ? `<button class="btn btn-danger-ghost" data-action="delete" title="Eliminar esta pregunta">${App.icon("trash")}</button>` : ""}
            </div>
          </div>
          <div class="q-stem">${escapeHtml(q.pregunta)}</div>
          <div class="options">
            ${q.opciones.map((opt, i) => `
              <button class="option" data-idx="${i}">
                <span class="option-letter">${LETTERS[i] || "•"}</span>
                <span class="option-text">${escapeHtml(opt)}</span>
              </button>`).join("")}
          </div>
          <div class="pending-box" hidden></div>
          <div class="explanation">
            ${App.icon("info")}
            <div><strong>Justificación:</strong> ${escapeHtml(q.explicacion || (ctx.isPending(q) ? "Sin explicación todavía." : "Respuesta oficial de pauta."))}</div>
          </div>`;

        card.querySelector(".options").addEventListener("click", e => {
          const btn = e.target.closest(".option");
          if (btn) handlers.onAnswer(q, Number(btn.dataset.idx), card);
        });
        card.querySelector(".pending-box").addEventListener("click", e => {
          const btn = e.target.closest("[data-confirm]");
          if (btn) handlers.onConfirm(q, Number(btn.dataset.confirm));
        });
        const del = card.querySelector('[data-action="delete"]');
        if (del) del.addEventListener("click", () => handlers.onDelete(q));

        this.applyCardState(card, q, ctx);
        return card;
    },

    applyCardState(card, q, ctx) {
      const selected = ctx.getAnswer(q.id);
      const isExam = ctx.mode === "exam";
      const showFeedback = selected !== undefined && (!isExam || ctx.examRevealed);
      const box = card.querySelector(".pending-box");

      if (ctx.isPending(q)) {
        // Sin correcta: no se corrige; se marca lo elegido y se ofrece confirmar
        card.querySelectorAll(".option").forEach((btn, i) => {
          btn.classList.remove("is-correct", "is-wrong");
          const old = btn.querySelector(".state-icon");
          if (old) old.remove();
          btn.classList.toggle("is-selected", i === selected);
        });
        box.hidden = !showFeedback;
        if (showFeedback) {
          const L = LETTERS[selected] || "?";
          const otras = q.opciones.map((_, i) => i).filter(i => i !== selected);
          box.innerHTML = `
            <div class="pending-text">
              ${App.icon("alert")}
              <div><strong>Pregunta pendiente:</strong> todavía no tiene respuesta correcta confirmada. Respondiste <b>${L}</b>.
              Cuando sepas cuál es (pauta, profe, apuntes), confírmala y desde ahí se corrige como cualquier otra.</div>
            </div>
            <div class="pending-actions">
              <button type="button" class="btn btn-primary btn-sm" data-confirm="${selected}">${App.icon("check")}Confirmar ${L} como correcta</button>
              <span>o la correcta es:</span>
              ${otras.map(i => `<button type="button" class="btn btn-sm pending-letter" data-confirm="${i}" title="Marcar ${LETTERS[i]} como correcta">${LETTERS[i]}</button>`).join("")}
            </div>`;
        }
        card.querySelector(".explanation").classList.toggle("visible", showFeedback && !!q.explicacion);
        return;
      }
      box.hidden = true;

      card.querySelectorAll(".option").forEach((btn, i) => {
        btn.classList.remove("is-correct", "is-wrong", "is-selected");
        const old = btn.querySelector(".state-icon");
        if (old) old.remove();
        if (showFeedback) {
          if (i === q.correcta) {
            btn.classList.add("is-correct");
            btn.insertAdjacentHTML("beforeend", App.icon("checkCircle", "state-icon"));
          } else if (i === selected) {
            btn.classList.add("is-wrong");
            btn.insertAdjacentHTML("beforeend", App.icon("xCircle", "state-icon"));
          }
        } else if (isExam && i === selected) {
          btn.classList.add("is-selected");
        }
      });
      card.querySelector(".explanation").classList.toggle("visible", showFeedback);
    },

    renderStats(items, getAnswer) {
      let answered = 0, correct = 0;
      items.forEach(q => {
        const a = getAnswer(q.id);
        if (a !== undefined && !App.Banco.isPending(q)) { // las pendientes no cuentan para el rendimiento
          answered++;
          if (a === q.correcta) correct++;
        }
      });
      const wrong = answered - correct;
      const pct = answered ? Math.round((correct / answered) * 100) : 0;
      $("stat-visible").textContent = items.length;
      $("stat-answered").innerHTML = `${answered} <small>/ ${items.length}</small>`;
      $("stat-correct").textContent = correct;
      $("stat-wrong").textContent = wrong;
      $("stat-pct").textContent = `${pct}%`;
      $("stat-bar").style.width = `${pct}%`;
      $("result-count").innerHTML = `Mostrando <strong>${items.length}</strong> pregunta${items.length === 1 ? "" : "s"}`;
    },

    renderStudyBar({ mode, onlyWrong, onlyPending }, pendingCount) {
      document.querySelectorAll("#seg-modo button").forEach(b => {
        const on = b.dataset.value === mode;
        b.classList.toggle("active", on);
        b.setAttribute("aria-checked", on);
      });
      $("btn-finish-exam").hidden = mode !== "exam";
      $("btn-only-wrong").setAttribute("aria-pressed", String(onlyWrong));
      const pb = $("btn-only-pending");
      pb.hidden = !pendingCount && !onlyPending;
      pb.setAttribute("aria-pressed", String(onlyPending));
      pb.innerHTML = `${App.icon("alert")}Pendientes <span class="count">${pendingCount}</span>`;
    },

    renderHeader(totalPreguntas, totalTemas) {
      $("bank-total").textContent = totalPreguntas;
      $("temas-total").textContent = totalTemas;
    }
  };

  App.PreguntasView = PreguntasView;
})(window.App);
