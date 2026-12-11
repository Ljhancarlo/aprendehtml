(() => {
  const DATA = window.HTML_DATA;
  const STATE_KEY = 'html_academy_progress_v1';
  let state = { xp: 0, streak: 0, doneChallenges: [] };

  try {
    const saved = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
    if (saved) state = { ...state, ...saved };
  } catch {}

  function saveState() {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
    document.getElementById('xp-display').textContent = `⭐ ${state.xp} XP`;
    document.getElementById('streak-display').textContent = `🔥 Racha: ${state.streak}`;
    document.getElementById('challenge-progress').textContent =
      `Retos completados: ${state.doneChallenges.length} / ${DATA.challenges.length}`;
  }

  function addXp(points) {
    state.xp += points;
    state.streak += 1;
    saveState();
  }

  function resetStreak() {
    state.streak = 0;
    saveState();
  }

  // ==================== NAVEGACIÓN DE PESTAÑAS ====================
  const navBtns = document.querySelectorAll('.nav-btn');
  function switchTab(tabName) {
    navBtns.forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
  }
  navBtns.forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  // ==================== 1. TEORÍA PRÁCTICA ====================
  const lessonsContainer = document.getElementById('lessons-container');
  let lessonFilter = 'TODOS';

  function renderLessons() {
    const list =
      lessonFilter === 'TODOS' ? DATA.lessons : DATA.lessons.filter((l) => l.level === lessonFilter);
    lessonsContainer.innerHTML = '';
    list.forEach((l) => {
      const card = document.createElement('article');
      card.className = 'lesson-card';
      card.innerHTML = `
        <div class="lesson-meta">
          <span class="level-tag">${l.level}</span>
          <button type="button" class="btn btn-sm btn-primary try-btn">Probar en Laboratorio →</button>
        </div>
        <h3>${l.title}</h3>
        <p>${l.summary}</p>
        <ul class="lesson-points">${l.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
        <pre class="code-box">${escapeHtml(l.code)}</pre>
      `;
      card.querySelector('.try-btn').addEventListener('click', () => openInLab(l.code, `Práctica: ${l.title}`));
      lessonsContainer.appendChild(card);
    });
  }

  document.querySelectorAll('#lesson-level-filters .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#lesson-level-filters .pill').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      lessonFilter = btn.dataset.level;
      renderLessons();
    });
  });

  // ==================== 2. LABORATORIO EN VIVO Y RETOS ====================
  const editor = document.getElementById('html-editor');
  const preview = document.getElementById('html-preview');
  const challengesList = document.getElementById('challenges-list');
  const challengeFeedback = document.getElementById('challenge-feedback');
  let activeChallenge = DATA.challenges[0];

  function updatePreview() {
    const html = editor.value;
    preview.srcdoc = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
      body{font-family:system-ui,sans-serif;padding:16px;color:#0f172a;line-height:1.5}
      table{border-collapse:collapse} th,td{padding:6px 10px}
    </style></head><body>${html}</body></html>`;
  }

  function renderChallengesBar() {
    challengesList.innerHTML = '';
    DATA.challenges.forEach((c) => {
      const done = state.doneChallenges.includes(c.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `challenge-chip ${activeChallenge?.id === c.id ? 'active' : ''} ${done ? 'done' : ''}`;
      btn.textContent = `${done ? '✔ ' : ''}${c.title.split(':')[0]}`;
      btn.addEventListener('click', () => selectChallenge(c));
      challengesList.appendChild(btn);
    });
  }

  function selectChallenge(c) {
    activeChallenge = c;
    document.getElementById('challenge-title').textContent = c.title;
    document.getElementById('challenge-desc').textContent = c.desc;
    editor.value = c.starter;
    challengeFeedback.className = 'feedback-box hidden';
    updatePreview();
    renderChallengesBar();
  }

  function openInLab(code, title) {
    activeChallenge = null;
    document.getElementById('challenge-title').textContent = title || 'Modo Libre';
    document.getElementById('challenge-desc').textContent = 'Modifica el código libremente y observa los cambios al instante.';
    editor.value = code;
    challengeFeedback.className = 'feedback-box hidden';
    updatePreview();
    renderChallengesBar();
    switchTab('laboratorio');
  }

  editor.addEventListener('input', updatePreview);

  document.getElementById('btn-reset-code').addEventListener('click', () => {
    editor.value = activeChallenge ? activeChallenge.starter : '<h1>Hola HTML5</h1>\n<p>Empieza a escribir...</p>';
    updatePreview();
  });

  document.getElementById('btn-copy-code').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(editor.value);
      showFeedback(challengeFeedback, 'info', 'Código copiado al portapapeles.');
    } catch {
      showFeedback(challengeFeedback, 'info', 'Selecciona el texto y pulsa Ctrl+C.');
    }
  });

  document.getElementById('btn-hint').addEventListener('click', () => {
    if (!activeChallenge) {
      showFeedback(challengeFeedback, 'info', 'Selecciona un Reto (Reto 1 al 8) arriba para recibir una pista.');
      return;
    }
    showFeedback(challengeFeedback, 'info', `💡 Pista: ${activeChallenge.hint}`);
  });

  document.getElementById('btn-verify').addEventListener('click', () => {
    if (!activeChallenge) {
      showFeedback(challengeFeedback, 'info', 'Estás en modo libre. Elige un reto arriba para verificarlo.');
      return;
    }
    const parser = new DOMParser();
    const doc = parser.parseFromString(editor.value, 'text/html');
    if (activeChallenge.check(doc)) {
      const firstTime = !state.doneChallenges.includes(activeChallenge.id);
      if (firstTime) {
        state.doneChallenges.push(activeChallenge.id);
        addXp(25);
      } else {
        saveState();
      }
      renderChallengesBar();
      showFeedback(
        challengeFeedback,
        'ok',
        firstTime ? '🎉 ¡Reto superado! Ganaste +25 XP.' : '✔ ¡Excelente! Este reto ya está completado.',
      );
    } else {
      resetStreak();
      showFeedback(
        challengeFeedback,
        'err',
        `Aún falta algo para cumplir el reto. Revisa el objetivo o pulsa "Pista".`,
      );
    }
  });

  // ==================== 3. DICCIONARIO BUSCADOR ====================
  const dictSearch = document.getElementById('dict-search');
  const dictCats = document.getElementById('dict-category-filters');
  const dictResults = document.getElementById('dict-results');
  const dictCount = document.getElementById('dict-count');
  let activeCat = 'Todas';

  const categories = ['Todas', ...new Set(DATA.dictionary.map((d) => d.cat))];
  categories.forEach((cat) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${cat === 'Todas' ? 'active' : ''}`;
    b.textContent = cat;
    b.addEventListener('click', () => {
      activeCat = cat;
      dictCats.querySelectorAll('.pill').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      renderDictionary();
    });
    dictCats.appendChild(b);
  });

  function renderDictionary() {
    const q = dictSearch.value.trim().toLowerCase();
    const filtered = DATA.dictionary.filter((item) => {
      if (activeCat !== 'Todas' && item.cat !== activeCat) return false;
      if (!q) return true;
      const haystack = `${item.tag} ${item.cat} ${item.what} ${item.use} ${item.keywords}`.toLowerCase();
      return haystack.includes(q);
    });
    dictCount.textContent = `${filtered.length} resultado${filtered.length === 1 ? '' : 's'}`;
    dictResults.innerHTML = '';

    if (!filtered.length) {
      dictResults.innerHTML = '<div class="feedback-box info">No se encontró esa etiqueta o término. Prueba con "imagen", "tabla", "enlace", "form" o "titulo".</div>';
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'dict-card';
      card.innerHTML = `
        <div class="dict-top">
          <span class="dict-tag">${escapeHtml(item.tag)}</span>
          <span class="dict-cat">${item.cat}</span>
        </div>
        <p><span class="dict-label">¿Qué es?</span> ${escapeHtml(item.what)}</p>
        <p><span class="dict-label">¿Para qué sirve?</span> ${escapeHtml(item.use)}</p>
        <pre class="code-box">${escapeHtml(item.example)}</pre>
        <div style="display:flex;justify-content:flex-end;margin-top:auto">
          <button type="button" class="btn btn-sm btn-outline try-dict">Probar en Laboratorio</button>
        </div>
      `;
      card.querySelector('.try-dict').addEventListener('click', () => openInLab(item.example, `Ejemplo: ${item.tag}`));
      dictResults.appendChild(card);
    });
  }
  dictSearch.addEventListener('input', renderDictionary);

  // ==================== 4. JUEGOS INTERACTIVOS ====================
  document.querySelectorAll('#game-selector .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#game-selector .pill').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      const g = btn.dataset.game;
      ['quiz', 'fill', 'match'].forEach((id) => {
        document.getElementById(`game-${id}`).classList.toggle('hidden', id !== g);
      });
    });
  });

  // Juego 1: Quiz Relámpago
  let quizIdx = 0;
  let quizScore = 0;
  function renderQuiz() {
    const item = DATA.quiz[quizIdx % DATA.quiz.length];
    document.getElementById('quiz-counter').textContent = `Pregunta ${(quizIdx % DATA.quiz.length) + 1} de ${DATA.quiz.length}`;
    document.getElementById('quiz-score').textContent = `Aciertos: ${quizScore}`;
    document.getElementById('quiz-question').textContent = item.q;
    const optsBox = document.getElementById('quiz-options');
    const fb = document.getElementById('quiz-feedback');
    fb.className = 'feedback-box hidden';
    optsBox.innerHTML = '';

    item.opts.forEach((txt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = txt;
      btn.addEventListener('click', () => {
        optsBox.querySelectorAll('button').forEach((b, j) => {
          b.disabled = true;
          if (j === item.ans) b.classList.add('correct');
        });
        if (idx === item.ans) {
          quizScore += 1;
          addXp(10);
          showFeedback(fb, 'ok', `✔ ¡Correcto! (+10 XP) ${item.exp}`);
        } else {
          btn.classList.add('wrong');
          resetStreak();
          showFeedback(fb, 'err', `✕ Incorrecto. ${item.exp}`);
        }
        document.getElementById('quiz-score').textContent = `Aciertos: ${quizScore}`;
      });
      optsBox.appendChild(btn);
    });
  }
  document.getElementById('btn-next-quiz').addEventListener('click', () => {
    quizIdx += 1;
    renderQuiz();
  });

  // Juego 2: Completa la Etiqueta
  let fillIdx = 0;
  let fillScore = 0;
  function renderFill() {
    const item = DATA.fillGames[fillIdx % DATA.fillGames.length];
    document.getElementById('fill-counter').textContent = `Desafío ${(fillIdx % DATA.fillGames.length) + 1} de ${DATA.fillGames.length}`;
    document.getElementById('fill-score').textContent = `Superados: ${fillScore}`;
    document.getElementById('fill-prompt').textContent = item.prompt;
    document.getElementById('fill-code').textContent = item.template;
    document.getElementById('fill-answer').value = '';
    document.getElementById('fill-feedback').className = 'feedback-box hidden';
  }
  document.getElementById('btn-check-fill').addEventListener('click', () => {
    const item = DATA.fillGames[fillIdx % DATA.fillGames.length];
    const val = document.getElementById('fill-answer').value.trim().toLowerCase().replace(/[<>\/]/g, '');
    const fb = document.getElementById('fill-feedback');
    if (item.answers.includes(val)) {
      fillScore += 1;
      addXp(15);
      showFeedback(fb, 'ok', `🎉 ¡Exacto! (+15 XP) ${item.exp}`);
      document.getElementById('fill-score').textContent = `Superados: ${fillScore}`;
    } else {
      resetStreak();
      showFeedback(fb, 'err', `Casi... intenta de nuevo (sin símbolos < >). Pista: ${item.exp}`);
    }
  });
  document.getElementById('fill-answer').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('btn-check-fill').click();
  });
  document.getElementById('btn-next-fill').addEventListener('click', () => {
    fillIdx += 1;
    renderFill();
  });

  // Juego 3: Emparejar Etiqueta <-> Función
  let matchSelection = null;
  let matchedCount = 0;
  function renderMatch() {
    matchedCount = 0;
    matchSelection = null;
    const round = [...DATA.matchPairs].sort(() => Math.random() - 0.5).slice(0, 6);
    const leftItems = [...round].sort(() => Math.random() - 0.5);
    const rightItems = [...round].sort(() => Math.random() - 0.5);

    const leftCol = document.getElementById('match-left');
    const rightCol = document.getElementById('match-right');
    const fb = document.getElementById('match-feedback');
    fb.className = 'feedback-box hidden';
    document.getElementById('match-status').textContent = `Pares: 0 / ${round.length}`;
    leftCol.innerHTML = '';
    rightCol.innerHTML = '';

    leftItems.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-item';
      btn.style.fontFamily = 'Consolas, monospace';
      btn.textContent = p.left;
      btn.dataset.key = p.left;
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched')) return;
        leftCol.querySelectorAll('.match-item').forEach((x) => x.classList.remove('selected'));
        btn.classList.add('selected');
        matchSelection = { key: p.left, btn };
      });
      leftCol.appendChild(btn);
    });

    rightItems.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-item';
      btn.textContent = p.right;
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched') || !matchSelection) return;
        if (matchSelection.key === p.left) {
          matchSelection.btn.classList.remove('selected');
          matchSelection.btn.classList.add('matched');
          btn.classList.add('matched');
          matchSelection = null;
          matchedCount += 1;
          addXp(10);
          document.getElementById('match-status').textContent = `Pares: ${matchedCount} / ${round.length}`;
          if (matchedCount === round.length) {
            showFeedback(fb, 'ok', '🏆 ¡Ronda perfecta! Emparejaste las 6 etiquetas HTML (+60 XP).');
          }
        } else {
          resetStreak();
          showFeedback(fb, 'err', `✕ "${matchSelection.key}" no corresponde a esa descripción. Intenta otra.`);
        }
      });
      rightCol.appendChild(btn);
    });
  }
  document.getElementById('btn-reset-match').addEventListener('click', renderMatch);

  // Utilidades
  function showFeedback(el, type, text) {
    el.className = `feedback-box ${type}`;
    el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Inicializar todo
  saveState();
  renderLessons();
  selectChallenge(DATA.challenges[0]);
  renderDictionary();
  renderQuiz();
  renderFill();
  renderMatch();
})();
