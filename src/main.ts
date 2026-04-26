import "./style.css";
import argentinaMapRaw from "./assets/mapa-argentina.svg?raw";

type GameMode = "provincias" | "huesos";

type Province = {
  id: string;
  name: string;
};

type ProvinceQuestion = {
  mode: "provincias";
  provinceId: string;
  correctName: string;
  options: string[];
};

type BoneQuestion = {
  mode: "huesos";
  prompt: string;
  correctAnswer: string;
  options: string[];
  fact: string;
};

type Question = ProvinceQuestion | BoneQuestion;

const TOTAL_ROUNDS = 10;

const PROVINCES: Province[] = [
  { id: "buenos-aires", name: "Buenos Aires" },
  { id: "catamarca", name: "Catamarca" },
  { id: "chaco", name: "Chaco" },
  { id: "chubut", name: "Chubut" },
  { id: "cordoba", name: "Córdoba" },
  { id: "corrientes", name: "Corrientes" },
  { id: "entre-rios", name: "Entre Ríos" },
  { id: "formosa", name: "Formosa" },
  { id: "jujuy", name: "Jujuy" },
  { id: "la-pampa", name: "La Pampa" },
  { id: "la-rioja", name: "La Rioja" },
  { id: "mendoza", name: "Mendoza" },
  { id: "misiones", name: "Misiones" },
  { id: "neuquen", name: "Neuquén" },
  { id: "rio-negro", name: "Río Negro" },
  { id: "salta", name: "Salta" },
  { id: "san-juan", name: "San Juan" },
  { id: "san-luis", name: "San Luis" },
  { id: "santa-cruz", name: "Santa Cruz" },
  { id: "santa-fe", name: "Santa Fe" },
  { id: "santiago-del-estero", name: "Santiago del Estero" },
  { id: "tierra-del-fuego", name: "Tierra del Fuego" },
  { id: "tucuman", name: "Tucumán" },
];

const BONE_MULTIPLE_CHOICE: BoneQuestion[] = [
  {
    mode: "huesos",
    prompt: "¿Cuántos huesos tiene el cuerpo humano adulto?",
    correctAnswer: "206",
    options: ["206", "156", "300"],
    fact: "El esqueleto adulto tiene 206 huesos.",
  },
  {
    mode: "huesos",
    prompt: "¿Qué función principal tiene el cráneo?",
    correctAnswer: "Proteger el cerebro",
    options: ["Proteger el cerebro", "Bombear sangre", "Filtrar aire"],
    fact: "El cráneo protege el cerebro y forma la cabeza.",
  },
  {
    mode: "huesos",
    prompt: "¿Dónde se encuentra el húmero?",
    correctAnswer: "En el brazo",
    options: ["En el brazo", "En la columna", "En el pie"],
    fact: "El húmero es un hueso largo del brazo.",
  },
  {
    mode: "huesos",
    prompt: "¿Qué hueso es un ejemplo de hueso largo?",
    correctAnswer: "Fémur",
    options: ["Fémur", "Costilla", "Cráneo"],
    fact: "El fémur es un hueso largo y muy resistente.",
  },
  {
    mode: "huesos",
    prompt: "¿Para qué sirven las costillas?",
    correctAnswer: "Para proteger corazón y pulmones",
    options: [
      "Para proteger corazón y pulmones",
      "Para mover los dedos",
      "Para unir el cráneo",
    ],
    fact: "Las costillas forman una caja que protege órganos del tórax.",
  },
  {
    mode: "huesos",
    prompt: "¿Qué parte forman las vértebras?",
    correctAnswer: "La columna vertebral",
    options: ["La columna vertebral", "La pelvis", "El antebrazo"],
    fact: "La columna vertebral ayuda a sostener el cuerpo.",
  },
  {
    mode: "huesos",
    prompt: "¿Dónde se encuentran la tibia y el peroné?",
    correctAnswer: "En la pierna",
    options: ["En la pierna", "En el brazo", "En la cabeza"],
    fact: "La tibia y el peroné están en la parte baja de la pierna.",
  },
  {
    mode: "huesos",
    prompt: "¿Qué huesos forman el antebrazo?",
    correctAnswer: "Radio y cúbito",
    options: ["Radio y cúbito", "Fémur y tibia", "Húmero y pelvis"],
    fact: "Radio y cúbito permiten movimientos del antebrazo y la mano.",
  },
];

