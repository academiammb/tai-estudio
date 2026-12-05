(() => {
  const DATA = window.TAI_TEMA1;
  const STORE_KEY = 'tai_tema1_v1';
  const DEFAULT_PIN = '1978';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveState(patch) {
    const next = { ...loadState(), ...patch };
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
    return next;
  }

  function getPin() {
    return loadState().pin || DEFAULT_PIN;
  }

  function allSectionIds() {
    return DATA.bloques.flatMap((b) => b.secciones.map((s) => s.id));
  }

  function progressPct() {
    const done = new Set(loadState().done || []);
    const ids = allSectionIds();
    if (!ids.length) return 0;
    return Math.round((ids.filter((id) => done.has(id)).length / ids.length) * 100);
  }

  function updateProgressUI() {
    const pct = progressPct();
    const pill = $('#progressPill');
    if (pill) pill.textContent = `${pct}% estudiado`;
    const sp = $('#settingsProgress');
    if (sp) {
      const done = (loadState().done || []).length;
      const fails = (loadState().fails || []).length;
      sp.textContent = `${done} / ${allSectionIds().length} secciones · ${fails} fallos guardados · último test: ${loadState().lastScore ?? '—'}`;
    }
  }

  /* ---------- PIN ---------- */
  let pinBuffer = '';
  function renderPinDots() {
    $$('#pinDots .pin-dot').forEach((d, i) => d.classList.toggle('on', i < pinBuffer.length));
  }

  function unlockApp() {
    $('#pinScreen').classList.add('hidden');
    $('#app').classList.remove('hidden');
    renderHome();
    updateProgressUI();
  }

  function checkPin() {
    if (pinBuffer === getPin()) {
      $('#pinError').textContent = '';
      unlockApp();
      return;
    }
    $('#pinError').textContent = 'PIN incorrecto';
    pinBuffer = '';
    renderPinDots();
  }

  $('#pinPad').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-k]');
    if (!btn) return;
    const k = btn.dataset.k;
    if (k === 'clear') {
      pinBuffer = '';
      $('#pinError').textContent = '';
      renderPinDots();
      return;
    }
    if (k === 'ok') {
      checkPin();
      return;
    }
    if (pinBuffer.length >= 4) return;
    pinBuffer += k;
    renderPinDots();
    if (pinBuffer.length === 4) checkPin();
  });

  /* ---------- NAV ---------- */
  let currentSectionId = null;
  let flatSections = [];

  function showView(name) {
    ['home', 'reader', 'flashcards', 'test', 'video', 'settings'].forEach((v) => {
      const el = $(`#view-${v}`);
      if (el) el.classList.toggle('hidden', v !== name);
    });
    if (name === 'video') {
      // nothing
    }
    if (name !== 'video') {
      const vid = $('#temaVideo');
      if (vid && !vid.paused) vid.pause();
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function renderHome() {
    $('#heroTitle').textContent = DATA.meta.titulo.replace(/^Tema 1 — /, '');
    $('#heroSub').textContent = DATA.meta.enunciado;
    const done = new Set(loadState().done || []);
    const list = $('#bloqueList');
    list.innerHTML = DATA.bloques.map((b) => {
      const secs = b.secciones.map((s) => {
        const isDone = done.has(s.id);
        return `<button class="sec-btn${isDone ? ' done' : ''}" data-sec="${s.id}" type="button">
          <span>${s.titulo}</span>
          <span class="check">${isDone ? '✓' : ''}</span>
        </button>`;
      }).join('');
      return `<article class="bloque-card">
        <header>
          <div class="bloque-num">${b.num}</div>
          <div>
            <h3>${b.titulo}</h3>
            <p>${b.resumen}</p>
          </div>
        </header>
        <div class="sec-list">${secs}</div>
      </article>`;
    }).join('');

    flatSections = DATA.bloques.flatMap((b) => b.secciones);
  }

  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      const view = go.dataset.go;
      if (view === 'flashcards') startFlashcards();
      if (view === 'test') startTest(false);
      if (view === 'video') showView('video');
      if (view === 'settings') {
        updateProgressUI();
        showView('settings');
      }
      return;
    }

    const back = e.target.closest('[data-back]');
    if (back) {
      showView('home');
      renderHome();
      updateProgressUI();
      return;
    }

    const sec = e.target.closest('[data-sec]');
    if (sec) openSection(sec.dataset.sec);
  });

  function findSection(id) {
    for (const b of DATA.bloques) {
      const s = b.secciones.find((x) => x.id === id);
      if (s) return { bloque: b, seccion: s };
    }
    return null;
  }

  function openSection(id) {
    const found = findSection(id);
    if (!found) return;
    currentSectionId = id;
    $('#readerTitle').textContent = found.seccion.titulo;
    $('#readerBody').innerHTML = `<h3>${found.seccion.titulo}</h3>${found.seccion.html}`;
    const done = new Set(loadState().done || []);
    $('#btnMarkDone').textContent = done.has(id) ? '✓ Estudiada' : 'Marcar estudiada';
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

  $('#btnNextSec').addEventListener('click', () => {
    const idx = flatSections.findIndex((s) => s.id === currentSectionId);
    if (idx >= 0 && idx < flatSections.length - 1) {
      openSection(flatSections[idx + 1].id);
    } else {
      showView('home');
      renderHome();
    }
  });

  /* ---------- FLASHCARDS ---------- */
  let cardIndex = 0;
  let cardFlipped = false;

  function startFlashcards() {
    cardIndex = 0;
    cardFlipped = false;
    renderCard();
    showView('flashcards');
  }

  function renderCard() {
    const cards = DATA.flashcards;
    const c = cards[cardIndex];
    $('#cardMeta').textContent = `${cardIndex + 1} / ${cards.length} · toca la carta para girar`;
    $('#cardLabel').textContent = cardFlipped ? 'Respuesta' : 'Pregunta';
    $('#cardBody').textContent = cardFlipped ? c.dorso : c.frente;
  }

  function flipCard() {
    cardFlipped = !cardFlipped;
    renderCard();
  }

  $('#cardStage').addEventListener('click', flipCard);
  $('#cardStage').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipCard();
    }
  });
  $('#cardFlip').addEventListener('click', flipCard);
  $('#cardPrev').addEventListener('click', () => {
    cardIndex = (cardIndex - 1 + DATA.flashcards.length) % DATA.flashcards.length;
    cardFlipped = false;
    renderCard();
  });
  $('#cardNext').addEventListener('click', () => {
    cardIndex = (cardIndex + 1) % DATA.flashcards.length;
    cardFlipped = false;
    renderCard();
  });

  /* ---------- TEST ---------- */
  let quiz = [];
  let qIndex = 0;
  let aciertos = 0;
  let answered = false;
  let reviewMode = false;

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
    if (onlyFails && fails.length) {
      quiz = fails.map((f) => DATA.test[f]).filter(Boolean);
    } else {
      quiz = shuffle(DATA.test);
    }
    if (!quiz.length) quiz = shuffle(DATA.test);
    qIndex = 0;
    aciertos = 0;
    answered = false;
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
    const box = $('#qOptions');
    box.innerHTML = q.opciones.map((op, i) =>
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
    if (chosen === q.correcta) {
      aciertos += 1;
      fails = fails.filter((i) => i !== originalIndex);
    } else if (originalIndex >= 0 && !fails.includes(originalIndex)) {
      fails.push(originalIndex);
    }
    saveState({ fails });
    $('#testScore').textContent = `Aciertos: ${aciertos}`;
  });

  $('#btnNextQ').addEventListener('click', () => {
    if (qIndex < quiz.length - 1) {
      qIndex += 1;
      renderQuestion();
    } else {
      finishTest();
    }
  });

  function finishTest() {
    const pct = Math.round((aciertos / quiz.length) * 100);
    saveState({ lastScore: `${pct}%` });
    $('#testLive').classList.add('hidden');
    $('#testResult').classList.remove('hidden');
    $('#finalScore').textContent = `${pct}%`;
    $('#finalDetail').textContent = `${aciertos} de ${quiz.length} correctas${reviewMode ? ' (repaso de fallos)' : ''}`;
    updateProgressUI();
  }

  $('#btnRetryTest').addEventListener('click', () => startTest(false));
  $('#btnReviewFails').addEventListener('click', () => startTest(true));

  /* ---------- SETTINGS ---------- */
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
    if (!confirm('¿Reiniciar secciones estudiadas, fallos y última nota?')) return;
    const pin = getPin();
    localStorage.setItem(STORE_KEY, JSON.stringify({ pin }));
    updateProgressUI();
    renderHome();
  });

  /* ---------- SW ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
