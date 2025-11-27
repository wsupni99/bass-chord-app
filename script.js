const cardContainer = document.getElementById("card-container");
const generateBtn = document.getElementById("generate-btn");
const clearBtn = document.getElementById("clear-btn");
const historyList = document.getElementById("history");
const chordSelect = document.getElementById("chord-select");
const jokeTextEl = document.getElementById("joke-text");
const jokeHistoryList = document.getElementById("joke-history-list");

const HISTORY_KEY = "bassChordHistory";
const JOKE_HISTORY_KEY = "bassJokeHistory";
const jokeBtn = document.getElementById("joke-btn");


let history = [];
let jokeHistory = [];

const canvas = document.getElementById("bg-canvas");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const bgGradient = new Granim({
    element: "#bg-canvas",
    direction: "diagonal",
    opacity: [1, 1],
    isPausedWhenNotInView: true,
    states: {
        "default-state": {
            gradients: [
                ["#f97316", "#0b1120"],
                ["#fb923c", "#020617"],
                ["#7c2d12", "#020617"]
            ],
            transitionSpeed: 9000,
            loop: true
        }
    }
});

function initChordSelect() {
    CHORDS.forEach((chord, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = chord.name;
        chordSelect.appendChild(option);
    });
}

function renderTabGrid(tab) {
    const stringLabels = ["E", "A", "D", "G"];
    const wrapper = document.createElement("div");
    wrapper.className = "tab-wrapper";

    const grid = document.createElement("div");
    grid.className = "tab-grid";

    stringLabels.forEach((label, i) => {
        const row = document.createElement("div");
        row.className = "tab-row";

        const stringSpan = document.createElement("span");
        stringSpan.className = "tab-string";
        stringSpan.textContent = label;

        const line = document.createElement("span");
        line.className = "tab-line";

        const fretSpan = document.createElement("span");
        fretSpan.className = "tab-fret";
        const fret = tab[i];
        fretSpan.textContent = fret === null ? "–" : fret;

        row.appendChild(stringSpan);
        row.appendChild(line);
        row.appendChild(fretSpan);
        grid.appendChild(row);
    });

    wrapper.appendChild(grid);
    return wrapper;
}

function renderChordCard(chord) {
    cardContainer.innerHTML = "";

    const card = document.createElement("div");
    card.className = "chord-card";

    const title = document.createElement("div");
    title.className = "chord-title";
    title.textContent = chord.name;

    const desc = document.createElement("p");
    desc.className = "chord-desc";
    desc.textContent = `Форма аккорда ${chord.name} для 4‑струнного баса (струны E–A–D–G).`;

    const tabGrid = renderTabGrid(chord.tab);

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(tabGrid);
    cardContainer.appendChild(card);

    requestAnimationFrame(() => {
        card.classList.add("visible");
    });
}

function renderHistoryList() {
    historyList.innerHTML = "";
    history.forEach((name, i) => {
        const li = document.createElement("li");
        li.textContent = `${i + 1}. ${name}`;
        historyList.appendChild(li);
    });
}

function loadHistory() {
    const saved = localStorage.getItem(HISTORY_KEY);
    history = saved ? JSON.parse(saved) : [];
    renderHistoryList();
}

function updateHistory(chord) {
    history.unshift(chord.name);
    if (history.length > 10) history.pop();
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    renderHistoryList();
}

function renderJokeHistory() {
    jokeHistoryList.innerHTML = "";
    jokeHistory.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        jokeHistoryList.appendChild(li);
    });
}

function loadJokeHistory() {
    const saved = localStorage.getItem(JOKE_HISTORY_KEY);
    jokeHistory = saved ? JSON.parse(saved) : [];
    renderJokeHistory();
}

function updateJokeHistory(joke) {
    jokeHistory.unshift(joke);
    if (jokeHistory.length > 5) jokeHistory.pop();
    localStorage.setItem(JOKE_HISTORY_KEY, JSON.stringify(jokeHistory));
    renderJokeHistory();
}

function getRandomChord() {
    const index = Math.floor(Math.random() * CHORDS.length);
    return CHORDS[index];
}

function loadBassistJoke() {
    jokeTextEl.textContent = "Ищем анекдот про басистов...";

    fetch("jokes.json")
        .then((response) => response.json())
        .then((jokes) => {
            if (!Array.isArray(jokes) || jokes.length === 0) {
                const text =
                    "Анекдоты про басистов закончились. Добавь новые в jokes.json.";
                jokeTextEl.textContent = text;
                updateJokeHistory(text);
                return;
            }
            const index = Math.floor(Math.random() * jokes.length);
            const text = jokes[index];
            jokeTextEl.textContent = text;
            updateJokeHistory(text);
        })
        .catch(() => {
            const text =
                "Не удалось загрузить анекдоты. Проверь подключение и попробуй ещё раз.";
            jokeTextEl.textContent = text;
        });
}

generateBtn.addEventListener("click", () => {
    let chord;

    if (chordSelect.value === "") {
        chord = getRandomChord();
    } else {
        const index = parseInt(chordSelect.value, 10);
        chord = CHORDS[index];
    }

    if (!chord) return;

    renderChordCard(chord);
    updateHistory(chord);
});

clearBtn.addEventListener("click", () => {
    history = [];
    localStorage.removeItem(HISTORY_KEY);
    renderHistoryList();
});

jokeBtn.addEventListener("click", () => {
    loadBassistJoke();
});

document.addEventListener("DOMContentLoaded", () => {
    initChordSelect();
    loadHistory();
    loadJokeHistory();

    const firstChord = getRandomChord();
    renderChordCard(firstChord);
    updateHistory(firstChord);
});