const JOINTS_TRUE_FALSE: BoneQuestion[] = [
  {
    mode: "huesos",
    prompt: "Las articulaciones unen los huesos.",
    correctAnswer: "Verdadero",
    options: ["Verdadero", "Falso"],
    fact: "Las articulaciones son las uniones entre dos o más huesos.",
  },
  {
    mode: "huesos",
    prompt: "Gracias a las articulaciones podemos mover el cuerpo.",
    correctAnswer: "Verdadero",
    options: ["Verdadero", "Falso"],
    fact: "Muchas articulaciones permiten movimientos de brazos y piernas.",
  },
  {
    mode: "huesos",
    prompt: "Todas las articulaciones se mueven mucho.",
    correctAnswer: "Falso",
    options: ["Verdadero", "Falso"],
    fact: "Hay articulaciones móviles, semimóviles e inmóviles.",
  },
  {
    mode: "huesos",
    prompt: "La rodilla tiene una articulación móvil.",
    correctAnswer: "Verdadero",
    options: ["Verdadero", "Falso"],
    fact: "La rodilla permite doblar y estirar la pierna.",
  },
  {
    mode: "huesos",
    prompt: "Las articulaciones semimóviles se mueven un poquito.",
    correctAnswer: "Verdadero",
    options: ["Verdadero", "Falso"],
    fact: "Se mueven poco, como entre varias vértebras.",
  },
  {
    mode: "huesos",
    prompt: "Las vértebras están unidas por articulaciones semimóviles.",
    correctAnswer: "Verdadero",
    options: ["Verdadero", "Falso"],
    fact: "Por eso la columna se mueve, pero no tanto como la rodilla.",
  },
  {
    mode: "huesos",
    prompt: "Los huesos del cráneo se mueven.",
    correctAnswer: "Falso",
    options: ["Verdadero", "Falso"],
    fact: "En el cráneo predominan articulaciones inmóviles.",
  },
  {
    mode: "huesos",
    prompt: "Las articulaciones inmóviles no se mueven.",
    correctAnswer: "Verdadero",
    options: ["Verdadero", "Falso"],
    fact: "Su función es dar estabilidad y protección.",
  },
  {
    mode: "huesos",
    prompt: "Cuando andamos en bicicleta usamos la rodilla.",
    correctAnswer: "Verdadero",
    options: ["Verdadero", "Falso"],
    fact: "La articulación de la rodilla participa en cada pedaleada.",
  },
];

const appNode = document.querySelector<HTMLDivElement>("#app");

if (!appNode) {
  throw new Error("No se encontro el elemento #app");
}

const app = appNode;

let selectedMode: GameMode | null = null;
let username = "";
let round = 0;
let score = 0;
let currentQuestion: Question | null = null;
const usedProvinceIds = new Set<string>();
const usedBoneIndexes = new Set<number>();
let feedbackMessage = "";
let learningMessage = "";
let feedbackType: "correct" | "incorrect" | "" = "";
let waitingNextRound = false;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createProvinceQuestion(): ProvinceQuestion {
  const availableProvinces = PROVINCES.filter((province) => !usedProvinceIds.has(province.id));
  const randomProvince =
    availableProvinces[Math.floor(Math.random() * availableProvinces.length)];

  const wrongOptions = shuffleArray(
    PROVINCES.filter((province) => province.id !== randomProvince.id).map((province) => province.name),
  ).slice(0, 2);

  return {
    mode: "provincias",
    provinceId: randomProvince.id,
    correctName: randomProvince.name,
    options: shuffleArray([randomProvince.name, ...wrongOptions]),
  };
}

