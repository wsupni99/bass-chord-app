const cardContainer = document.getElementById("card-container");
const generateBtn = document.getElementById("generate-btn");
const clearBtn = document.getElementById("clear-btn");
const historyList = document.getElementById("history");
const chordSelect = document.getElementById("chord-select");

let history = [];

// --- заполнение селекта всеми аккордами из CHORDS ---
function initChordSelect() {
    CHORDS.forEach((chord, index) => {
        const option = document.createElement("option");
        option.value = index;                 // индекс в массиве CHORDS
        option.textContent = chord.name;
        chordSelect.appendChild(option);
    });
}

// --- рендер табов и карточки (как было) ---
function renderTabGrid(tab) {
    const stringLabels = ["E", "A", "D", "G"];
    let html = '<div class="tab-grid">';
    for (let i = 0; i < 4; i++) {
        const fret = tab[i];
        html += `
      <div class="tab-row">
        <span class="tab-string">${stringLabels[i]}</span>
        <span class="tab-line"></span>
        <span class="tab-fret">${
            fret !== null && fret !== -1 && fret !== undefined ? fret : "&nbsp;"
        }</span>
      </div>
    `;
    }
    html += "</div>";
    return html;
}

function renderChordCard(chordObj) {
    return `
    <div class="chord-card text-center">
      <div class="chord-title mb-1">${chordObj.name}</div>
      <div class="chord-desc">${chordObj.desc || ""}</div>
      ${renderTabGrid(chordObj.tab || [null, null, null, null])}
    </div>
  `;
}

// --- история / localStorage (как было) ---
function renderHistory() {
    historyList.innerHTML = "";
    history.forEach((item, idx) => {
        const li = document.createElement("li");
        li.textContent = `${idx + 1}. ${item}`;
        historyList.appendChild(li);
    });
}

function saveToLocalStorage() {
    localStorage.setItem("bassTabHistory", JSON.stringify(history));
    localStorage.setItem("bassTabLastCard", cardContainer.innerHTML);
}

function loadFromLocalStorage() {
    const hist = localStorage.getItem("bassTabHistory");
    history = hist ? JSON.parse(hist) : [];
    const last = localStorage.getItem("bassTabLastCard");
    if (last) {
        cardContainer.innerHTML = last;
        const card = cardContainer.querySelector(".chord-card");
        if (card) card.classList.add("visible");
    }
}

// --- генерация/выбор аккорда ---

function getRandomChord() {
    const index = Math.floor(Math.random() * CHORDS.length);
    return CHORDS[index];
}

function showChord(chord) {
    cardContainer.innerHTML = renderChordCard(chord);
    setTimeout(() => {
        const card = cardContainer.querySelector(".chord-card");
        if (card) card.classList.add("visible");
    }, 20);

    history.unshift(chord.name);
    renderHistory();
    saveToLocalStorage();
}

// кнопка "Сгенерировать аккорд"
generateBtn.addEventListener("click", () => {
    const selectedIndex = chordSelect.value;
    const chord =
        selectedIndex === "" ? getRandomChord() : CHORDS[Number(selectedIndex)];
    showChord(chord);
});

// выбор аккорда из списка сразу перерисовывает карточку
chordSelect.addEventListener("change", () => {
    if (chordSelect.value === "") return;
    const chord = CHORDS[Number(chordSelect.value)];
    showChord(chord);
});

// очистка
clearBtn.addEventListener("click", () => {
    history = [];
    renderHistory();
    cardContainer.innerHTML = "";
    localStorage.removeItem("bassTabHistory");
    localStorage.removeItem("bassTabLastCard");
    chordSelect.value = "";
});

// инициализация
window.addEventListener("DOMContentLoaded", () => {
    initChordSelect();
    loadFromLocalStorage();
    renderHistory();
    if (!cardContainer.innerHTML) {
        showChord(getRandomChord());
    }
});
