// TODO: Написать табы для всех аккордов
const CHORDS = [
    // A
    { name: "A",      root: "A",  type: "major",  tab: [null,null,null,null] },
    { name: "Am",     root: "A",  type: "minor",  tab: [null,null,null,null] },
    { name: "A7",     root: "A",  type: "dom7",   tab: [null,null,null,null] },
    { name: "Am7",    root: "A",  type: "min7",   tab: [null,null,null,null] },
    { name: "Amaj7",  root: "A",  type: "maj7",   tab: [null,null,null,null] },
    { name: "Asus2",  root: "A",  type: "sus2",   tab: [null,null,null,null] },
    { name: "Asus4",  root: "A",  type: "sus4",   tab: [null,null,null,null] },
    { name: "Aaug",   root: "A",  type: "aug",    tab: [null,null,null,null] },
    { name: "Adim",   root: "A",  type: "dim",    tab: [null,null,null,null] },

    // A#
    { name: "A#",      root: "A#",  type: "major",  tab: [null,null,null,null] },
    { name: "A#m",     root: "A#",  type: "minor",  tab: [null,null,null,null] },
    { name: "A#7",     root: "A#",  type: "dom7",   tab: [null,null,null,null] },
    { name: "A#m7",    root: "A#",  type: "min7",   tab: [null,null,null,null] },
    { name: "A#maj7",  root: "A#",  type: "maj7",   tab: [null,null,null,null] },
    { name: "A#sus2",  root: "A#",  type: "sus2",   tab: [null,null,null,null] },
    { name: "A#sus4",  root: "A#",  type: "sus4",   tab: [null,null,null,null] },
    { name: "A#aug",   root: "A#",  type: "aug",    tab: [null,null,null,null] },
    { name: "A#dim",   root: "A#",  type: "dim",    tab: [null,null,null,null] },

    // B
    { name: "B",      root: "B",  type: "major",  tab: [null,null,null,null] },
    { name: "Bm",     root: "B",  type: "minor",  tab: [null,null,null,null] },
    { name: "B7",     root: "B",  type: "dom7",   tab: [null,null,null,null] },
    { name: "Bm7",    root: "B",  type: "min7",   tab: [null,null,null,null] },
    { name: "Bmaj7",  root: "B",  type: "maj7",   tab: [null,null,null,null] },
    { name: "Bsus2",  root: "B",  type: "sus2",   tab: [null,null,null,null] },
    { name: "Bsus4",  root: "B",  type: "sus4",   tab: [null,null,null,null] },
    { name: "Baug",   root: "B",  type: "aug",    tab: [null,null,null,null] },
    { name: "Bdim",   root: "B",  type: "dim",    tab: [null,null,null,null] },

    // C
    { name: "C",      root: "C",  type: "major",  tab: [null,null,null,null] },
    { name: "Cm",     root: "C",  type: "minor",  tab: [null,null,null,null] },
    { name: "C7",     root: "C",  type: "dom7",   tab: [null,null,null,null] },
    { name: "Cm7",    root: "C",  type: "min7",   tab: [null,null,null,null] },
    { name: "Cmaj7",  root: "C",  type: "maj7",   tab: [null,null,null,null] },
    { name: "Csus2",  root: "C",  type: "sus2",   tab: [null,null,null,null] },
    { name: "Csus4",  root: "C",  type: "sus4",   tab: [null,null,null,null] },
    { name: "Caug",   root: "C",  type: "aug",    tab: [null,null,null,null] },
    { name: "Cdim",   root: "C",  type: "dim",    tab: [null,null,null,null] },

    // C#
    { name: "C#",      root: "C#",  type: "major",  tab: [null,null,null,null] },
    { name: "C#m",     root: "C#",  type: "minor",  tab: [null,null,null,null] },
    { name: "C#7",     root: "C#",  type: "dom7",   tab: [null,null,null,null] },
    { name: "C#m7",    root: "C#",  type: "min7",   tab: [null,null,null,null] },
    { name: "C#maj7",  root: "C#",  type: "maj7",   tab: [null,null,null,null] },
    { name: "C#sus2",  root: "C#",  type: "sus2",   tab: [null,null,null,null] },
    { name: "C#sus4",  root: "C#",  type: "sus4",   tab: [null,null,null,null] },
    { name: "C#aug",   root: "C#",  type: "aug",    tab: [null,null,null,null] },
    { name: "C#dim",   root: "C#",  type: "dim",    tab: [null,null,null,null] },

    // D
    { name: "D",      root: "D",  type: "major",  tab: [null,null,null,null] },
    { name: "Dm",     root: "D",  type: "minor",  tab: [null,null,null,null] },
    { name: "D7",     root: "D",  type: "dom7",   tab: [null,null,null,null] },
    { name: "Dm7",    root: "D",  type: "min7",   tab: [null,null,null,null] },
    { name: "Dmaj7",  root: "D",  type: "maj7",   tab: [null,null,null,null] },
    { name: "Dsus2",  root: "D",  type: "sus2",   tab: [null,null,null,null] },
    { name: "Dsus4",  root: "D",  type: "sus4",   tab: [null,null,null,null] },
    { name: "Daug",   root: "D",  type: "aug",    tab: [null,null,null,null] },
    { name: "Ddim",   root: "D",  type: "dim",    tab: [null,null,null,null] },

    // D#
    { name: "D#",      root: "D#",  type: "major",  tab: [null,null,null,null] },
    { name: "D#m",     root: "D#",  type: "minor",  tab: [null,null,null,null] },
    { name: "D#7",     root: "D#",  type: "dom7",   tab: [null,null,null,null] },
    { name: "D#m7",    root: "D#",  type: "min7",   tab: [null,null,null,null] },
    { name: "D#maj7",  root: "D#",  type: "maj7",   tab: [null,null,null,null] },
    { name: "D#sus2",  root: "D#",  type: "sus2",   tab: [null,null,null,null] },
    { name: "D#sus4",  root: "D#",  type: "sus4",   tab: [null,null,null,null] },
    { name: "D#aug",   root: "D#",  type: "aug",    tab: [null,null,null,null] },
    { name: "D#dim",   root: "D#",  type: "dim",    tab: [null,null,null,null] },

    // E
    { name: "E",      root: "E",  type: "major",  tab: [null,null,null,null] },
    { name: "Em",     root: "E",  type: "minor",  tab: [null,null,null,null] },
    { name: "E7",     root: "E",  type: "dom7",   tab: [null,null,null,null] },
    { name: "Em7",    root: "E",  type: "min7",   tab: [null,null,null,null] },
    { name: "Emaj7",  root: "E",  type: "maj7",   tab: [null,null,null,null] },
    { name: "Esus2",  root: "E",  type: "sus2",   tab: [null,null,null,null] },
    { name: "Esus4",  root: "E",  type: "sus4",   tab: [null,null,null,null] },
    { name: "Eaug",   root: "E",  type: "aug",    tab: [null,null,null,null] },
    { name: "Edim",   root: "E",  type: "dim",    tab: [null,null,null,null] },

    // F
    { name: "F",      root: "F",  type: "major",  tab: [null,null,null,null] },
    { name: "Fm",     root: "F",  type: "minor",  tab: [null,null,null,null] },
    { name: "F7",     root: "F",  type: "dom7",   tab: [null,null,null,null] },
    { name: "Fm7",    root: "F",  type: "min7",   tab: [null,null,null,null] },
    { name: "Fmaj7",  root: "F",  type: "maj7",   tab: [null,null,null,null] },
    { name: "Fsus2",  root: "F",  type: "sus2",   tab: [null,null,null,null] },
    { name: "Fsus4",  root: "F",  type: "sus4",   tab: [null,null,null,null] },
    { name: "Faug",   root: "F",  type: "aug",    tab: [null,null,null,null] },
    { name: "Fdim",   root: "F",  type: "dim",    tab: [null,null,null,null] },

    // F#
    { name: "F#",      root: "F#",  type: "major",  tab: [null,null,null,null] },
    { name: "F#m",     root: "F#",  type: "minor",  tab: [null,null,null,null] },
    { name: "F#7",     root: "F#",  type: "dom7",   tab: [null,null,null,null] },
    { name: "F#m7",    root: "F#",  type: "min7",   tab: [null,null,null,null] },
    { name: "F#maj7",  root: "F#",  type: "maj7",   tab: [null,null,null,null] },
    { name: "F#sus2",  root: "F#",  type: "sus2",   tab: [null,null,null,null] },
    { name: "F#sus4",  root: "F#",  type: "sus4",   tab: [null,null,null,null] },
    { name: "F#aug",   root: "F#",  type: "aug",    tab: [null,null,null,null] },
    { name: "F#dim",   root: "F#",  type: "dim",    tab: [null,null,null,null] },

    // G
    { name: "G",      root: "G",  type: "major",  tab: [null,null,null,null] },
    { name: "Gm",     root: "G",  type: "minor",  tab: [null,null,null,null] },
    { name: "G7",     root: "G",  type: "dom7",   tab: [null,null,null,null] },
    { name: "Gm7",    root: "G",  type: "min7",   tab: [null,null,null,null] },
    { name: "Gmaj7",  root: "G",  type: "maj7",   tab: [null,null,null,null] },
    { name: "Gsus2",  root: "G",  type: "sus2",   tab: [null,null,null,null] },
    { name: "Gsus4",  root: "G",  type: "sus4",   tab: [null,null,null,null] },
    { name: "Gaug",   root: "G",  type: "aug",    tab: [null,null,null,null] },
    { name: "Gdim",   root: "G",  type: "dim",    tab: [null,null,null,null] },

    // G#
    { name: "G#",      root: "G#",  type: "major",  tab: [null,null,null,null] },
    { name: "G#m",     root: "G#",  type: "minor",  tab: [null,null,null,null] },
    { name: "G#7",     root: "G#",  type: "dom7",   tab: [null,null,null,null] },
    { name: "G#m7",    root: "G#",  type: "min7",   tab: [null,null,null,null] },
    { name: "G#maj7",  root: "G#",  type: "maj7",   tab: [null,null,null,null] },
    { name: "G#sus2",  root: "G#",  type: "sus2",   tab: [null,null,null,null] },
    { name: "G#sus4",  root: "G#",  type: "sus4",   tab: [null,null,null,null] },
    { name: "G#aug",   root: "G#",  type: "aug",    tab: [null,null,null,null] },
    { name: "G#dim",   root: "G#",  type: "dim",    tab: [null,null,null,null] },
];