function createBoneQuestion(): BoneQuestion {
  const bonePool = [...BONE_MULTIPLE_CHOICE, ...JOINTS_TRUE_FALSE];
  const availableIndices = bonePool
    .map((_, index) => index)
    .filter((index) => !usedBoneIndexes.has(index));
  const selectedIndex =
    availableIndices[Math.floor(Math.random() * availableIndices.length)];
  usedBoneIndexes.add(selectedIndex);

  const selected = bonePool[selectedIndex];
  return {
    ...selected,
    options: shuffleArray(selected.options),
  };
}

function getMapMarkup(activeProvinceId: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(argentinaMapRaw, "image/svg+xml");
  const svg = doc.querySelector("svg");

  if (!svg) {
    return "";
  }

  svg.classList.add("argentina-map");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mapa de provincias argentinas");

  PROVINCES.forEach((province) => {
    const provinceLayer = svg.querySelector<SVGElement>(`#${province.id}`);
    if (provinceLayer) {
      provinceLayer.classList.add("province");
      provinceLayer.classList.remove("active");
    }
  });

  const activeLayer = svg.querySelector<SVGElement>(`#${activeProvinceId}`);
  activeLayer?.classList.add("active");

  return svg.outerHTML;
}

function renderStartScreen(): void {
  if (!selectedMode) {
    renderModeSelector();
    return;
  }

  const title =
    selectedMode === "provincias"
      ? "Juego de Provincias Argentinas"
      : "Juego de Huesos y Articulaciones";
  const description =
    selectedMode === "provincias"
      ? "Ingresa tu nombre, responde 10 rondas y suma puntos por cada provincia correcta."
      : "Ingresa tu nombre y responde 10 preguntas sobre huesos y articulaciones.";

  app.innerHTML = `
    <main class="layout">
      <section class="card">
        <h1>${title}</h1>
        <p>${description}</p>
        <form id="start-form" class="form">
          <label for="username">Nombre de usuario</label>
          <input id="username" name="username" minlength="2" maxlength="20" required placeholder="Ej: Bauti" />
          <button type="submit">Comenzar partida</button>
        </form>
      </section>
    </main>
  `;

  const form = document.querySelector<HTMLFormElement>("#start-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const inputName = `${formData.get("username") ?? ""}`.trim();
    if (inputName.length < 2) {
      return;
    }

    username = inputName;
    resetGameState();
    prepareNextQuestion();
    renderGameScreen();
  });
}

