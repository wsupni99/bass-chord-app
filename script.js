const cardContainer = document.getElementById("card-container");
const generateBtn = document.getElementById("generate-btn");
const clearBtn = document.getElementById("clear-btn");
const historyList = document.getElementById("history");
const chordSelect = document.getElementById("chord-select");

let history = [];

// заполнение селекта всеми аккордами из CHORDS
function initChordSelect() {
    CHORDS.forEach((chord, index) => {
        const option = document.createElement("option");
        option.value = index; // индекс в массиве CHORDS
        option.textContent = chord.name;
        chordSelect.appendChild(option);
    });
}

// рендер табов и карточки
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

    const tabGrid = renderTabGrid(chord.tab);

    card.appendChild(title);
    card.appendChild(tabGrid);

    cardContainer.appendChild(card);

    // плавное появление
    requestAnimationFrame(() => {
        card.classList.add("visible");
    });
}

// генерация случайного аккорда
function getRandomChord() {
    const index = Math.floor(Math.random() * CHORDS.length);
    return CHORDS[index];
}

// обновление истории
function updateHistory(chord) {
    history.unshift(chord.name);
    if (history.length > 10) history.pop();

    historyList.innerHTML = "";
    history.forEach((name, i) => {
        const li = document.createElement("li");
        li.textContent = `${i + 1}. ${name}`;
        historyList.appendChild(li);
    });
}

// обработчики
generateBtn.addEventListener("click", () => {
    let chord;

    if (chordSelect.value === "") {
        // случайный аккорд
        chord = getRandomChord();
    } else {
        // аккорд по выбранному индексу
        const index = parseInt(chordSelect.value, 10);
        chord = CHORDS[index];
    }

    if (!chord) return;

    renderChordCard(chord);
    updateHistory(chord);
});

clearBtn.addEventListener("click", () => {
    history = [];
    historyList.innerHTML = "";
});

// инициализация при загрузке
document.addEventListener("DOMContentLoaded", () => {
    initChordSelect();
    // первый аккорд — случайный, чтобы не было пустого экрана
    const firstChord = getRandomChord();
    renderChordCard(firstChord);
    updateHistory(firstChord);
});
