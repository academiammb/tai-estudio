(() => {
  const DATA = window.TAI_TEMA1;
  const EX = window.TAI_EXTRAS;
  const STORE_KEY = 'tai_tema1_v2';
  const DEFAULT_PIN = '1978';
  const VIEWS = ['home','reader','flashcards','test','examen','chuleta','esquemas','favoritos','video','settings'];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); }
    catch { return {}; }
  }
  function saveState(patch) {
    const next = { ...loadState(), ...patch };
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
    return next;
  }
  function getPin() { return loadState().pin || DEFAULT_PIN; }

  function allSectionIds() {
    return DATA.bloques.flatMap((b) => b.secciones.map((s) => s.id));
  }
  function findSection(id) {
    for (const b of DATA.bloques) {
      const s = b.secciones.find((x) => x.id === id);
      if (s) return { bloque: b, seccion: s };
    }
    return null;
  }

  function classifyQ(q) {
    const t = `${q.pregunta} ${q.explicacion || ''}`.toLowerCase();
    if (/corona|rey|refrendo|regencia|asturias|art\.\s*5[6-9]|art\.\s*6[0-5]/.test(t)) return 'b5';
    if (/53\.|55\.|amparo|suspens|alarma|excepci|sitio|defensor/.test(t)) return 'b4';
    if (/art\.\s*1[0-9]|art\.\s*2[0-9]|art\.\s*3[0-9]|igualdad|detenci|domicilio|tutela|vivienda|nacionalidad|mayor[ií]a de edad|t[ií]tulo i|libertad de/.test(t)) return 'b3';
    if (/9\.3|art\.\s*[1-9]\b|soberan|pluralismo|castellano|capital|valores superiores|monarqu|unidad|fas|partido/.test(t)) return 'b2';
    return 'b1';
  }

  function progressPct() {
    const done = new Set(loadState().done || []);
    const ids = allSectionIds();
    return ids.length ? Math.round((ids.filter((id) => done.has(id)).length / ids.length) * 100) : 0;
  }

  function applyPrefs() {
    const st = loadState();
    document.body.classList.toggle('font-lg', st.font === 'lg');
    document.body.classList.toggle('font-xl', st.font === 'xl');
    document.body.classList.toggle('read-mode', !!st.readMode);
    const hint = $('#fontHint');
    if (hint) {
      const map = { sm: 'normal', lg: 'grande', xl: 'muy grande' };
      hint.textContent = `Tamaño: ${map[st.font || 'sm'] || 'normal'}${st.readMode ? ' · modo lectura ON' : ''}`;
    }
  }

  function updateProgressUI() {
    const pill = $('#progressPill');
    if (pill) pill.textContent = `${progressPct()}% estudiado`;
    const sp = $('#settingsProgress');
    if (sp) {
      const st = loadState();
      const due = dueCardIndexes().length;
      sp.textContent = `${(st.done || []).length}/${allSectionIds().length} secciones · ${(st.fails || []).length} fallos · ${due} cards pendientes · favoritos ${(st.favs || []).length} · último: ${st.lastScore ?? '—'}`;
    }
    applyPrefs();
  }

  /* ----- PIN ----- */
  let pinBuffer = '';
  function renderPinDots() {
    $$('#pinDots .pin-dot').forEach((d, i) => d.classList.toggle('on', i < pinBuffer.length));
  }
  function unlockApp() {
    $('#pinScreen').classList.add('hidden');
    $('#app').classList.remove('hidden');
    applyPrefs();
    renderHome();
    updateProgressUI();
  }
  function checkPin() {
    if (pinBuffer === getPin()) { $('#pinError').textContent = ''; unlockApp(); return; }
    $('#pinError').textContent = 'PIN incorrecto';
    pinBuffer = '';
    renderPinDots();
  }
  $('#pinPad').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-k]');
    if (!btn) return;
    const k = btn.dataset.k;
    if (k === 'clear') { pinBuffer = ''; $('#pinError').textContent = ''; renderPinDots(); return; }
    if (k === 'ok') { checkPin(); return; }
    if (pinBuffer.length >= 4) return;
    pinBuffer += k;
    renderPinDots();
    if (pinBuffer.length === 4) checkPin();
  });

  /* ----- NAV ----- */
  let currentSectionId = null;
  let flatSections = [];

  function showView(name) {
    VIEWS.forEach((v) => {
      const el = $(`#view-${v}`);
      if (el) el.classList.toggle('hidden', v !== name);
    });
    const vid = $('#temaVideo');
    if (vid && name !== 'video' && !vid.paused) vid.pause();
    if (name !== 'examen') stopExamTimer();
    window.scrollTo(0, 0);
  }

  function renderHome() {
    $('#heroTitle').textContent = DATA.meta.titulo.replace(/^Tema 1 — /, '');
    $('#heroSub').textContent = DATA.meta.enunciado;
    const done = new Set(loadState().done || []);
    const favs = new Set(loadState().favs || []);
    $('#bloqueList').innerHTML = DATA.bloques.map((b) => {
      const secs = b.secciones.map((s) => {
        const isDone = done.has(s.id);
        const isFav = favs.has(s.id);
        return `<button class="sec-btn${isDone ? ' done' : ''}" data-sec="${s.id}" type="button">
          <span>${isFav ? '★ ' : ''}${s.titulo}</span>
          <span class="check">${isDone ? '✓' : ''}</span>
        </button>`;
      }).join('');
      return `<article class="bloque-card"><header>
        <div class="bloque-num">${b.num}</div>
        <div><h3>${b.titulo}</h3><p>${b.resumen}</p></div>
      </header><div class="sec-list">${secs}</div></article>`;
    }).join('');
    flatSections = DATA.bloques.flatMap((b) => b.secciones);
  }

  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      const view = go.dataset.go;
      if (view === 'flashcards') startSRS();
      else if (view === 'test') startTest(false);
      else if (view === 'examen') { resetExamUI(); showView('examen'); }
      else if (view === 'chuleta') { renderChuleta(); showView('chuleta'); }
      else if (view === 'esquemas') { renderEsquemas(0); showView('esquemas'); }
      else if (view === 'video') showView('video');
      else if (view === 'settings') { updateProgressUI(); showView('settings'); }
      return;
    }
    if (e.target.closest('[data-back]')) {
      showView('home'); renderHome(); updateProgressUI(); return;
    }
    const sec = e.target.closest('[data-sec]');
    if (sec) openSection(sec.dataset.sec);
  });

  $('#btnFavHome').addEventListener('click', () => {
    renderFavoritos();
    showView('favoritos');
  });

  function openSection(id) {
    const found = findSection(id);
    if (!found) return;
    currentSectionId = id;
    $('#readerTitle').textContent = found.seccion.titulo;
    $('#readerBody').innerHTML = `<h3>${found.seccion.titulo}</h3>${found.seccion.html}`;
    const st = loadState();
    $('#btnMarkDone').textContent = (st.done || []).includes(id) ? '✓ Estudiada' : 'Marcar estudiada';
    $('#btnFavSec').textContent = (st.favs || []).includes(id) ? '★' : '☆';
    showView('reader');
  }

  $('#btnMarkDone').addEventListener('click', () => {
    if (!currentSectionId) return;
    const done = new Set(loadState().done || []);
    done.add(currentSectionId);
    saveState({ done: [...done] });
    $('#btnMarkDone').textContent = '✓ Estudiada';
    updateProgressUI();
  });

  $('#btnFavSec').addEventListener('click', () => {
    if (!currentSectionId) return;
    const favs = new Set(loadState().favs || []);
    if (favs.has(currentSectionId)) favs.delete(currentSectionId);
    else favs.add(currentSectionId);
    saveState({ favs: [...favs] });
    $('#btnFavSec').textContent = favs.has(currentSectionId) ? '★' : '☆';
  });

  $('#btnNextSec').addEventListener('click', () => {
    const idx = flatSections.findIndex((s) => s.id === currentSectionId);
    if (idx >= 0 && idx < flatSections.length - 1) openSection(flatSections[idx + 1].id);
    else { showView('home'); renderHome(); }
  });

  function renderFavoritos() {
    const favs = loadState().favs || [];
    const list = $('#favList');
    const empty = $('#favEmpty');
    if (!favs.length) {
      list.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');
    list.innerHTML = favs.map((id) => {
      const f = findSection(id);
      if (!f) return '';
      return `<button class="sec-btn" data-sec="${id}" type="button"><span>★ ${f.seccion.titulo}</span><span class="check">${f.bloque.num}</span></button>`;
    }).join('');
  }

  /* ----- CHULETA / ESQUEMAS ----- */
  function renderChuleta() {
    $('#chuletaList').innerHTML = EX.chuleta.map((c) => `
      <article class="chuleta-card">
        <h3>${c.titulo}</h3>
        <table>${c.rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>
      </article>`).join('');
  }

  function renderEsquemas(idx) {
    const tabs = $('#esquemaTabs');
    tabs.innerHTML = EX.esquemas.map((e, i) =>
      `<button class="btn${i === idx ? ' active' : ''}" type="button" data-esq="${i}">${e.titulo}</button>`
    ).join('');
    const e = EX.esquemas[idx];
    $('#esquemaBody').innerHTML = `<h3 style="margin-top:0">${e.titulo}</h3>${e.html}`;
  }
  $('#esquemaTabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-esq]');
    if (b) renderEsquemas(Number(b.dataset.esq));
  });

  /* ----- SRS FLASHCARDS ----- */
  let srsQueue = [];
  let srsPos = 0;
  let srsFlipped = false;

  function cardState(i) {
    const all = loadState().srs || {};
    return all[i] || { interval: 0, ef: 2.5, due: 0, reps: 0 };
  }
  function saveCardState(i, st) {
    const all = { ...(loadState().srs || {}), [i]: st };
    saveState({ srs: all });
  }
  function dueCardIndexes() {
    const now = Date.now();
    const out = [];
    for (let i = 0; i < DATA.flashcards.length; i++) {
      const st = cardState(i);
      if (!st.due || st.due <= now) out.push(i);
    }
    return out.length ? out : DATA.flashcards.map((_, i) => i);
  }
  function schedule(i, grade) {
    // grade: 0 mal, 1 bien, 2 facil — SM-2 lite
    let st = { ...cardState(i) };
    const day = 86400000;
    if (grade === 0) {
      st.reps = 0;
      st.interval = 0;
      st.due = Date.now() + 10 * 60 * 1000; // 10 min
      st.ef = Math.max(1.3, (st.ef || 2.5) - 0.2);
    } else {
      st.reps = (st.reps || 0) + 1;
      if (st.reps === 1) st.interval = 1;
      else if (st.reps === 2) st.interval = grade === 2 ? 4 : 3;
      else st.interval = Math.round(st.interval * (st.ef || 2.5));
      st.ef = Math.min(2.8, (st.ef || 2.5) + (grade === 2 ? 0.15 : 0.05));
      st.due = Date.now() + st.interval * day;
    }
    saveCardState(i, st);
  }

  function startSRS() {
    srsQueue = dueCardIndexes().sort(() => Math.random() - 0.5);
    srsPos = 0;
    srsFlipped = false;
    renderSRS();
    showView('flashcards');
  }
  function renderSRS() {
    if (!srsQueue.length) {
      $('#cardMeta').textContent = 'No hay cartas pendientes';
      $('#cardBody').textContent = '¡Al día! Vuelve más tarde o reinicia SRS en Ajustes.';
      $('#srsActions').classList.add('hidden');
      $('#srsFlipRow').classList.add('hidden');
      return;
    }
    if (srsPos >= srsQueue.length) {
      $('#cardMeta').textContent = 'Sesión completada';
      $('#cardLabel').textContent = 'Hecho';
      $('#cardBody').textContent = 'Buen trabajo. Sigue con el examen cronometrado.';
      $('#srsActions').classList.add('hidden');
      $('#srsFlipRow').classList.add('hidden');
      return;
    }
    const idx = srsQueue[srsPos];
    const c = DATA.flashcards[idx];
    $('#cardMeta').textContent = `${srsPos + 1} / ${srsQueue.length} pendientes · toca para girar`;
    $('#cardLabel').textContent = srsFlipped ? 'Respuesta' : 'Pregunta';
    $('#cardBody').textContent = srsFlipped ? c.dorso : c.frente;
    $('#srsActions').classList.toggle('hidden', !srsFlipped);
    $('#srsFlipRow').classList.toggle('hidden', srsFlipped);
  }
  function flipSRS() {
    if (srsPos >= srsQueue.length) return;
    srsFlipped = !srsFlipped;
    renderSRS();
  }
  $('#cardStage').addEventListener('click', flipSRS);
  $('#cardFlip').addEventListener('click', flipSRS);
  function gradeAndNext(g) {
    if (srsPos >= srsQueue.length) return;
    schedule(srsQueue[srsPos], g);
    srsPos += 1;
    srsFlipped = false;
    renderSRS();
    updateProgressUI();
  }
  $('#cardAgain').addEventListener('click', () => gradeAndNext(0));
  $('#cardGood').addEventListener('click', () => gradeAndNext(1));
  $('#cardEasy').addEventListener('click', () => gradeAndNext(2));

  /* ----- TEST (con explicación) ----- */
  let quiz = [], qIndex = 0, aciertos = 0, answered = false, reviewMode = false;
  let answersLog = [];

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startTest(onlyFails) {
    reviewMode = !!onlyFails;
    const fails = loadState().fails || [];
    quiz = onlyFails && fails.length
      ? fails.map((i) => DATA.test[i]).filter(Boolean)
      : shuffle(DATA.test);
    if (!quiz.length) quiz = shuffle(DATA.test);
    qIndex = 0; aciertos = 0; answered = false; answersLog = [];
    $('#testLive').classList.remove('hidden');
    $('#testResult').classList.add('hidden');
    renderQuestion();
    showView('test');
  }

  function renderQuestion() {
    const q = quiz[qIndex];
    answered = false;
    $('#testProgress').textContent = `${qIndex + 1} / ${quiz.length}`;
    $('#testScore').textContent = `Aciertos: ${aciertos}`;
    $('#qText').textContent = q.pregunta;
    $('#qExplain').classList.add('hidden');
    $('#btnNextQ').classList.add('hidden');
    $('#qOptions').innerHTML = q.opciones.map((op, i) =>
      `<button class="opcion" type="button" data-opt="${i}">${op}</button>`
    ).join('');
  }

  $('#qOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-opt]');
    if (!btn || answered) return;
    answered = true;
    const chosen = Number(btn.dataset.opt);
    const q = quiz[qIndex];
    const originalIndex = DATA.test.indexOf(q);
    $$('#qOptions .opcion').forEach((el) => {
      el.disabled = true;
      const i = Number(el.dataset.opt);
      if (i === q.correcta) el.classList.add('correct');
      if (i === chosen && chosen !== q.correcta) el.classList.add('wrong');
    });
    $('#qExplain').textContent = q.explicacion;
    $('#qExplain').classList.remove('hidden');
    $('#btnNextQ').classList.remove('hidden');
    let fails = [...(loadState().fails || [])];
    const ok = chosen === q.correcta;
    if (ok) {
      aciertos += 1;
      fails = fails.filter((i) => i !== originalIndex);
    } else if (originalIndex >= 0 && !fails.includes(originalIndex)) {
      fails.push(originalIndex);
    }
    answersLog.push({ q, ok, bloque: classifyQ(q) });
    saveState({ fails });
    $('#testScore').textContent = `Aciertos: ${aciertos}`;
  });

  $('#btnNextQ').addEventListener('click', () => {
    if (qIndex < quiz.length - 1) { qIndex += 1; renderQuestion(); }
    else finishTest();
  });

  function renderBlockStats(log, mount) {
    const labels = EX.testBloques.labels;
    const map = {};
    log.forEach((a) => {
      if (!map[a.bloque]) map[a.bloque] = { ok: 0, n: 0 };
      map[a.bloque].n += 1;
      if (a.ok) map[a.bloque].ok += 1;
    });
    mount.innerHTML = Object.keys(map).sort().map((k) => {
      const pct = Math.round((map[k].ok / map[k].n) * 100);
      return `<div class="block-stat"><span>${labels[k] || k}</span><span class="pct">${map[k].ok}/${map[k].n} · ${pct}%</span></div>`;
    }).join('');
  }

  function finishTest() {
    const pct = Math.round((aciertos / quiz.length) * 100);
    saveState({ lastScore: `${pct}%` });
    $('#testLive').classList.add('hidden');
    $('#testResult').classList.remove('hidden');
    $('#finalScore').textContent = `${pct}%`;
    $('#finalDetail').textContent = `${aciertos} de ${quiz.length} correctas${reviewMode ? ' (repaso fallos)' : ''}`;
    renderBlockStats(answersLog, $('#blockStats'));
    updateProgressUI();
  }
  $('#btnRetryTest').addEventListener('click', () => startTest(false));
  $('#btnReviewFails').addEventListener('click', () => startTest(true));

  /* ----- EXAMEN CRONOMETRADO ----- */
  let examQuiz = [], examIdx = 0, examOk = 0, examLog = [], examAnswers = [], examTimer = null, examLeft = 0;

  function resetExamUI() {
    stopExamTimer();
    $('#examSetup').classList.remove('hidden');
    $('#examLive').classList.add('hidden');
    $('#examResult').classList.add('hidden');
  }
  function stopExamTimer() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
  }
  function formatTime(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }
  function tickExam() {
    examLeft -= 1;
    const el = $('#examTimer');
    el.textContent = formatTime(Math.max(0, examLeft));
    el.classList.toggle('urgent', examLeft <= 60);
    if (examLeft <= 0) finishExam(true);
  }

  $('#btnStartExam').addEventListener('click', () => {
    examQuiz = shuffle(DATA.test).slice(0, Math.min(20, DATA.test.length));
    examIdx = 0; examOk = 0; examLog = []; examAnswers = new Array(examQuiz.length).fill(null);
    examLeft = 20 * 60;
    $('#examSetup').classList.add('hidden');
    $('#examResult').classList.add('hidden');
    $('#examLive').classList.remove('hidden');
    $('#examTimer').textContent = formatTime(examLeft);
    $('#examTimer').classList.remove('urgent');
    renderExamQ();
    stopExamTimer();
    examTimer = setInterval(tickExam, 1000);
  });

  function renderExamQ() {
    const q = examQuiz[examIdx];
    $('#examProgress').textContent = `${examIdx + 1} / ${examQuiz.length}`;
    $('#examQText').textContent = q.pregunta;
    const prev = examAnswers[examIdx];
    $('#examOptions').innerHTML = q.opciones.map((op, i) =>
      `<button class="opcion${prev === i ? ' correct' : ''}" type="button" data-eopt="${i}">${op}</button>`
    ).join('');
    $('#btnExamNext').textContent = examIdx === examQuiz.length - 1 ? 'Terminar' : 'Siguiente';
  }

  $('#examOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-eopt]');
    if (!btn) return;
    const chosen = Number(btn.dataset.eopt);
    examAnswers[examIdx] = chosen;
    $$('#examOptions .opcion').forEach((el) => {
      el.classList.toggle('correct', Number(el.dataset.eopt) === chosen);
    });
  });

  $('#btnExamNext').addEventListener('click', () => {
    if (examAnswers[examIdx] == null) {
      if (!confirm('No has marcado respuesta. ¿Continuar?')) return;
    }
    if (examIdx < examQuiz.length - 1) {
      examIdx += 1;
      renderExamQ();
    } else finishExam(false);
  });

  function finishExam(timeout) {
    stopExamTimer();
    examOk = 0;
    examLog = [];
    let fails = [...(loadState().fails || [])];
    examQuiz.forEach((q, i) => {
      const chosen = examAnswers[i];
      const ok = chosen === q.correcta;
      if (ok) examOk += 1;
      examLog.push({ q, ok, bloque: classifyQ(q) });
      const oi = DATA.test.indexOf(q);
      if (!ok && oi >= 0 && !fails.includes(oi)) fails.push(oi);
      if (ok) fails = fails.filter((x) => x !== oi);
    });
    const pct = Math.round((examOk / examQuiz.length) * 100);
    saveState({ fails, lastScore: `Examen ${pct}%` });
    $('#examLive').classList.add('hidden');
    $('#examResult').classList.remove('hidden');
    $('#examFinalScore').textContent = `${pct}%`;
    $('#examFinalDetail').textContent = `${examOk}/${examQuiz.length} aciertos${timeout ? ' · tiempo agotado' : ''} · tiempo restante ${formatTime(Math.max(0, examLeft))}`;
    renderBlockStats(examLog, $('#examBlockStats'));
    updateProgressUI();
  }
  $('#btnExamAgain').addEventListener('click', resetExamUI);

  /* ----- SETTINGS ----- */
  $('#btnFontUp').addEventListener('click', () => {
    const cur = loadState().font || 'sm';
    const next = cur === 'sm' ? 'lg' : 'xl';
    saveState({ font: next });
    applyPrefs();
  });
  $('#btnFontDown').addEventListener('click', () => {
    const cur = loadState().font || 'sm';
    const next = cur === 'xl' ? 'lg' : 'sm';
    saveState({ font: next });
    applyPrefs();
  });
  $('#btnReadMode').addEventListener('click', () => {
    saveState({ readMode: !loadState().readMode });
    applyPrefs();
  });
  $('#btnSavePin').addEventListener('click', () => {
    const v = ($('#newPin').value || '').trim();
    if (!/^\d{4}$/.test(v)) {
      $('#pinSaved').textContent = 'El PIN debe tener 4 dígitos.';
      $('#pinSaved').style.color = 'var(--bad)';
      $('#pinSaved').classList.remove('hidden');
      return;
    }
    saveState({ pin: v });
    $('#newPin').value = '';
    $('#pinSaved').textContent = 'PIN actualizado.';
    $('#pinSaved').style.color = 'var(--ok)';
    $('#pinSaved').classList.remove('hidden');
  });
  $('#btnResetProgress').addEventListener('click', () => {
    if (!confirm('¿Reiniciar progreso, fallos, favoritos y SRS?')) return;
    const pin = getPin();
    const font = loadState().font;
    const readMode = loadState().readMode;
    localStorage.setItem(STORE_KEY, JSON.stringify({ pin, font, readMode }));
    updateProgressUI();
    renderHome();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