function renderGameScreen(): void {
  if (!currentQuestion) {
    return;
  }

  let prompt = "";
  let mapMarkup = "";
  if (currentQuestion.mode === "provincias") {
    prompt = "¿Que provincia esta resaltada?";
    mapMarkup = getMapMarkup(currentQuestion.provinceId);
  } else {
    prompt = currentQuestion.prompt;
  }

  app.innerHTML = `
    <main class="layout">
      <section class="status">
        <p><strong>Modo:</strong> ${selectedMode === "provincias" ? "Provincias" : "Huesos"}</p>
        <p><strong>Jugador:</strong> ${username}</p>
        <p><strong>Ronda:</strong> ${round + 1} / ${TOTAL_ROUNDS}</p>
        <p><strong>Puntos:</strong> ${score}</p>
      </section>

      <section class="card game-card">
        <h2>${prompt}</h2>
        ${mapMarkup}
        <div class="options">
          ${currentQuestion.options
            .map(
              (option) =>
                `<button class="option-btn" type="button" data-option="${option}" ${
                  waitingNextRound ? "disabled" : ""
                }>${option}</button>`,
            )
            .join("")}
        </div>
        ${
          feedbackMessage
            ? `<p class="feedback-banner ${feedbackType}">${feedbackMessage}</p>`
            : '<p class="feedback-placeholder"></p>'
        }
        ${
          learningMessage
            ? `<p class="learning-banner">${learningMessage}</p>`
            : '<p class="learning-placeholder"></p>'
        }
      </section>
    </main>
  `;

  const optionButtons = document.querySelectorAll<HTMLButtonElement>(".option-btn");
  optionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (waitingNextRound) {
        return;
      }

      const selectedOption = button.dataset.option ?? "";
      const isCorrect =
        currentQuestion?.mode === "provincias"
          ? selectedOption === currentQuestion.correctName
          : selectedOption === currentQuestion?.correctAnswer;

      if (isCorrect) {
        score += 1;
        feedbackMessage = "Correcto! +1 punto";
        feedbackType = "correct";
      } else {
        const correctText =
          currentQuestion?.mode === "provincias"
            ? currentQuestion.correctName
            : currentQuestion?.correctAnswer;
        feedbackMessage = `Incorrecto. La respuesta correcta era ${correctText}.`;
        feedbackType = "incorrect";
      }
      learningMessage =
        currentQuestion?.mode === "huesos" ? currentQuestion.fact : "";

      waitingNextRound = true;
      renderGameScreen();

      window.setTimeout(() => {
        waitingNextRound = false;
        feedbackMessage = "";
        learningMessage = "";
        feedbackType = "";

        round += 1;

        if (round >= TOTAL_ROUNDS) {
          renderResultScreen();
          return;
        }

        prepareNextQuestion();
        renderGameScreen();
      }, 1000);
    });
  });
}

function renderResultScreen(): void {
  const modeLabel = selectedMode === "provincias" ? "Provincias" : "Huesos";
  app.innerHTML = `
    <main class="layout">
      <section class="card">
        <h2>Partida terminada</h2>
        <p><strong>Juego:</strong> ${modeLabel}</p>
        <p><strong>${username}</strong>, tu puntaje final es <strong>${score}</strong> de ${TOTAL_ROUNDS}.</p>
        <div class="result-actions">
          <button id="restart-button" type="button">Jugar de nuevo</button>
          <button id="change-mode-button" type="button">Cambiar juego</button>
        </div>
      </section>
    </main>
  `;

  document.querySelector<HTMLButtonElement>("#restart-button")?.addEventListener("click", () => {
    resetGameState();
    prepareNextQuestion();
    renderGameScreen();
  });
  document
    .querySelector<HTMLButtonElement>("#change-mode-button")
    ?.addEventListener("click", () => {
      selectedMode = null;
      renderModeSelector();
    });
}

function resetGameState(): void {
  round = 0;
  score = 0;
  feedbackMessage = "";
  learningMessage = "";
  feedbackType = "";
  waitingNextRound = false;
  currentQuestion = null;
  usedProvinceIds.clear();
  usedBoneIndexes.clear();
}

function prepareNextQuestion(): void {
  if (selectedMode === "provincias") {
    currentQuestion = createProvinceQuestion();
    usedProvinceIds.add(currentQuestion.provinceId);
    return;
  }

  currentQuestion = createBoneQuestion();
}

function renderModeSelector(): void {
  app.innerHTML = `
    <main class="layout">
      <section class="card">
        <h1>¿A qué queres jugar?</h1>
        <p>Elegí un juego para comenzar.</p>
        <div class="mode-grid">
          <button type="button" class="mode-btn" data-mode="provincias">Adivinar Provincias</button>
          <button type="button" class="mode-btn" data-mode="huesos">Preguntas de Huesos</button>
        </div>
      </section>
    </main>
  `;

  const modeButtons = document.querySelectorAll<HTMLButtonElement>(".mode-btn");
  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.dataset.mode;
      if (mode !== "provincias" && mode !== "huesos") {
        return;
      }

      selectedMode = mode;
      renderStartScreen();
    });
  });
}

renderModeSelector();
