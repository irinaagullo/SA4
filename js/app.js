const STORAGE_KEY = "sa4_irina_genially_state_v1";

const state = {
  student: null,
  mode: "matching",
  score: 0,
  attempts: 0,
  corrects: 0,
  matchSelectedTerm: null,
  matchSelectedDef: null,
  matchedIds: [],
  hangmanIndex: 0,
  hangmanGuessed: [],
  hangmanMistakes: 0,
  pasapalabraIndex: 0,
  pasapalabraStatus: {},
  quizIndex: 0,
  quizAnswered: false
};

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    Object.assign(state, parsed);
  } catch (e) {
    console.warn("No se pudo cargar el estado previo", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const el = document.getElementById("footer-sync-status");
    if (el) el.textContent = `Progreso guardado · ${new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;
  } catch (e) {
    console.warn("No se pudo guardar el estado", e);
  }
}

function recordAttempt(isCorrect, points = 10) {
  state.attempts += 1;
  if (isCorrect) {
    state.corrects += 1;
    state.score += points;
  }
  updateHUD();
  saveState();
}

function updateHUD() {
  document.getElementById("hud-score").textContent = state.score;
  const acc = state.attempts === 0 ? 100 : Math.round((state.corrects / state.attempts) * 100);
  document.getElementById("hud-accuracy").textContent = `${acc}%`;
  const studentLabel = state.student
    ? `${state.student.name} (${state.student.group})`
    : "Alumnado";
  document.getElementById("hud-student").textContent = studentLabel;
}

function setBanner(tag, title, desc) {
  document.getElementById("activity-tag").textContent = tag;
  document.getElementById("activity-title").textContent = title;
  document.getElementById("activity-desc").textContent = desc;
}

function renderMode() {
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === state.mode);
  });

  const mount = document.getElementById("game-mount");
  if (state.mode === "matching") {
    setBanner(
      "MODO EMPAREJAR",
      "Conecta cada concepto con su explicación",
      "Haz clic en un concepto de la izquierda y luego en su definición correspondiente a la derecha."
    );
    renderMatching(mount);
  } else if (state.mode === "hangman") {
    setBanner(
      "MODO AHORCADO",
      "Descubre el término clave de la SA4",
      "Lee la pista geográfica y selecciona letras en el teclado interactivo."
    );
    renderHangman(mount);
  } else if (state.mode === "pasapalabra") {
    setBanner(
      "MODO PASAPALABRA",
      "El rosco de La humanidad y el medio",
      "Responde a cada definición o pasa palabra para volver a ella en la siguiente vuelta."
    );
    renderPasapalabra(mount);
  } else if (state.mode === "quiz") {
    setBanner(
      "QUIZ DE REPASO",
      "Pon a prueba lo aprendido en clase",
      "Elige la respuesta correcta y revisa la explicación clave de cada pregunta."
    );
    renderQuiz(mount);
  }
}

function renderMatching(mount) {
  const items = SA4_DATA.matching;
  const shuffledDefs = [...items].sort((a, b) => a.id.localeCompare(b.id));

  mount.innerHTML = `
    <div class="match-grid">
      <div class="match-col">
        <h3>Conceptos</h3>
        <div class="card-stack" id="match-terms"></div>
      </div>
      <div class="match-col">
        <h3>Explicaciones</h3>
        <div class="card-stack" id="match-defs"></div>
      </div>
    </div>
    <div id="match-feedback" class="feedback-banner" style="display:none;"></div>
  `;

  const termsCol = document.getElementById("match-terms");
  const defsCol = document.getElementById("match-defs");

  items.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-card";
    if (state.matchedIds.includes(item.id)) btn.classList.add("matched");
    if (state.matchSelectedTerm === item.id) btn.classList.add("selected");
    btn.textContent = item.term;
    btn.disabled = state.matchedIds.includes(item.id);
    btn.addEventListener("click", () => {
      state.matchSelectedTerm = state.matchSelectedTerm === item.id ? null : item.id;
      checkMatchPair();
    });
    termsCol.appendChild(btn);
  });

  shuffledDefs.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-card definition-card";
    if (state.matchedIds.includes(item.id)) btn.classList.add("matched");
    if (state.matchSelectedDef === item.id) btn.classList.add("selected");
    btn.textContent = item.def;
    btn.disabled = state.matchedIds.includes(item.id);
    btn.addEventListener("click", () => {
      state.matchSelectedDef = state.matchSelectedDef === item.id ? null : item.id;
      checkMatchPair();
    });
    defsCol.appendChild(btn);
  });

  if (state.matchedIds.length === items.length) {
    const fb = document.getElementById("match-feedback");
    fb.style.display = "block";
    fb.className = "feedback-banner ok";
    fb.textContent = "¡Has emparejado todos los conceptos de la SA4! Puedes reiniciar o cambiar de modo.";
  }
}

function checkMatchPair() {
  if (!state.matchSelectedTerm || !state.matchSelectedDef) {
    renderMatching(document.getElementById("game-mount"));
    return;
  }

  const termId = state.matchSelectedTerm;
  const defId = state.matchSelectedDef;
  const fb = document.getElementById("match-feedback");

  if (termId === defId) {
    state.matchedIds.push(termId);
    recordAttempt(true, 15);
    state.matchSelectedTerm = null;
    state.matchSelectedDef = null;
    renderMatching(document.getElementById("game-mount"));
    const nextFb = document.getElementById("match-feedback");
    if (nextFb) {
      nextFb.style.display = "block";
      nextFb.className = "feedback-banner ok";
      nextFb.textContent = "¡Pareja correcta! +15 puntos.";
    }
  } else {
    recordAttempt(false, 0);
    state.matchSelectedTerm = null;
    state.matchSelectedDef = null;
    renderMatching(document.getElementById("game-mount"));
    if (fb) {
      fb.style.display = "block";
      fb.className = "feedback-banner err";
      fb.textContent = "Esas tarjetas no corresponden entre sí. Vuelve a intentarlo.";
    }
  }
}

function renderHangman(mount) {
  const current = SA4_DATA.hangman[state.hangmanIndex % SA4_DATA.hangman.length];
  const maxMistakes = 6;
  const letters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
  const wordChars = current.word.split("");
  const won = wordChars.every((ch) => ch === " " || state.hangmanGuessed.includes(ch));
  const lost = state.hangmanMistakes >= maxMistakes;

  mount.innerHTML = `
    <div class="hangman-layout">
      <div>
        <div class="clue-box">
          <small>Palabra ${state.hangmanIndex + 1} de ${SA4_DATA.hangman.length} · Fallos: ${state.hangmanMistakes}/${maxMistakes}</small>
          <p>${current.clue}</p>
        </div>
        <div class="word-slots" id="hangman-slots"></div>
        ${won || lost ? `
          <div class="feedback-banner ${won ? "ok" : "err"}">
            ${won ? `¡Enhorabuena! Has resuelto <strong>${current.word}</strong>.` : `Se han agotado los intentos. La palabra era <strong>${current.word}</strong>.`}
          </div>
          <button type="button" id="btn-next-hangman" class="btn-primary" style="margin-top:14px;">Siguiente palabra</button>
        ` : ""}
      </div>
      <div>
        <div class="keyboard-grid" id="hangman-keyboard"></div>
      </div>
    </div>
  `;

  const slotsEl = document.getElementById("hangman-slots");
  wordChars.forEach((ch) => {
    const div = document.createElement("div");
    if (ch === " ") {
      div.className = "letter-slot space-slot";
    } else {
      const show = state.hangmanGuessed.includes(ch) || lost;
      div.className = `letter-slot ${show ? "revealed" : ""}`;
      div.textContent = show ? ch : "";
    }
    slotsEl.appendChild(div);
  });

  const kbEl = document.getElementById("hangman-keyboard");
  letters.forEach((ltr) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "key-btn";
    btn.textContent = ltr;
    const used = state.hangmanGuessed.includes(ltr);
    const isHit = used && wordChars.includes(ltr);
    const isMiss = used && !wordChars.includes(ltr);
    if (isHit) btn.classList.add("hit");
    if (isMiss) btn.classList.add("miss");
    btn.disabled = used || won || lost;
    btn.addEventListener("click", () => {
      state.hangmanGuessed.push(ltr);
      if (wordChars.includes(ltr)) {
        recordAttempt(true, 5);
      } else {
        state.hangmanMistakes += 1;
        recordAttempt(false, 0);
      }
      renderHangman(mount);
    });
    kbEl.appendChild(btn);
  });

  const nextBtn = document.getElementById("btn-next-hangman");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      state.hangmanIndex = (state.hangmanIndex + 1) % SA4_DATA.hangman.length;
      state.hangmanGuessed = [];
      state.hangmanMistakes = 0;
      saveState();
      renderHangman(mount);
    });
  }
}

function renderPasapalabra(mount) {
  const rosco = SA4_DATA.pasapalabra;
  const item = rosco[state.pasapalabraIndex % rosco.length];

  mount.innerHTML = `
    <div class="rosco-strip" id="rosco-strip"></div>
    <div class="clue-box">
      <small>Letra ${item.letter}</small>
      <p>${item.clue}</p>
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap; max-width:560px;">
      <input id="pasapalabra-input" type="text" class="text-answer-input" placeholder="Escribe el término aquí..." autocomplete="off" />
      <button type="button" id="btn-check-rosco" class="btn-primary">Comprobar</button>
      <button type="button" id="btn-pass-rosco" class="btn-secondary">Pasapalabra</button>
    </div>
    <div id="rosco-feedback" class="feedback-banner" style="display:none;"></div>
  `;

  const strip = document.getElementById("rosco-strip");
  rosco.forEach((entry, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "rosco-letter";
    if (idx === state.pasapalabraIndex) dot.classList.add("current");
    const st = state.pasapalabraStatus[entry.letter];
    if (st) dot.classList.add(st);
    dot.textContent = entry.letter;
    dot.addEventListener("click", () => {
      state.pasapalabraIndex = idx;
      renderPasapalabra(mount);
    });
    strip.appendChild(dot);
  });

  const input = document.getElementById("pasapalabra-input");
  const fb = document.getElementById("rosco-feedback");

  const advanceNext = () => {
    for (let offset = 1; offset <= rosco.length; offset++) {
      const nextIdx = (state.pasapalabraIndex + offset) % rosco.length;
      const st = state.pasapalabraStatus[rosco[nextIdx].letter];
      if (st !== "correct" && st !== "incorrect") {
        state.pasapalabraIndex = nextIdx;
        return;
      }
    }
    state.pasapalabraIndex = (state.pasapalabraIndex + 1) % rosco.length;
  };

  document.getElementById("btn-check-rosco").addEventListener("click", () => {
    const guess = input.value.trim().toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const target = item.term.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    if (!guess) return;
    if (guess === target) {
      state.pasapalabraStatus[item.letter] = "correct";
      recordAttempt(true, 15);
      fb.style.display = "block";
      fb.className = "feedback-banner ok";
      fb.textContent = `¡Correcto! Era ${item.term}.`;
    } else {
      state.pasapalabraStatus[item.letter] = "incorrect";
      recordAttempt(false, 0);
      fb.style.display = "block";
      fb.className = "feedback-banner err";
      fb.textContent = `No coincide. La respuesta era ${item.term}.`;
    }
    advanceNext();
    setTimeout(() => renderPasapalabra(mount), 950);
  });

  document.getElementById("btn-pass-rosco").addEventListener("click", () => {
    if (!state.pasapalabraStatus[item.letter]) {
      state.pasapalabraStatus[item.letter] = "skipped";
    }
    advanceNext();
    saveState();
    renderPasapalabra(mount);
  });
}

function renderQuiz(mount) {
  const qItem = SA4_DATA.quiz[state.quizIndex % SA4_DATA.quiz.length];

  mount.innerHTML = `
    <div class="clue-box">
      <small>Pregunta ${state.quizIndex + 1} de ${SA4_DATA.quiz.length}</small>
      <p>${qItem.q}</p>
    </div>
    <div class="quiz-options" id="quiz-options"></div>
    <div id="quiz-feedback" class="feedback-banner" style="display:none;"></div>
    <div style="margin-top:16px;">
      <button type="button" id="btn-next-quiz" class="btn-primary" style="display:none;">Siguiente pregunta</button>
    </div>
  `;

  const optsWrap = document.getElementById("quiz-options");
  const fb = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("btn-next-quiz");

  qItem.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      const isRight = idx === qItem.answer;
      recordAttempt(isRight, 20);
      optsWrap.querySelectorAll(".quiz-opt-btn").forEach((b, bIdx) => {
        b.disabled = true;
        if (bIdx === qItem.answer) b.classList.add("correct");
        else if (bIdx === idx && !isRight) b.classList.add("wrong");
      });
      fb.style.display = "block";
      fb.className = `feedback-banner ${isRight ? "ok" : "err"}`;
      fb.textContent = `${isRight ? "¡Muy bien! " : "Revisa este punto: "}${qItem.explain}`;
      nextBtn.style.display = "inline-block";
    });
    optsWrap.appendChild(btn);
  });

  nextBtn.addEventListener("click", () => {
    state.quizIndex = (state.quizIndex + 1) % SA4_DATA.quiz.length;
    state.quizAnswered = false;
    saveState();
    renderQuiz(mount);
  });
}

function resetCurrentMode() {
  if (state.mode === "matching") {
    state.matchSelectedTerm = null;
    state.matchSelectedDef = null;
    state.matchedIds = [];
  } else if (state.mode === "hangman") {
    state.hangmanGuessed = [];
    state.hangmanMistakes = 0;
  } else if (state.mode === "pasapalabra") {
    state.pasapalabraStatus = {};
    state.pasapalabraIndex = 0;
  } else if (state.mode === "quiz") {
    state.quizIndex = 0;
    state.quizAnswered = false;
  }
  saveState();
  renderMode();
}

function init() {
  loadSavedState();
  updateHUD();

  const loginOverlay = document.getElementById("login-screen");
  if (state.student && state.student.name) {
    loginOverlay.classList.add("hidden");
  }

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameVal = document.getElementById("student-name").value.trim();
    const groupVal = document.getElementById("student-group").value;
    if (!nameVal) return;
    state.student = { name: nameVal, group: groupVal };
    saveState();
    updateHUD();
    loginOverlay.classList.add("hidden");
  });

  document.getElementById("btn-change-student").addEventListener("click", () => {
    loginOverlay.classList.remove("hidden");
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      saveState();
      renderMode();
    });
  });

  document.getElementById("btn-reset-mode").addEventListener("click", resetCurrentMode);

  renderMode();
}

document.addEventListener("DOMContentLoaded", init);
