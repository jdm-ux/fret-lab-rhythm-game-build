// More classical pieces.
// Melodies and chords are public domain in the US and were converted from OpenBook (see README).
// The arrangements, section names, intros and endings are original to Fret Lab.
// Notation: core/notation.js. Band styles: songs/arranger.js. m is the melody, c the chords.

const j = (...a) => a.join(' | ');

const habanera0 = {
  m: '.:2 D5:1 C#5 | C5:1.5 C5:.5 B4:1 Bb4 | A4:1.5 A4:.5 G#4:1 G4 | F4:1/3 G4 F4 E4:.5 F4 G4:1 F4 | '
    + 'D4:1.5 .:.5 D5:1 C#5 | C5:1.5 C5:.5 B4:1 Bb4 | A4:1.5 A4:.5 G4:1 F4 | E4:1/3 F4 E4 D4:.5 E4 F4:1 E4 | '
    + 'D4:1.5 .:.5 D5:1 C#5',
  c: 'Dm | Dm | Dm | Dm | Dm | Dm | Dm | A7 | Dm',
};
const habanera1 = {
  m: 'C5:1.5 C5:.5 B4:1 Bb4 | A4:1.5 A4:.5 G#4:1 G4 | F#4:1/3 G4 F#4 E4:.5 F#4 G4:1 F#4 | D4:1.5 .:.5 D5:1 C#5 | '
    + 'C5:1.5 C5:.5 B4:1 Bb4 | A4:1.5 A4:.5 G4:1 F#4 | E4:1/3 F#4 E4 D4:.5 E4 F#4:1 E4 | D4:1.5 A4:.5 D4:1 E4',
  c: 'D | D | D | D | D | D | A7 | D',
};
const habanera2 = {
  m: 'F#4:1.5 A4:.5 F#4:1 E4 | D4:1.5 E4:.5 F#4:1 G4 | A4:.5 A4 A4 A4 B4:1 A4 | G4:1.5 B4:.5 E4:1 F#4 | '
    + 'G4:1.5 B4:.5 G4:1 F#4 | E4:1.5 F#4:.5 G4:1 A4 | B4:.5 B4 B4 B4 C#5:1 B4 | A4:1 .:.5 A4 D5:1 E5',
  c: 'D | D | D | Em | Em | A7 | A7 | D',
};
const habanera3 = {
  m: 'F#5:1 .:.5 A4 F#4:1 E4 | D4:1.5 E4:.5 F#4:1 G4 | A4:.5 A4 A4 A4 D5:1 C#5:1/3 D5 C#5 | G4:1 .:.5 B4 E5:1 F#5 | '
    + 'G5:1 .:.5 B4 G4:1 F#4 | E4:1.5 F#4:.5 G4:1 A4 | C#5:.5 B4 G#4 A4 F#5:1 E5:1/3 F#5 E5',
  c: 'D | D | D | Em | Em | A7 | A7',
};
const cancan0 = {
  m: 'A3:1 A4 A3 A4 | A3:.5 A3 A3 A3 A4 A4 A4 A4',
  c: 'A7 | A7',
};
const cancan1 = {
  m: 'A3:.5 E4 E4 F#4 E4 D4 D4 F#4 | G4:.5 B4 D5 B4 B4 A4 A4:1 | B4:.5 C#4 C#4 B4 A4 D4 D4 F#4 | F#4:.5 E4 F#4 E4 F#4 E4 F#4 E4 | '
    + 'A3:.5 E4 E4 F#4 E4 D4 D4 F#4 | G4:.5 B4 D5 B4 B4 A4 A4:1 | B4:.5 C#4 C#4 B4 A4 D4 D4 F#4 | F#4:.5 E4 F#4 E4 E4 D4 D4:1',
  c: 'A7 D | G D | A7 D | E7 E7 E7 A7 | A7 D | G D | A7 D | A7 D',
};
const cancan2 = {
  m: 'D4:2 E4:.5 G4 F#4 E4 | A4:1 A4 A4:.5 B4 F#4 G4 | E4:1 E4 E4:.5 G4 F#4 E4 | D4:.5 D5 C#5 B4 A4 G4 F#4 E4 | '
    + 'D4:2 E4:.5 G4 F#4 E4 | A4:1 A4 A4:.5 B4 F#4 G4 | E4:1 E4 E4:.5 G4 F#4 E4 | D4:.5 A4 E4 F#4 D4:1 D4',
  c: 'D A7 | D | A7 | D A7 | D A7 | D | A7 | D',
};
const cancan3 = {
  m: 'A3:.5 E4 E4 F#4 E4 D4 D4 F#4 | G4:.5 B4 D5 B4 B4 A4 A4:1 | B4:.5 C#4 C#4 B4 A4 D4 D4 F#4 | F#4:.5 E4 F#4 E4 F#4 E4 F#4 E4 | '
    + 'A3:.5 E4 E4 F#4 E4 D4 D4 F#4 | G4:.5 B4 D5 B4 B4 A4 A4:1 | B4:.5 C#4 C#4 B4 A4 D4 D4 F#4 | F#4:.5 E4 F#4 E4 E4 D4 D4:1 | '
    + 'F#4:1 D4 B3 A3 | A4:.5 E4 F#4 G4 F#4 E4 D4:1 | F#4:1 D4 B3 A3 | G#4:.5 A4 B4 C#5 E5 D5 D5:1',
  c: 'A7 D | G D | A7 D | E7 E7 E7 A7 | A7 D | G D | A7 D | A7 D | D | A7 D | D | A7 D',
};
const cancan4 = {
  m: 'D4:2 E4:.5 G4 F#4 E4 | A4:1 A4 A4:.5 B4 F#4 G4 | E4:1 E4 E4:.5 G4 F#4 E4 | D4:.5 D5 C#5 B4 A4 G4 F#4 E4 | '
    + 'D4:2 E4:.5 G4 F#4 E4 | A4:1 A4 A4:.5 B4 F#4 G4 | E4:1 E4 E4:.5 G4 F#4 E4 | D4:.5 A4 E4 F#4 D4:1 .',
  c: 'D A7 | D | A7 | D A7 | D A7 | D | A7 | D A7 D D',
};
const cancan5 = {
  m: 'D4:2 E4:.5 G4 F#4 E4 | A4:1 A4 A4:.5 B4 F#4 G4 | E4:1 E4 E4:.5 G4 F#4 E4 | D4:.5 D5 C#5 B4 A4 G4 F#4 E4 | '
    + 'D4:2 E4:.5 G4 F#4 E4 | A4:1 A4 A4:.5 B4 F#4 G4',
  c: 'D A7 | D | A7 | D A7 | D A7 | D',
};
const bourree0 = {
  m: '.:3 E4:.5 F#4 | G4:1 F#4:.5 E4 Eb4:1 E4:.5 F#4 | B3:1 C#4:.5 Eb4 E4:1 D4:.5 C4 | B3:1 A3:.5 G3 F#3:1 G3:.5 A3 | '
    + 'B3:.5 A3 G3 F#3 E3:1 E4:.5 F#4 | G4:1 F#4:.5 E4 Eb4:1 E4:.5 F#4 | B3:1 C#4:.5 Eb4 E4:1 D4:.5 C4 | B3:1 A3:.5 G3 F#3:1.5 G3:.5 | '
    + 'G3:3 B3:.5 G3',
  c: 'Em | Em B7 | B7 Em | Em B7 | Em | Em B7 | B7 Em | G D7 | G',
};
const bourree1 = {
  m: 'G4:1 F#4:.5 E4 Eb4:1 E4:.5 F#4 | B3:1 C#4:.5 Eb4 E4:1 D4:.5 C4 | B3:1 A3:.5 G3 F#3:1 G3:.5 A3 | B3:.5 A3 G3 F#3 E3:1 E4:.5 F#4 | '
    + 'G4:1 F#4:.5 E4 Eb4:1 E4:.5 F#4 | B3:1 C#4:.5 Eb4 E4:1 D4:.5 C4 | B3:1 A3:.5 G3 F#3:1.5 G3:.5 | G3:3 B3:.5 G3',
  c: 'Em B7 | B7 Em | Em B7 | Em | Em B7 | B7 Em | G D7 | G',
};
const bourree2 = {
  m: 'D4:1 A3:.5 C4 B3:1 G4:.5 D4 | E4:1 B3:.5 D4 C4:1 B3:.5 A3 | G#3:1 A3:.5 B3 C4:1 B3:.5 A3 | A3:3 D4:.5 A3 | '
    + 'B3:1 F#4:.5 D4 E4:1 B3:.5 D4 | C4:1 A4:.5 E4 F#4:1 C#4:.5 E4 | D4:1 C#4:.5 B3 Bb3:1.5 B3:.5 | B3:3 B4:.5 F#4',
  c: 'D7 G | E7 Am | E7 Am | Am | Bm Em | Am F#7 | Bm F#7 | Bm',
};
const bourree3 = {
  m: 'G#4:1 F#4:.5 E4 A4:1 E4:.5 G4 | F#4:1 E4:.5 D4 G4:1 D4:.5 F4 | E4:1 A4:.5 E4 F#4:1 C#4:.5 E4 | Eb4:1 B3:2 E4:.5 B3 | '
    + 'C4:1 D4:.5 A3 B3:1 C4:.5 G3 | A3:1 B3:.5 F#3 G3:1 F#3:.5 E3 | Eb3:1 E3:.5 F#3 G3:1 F#3:.5 E3',
  c: 'E7 A7 | D G7 | Am F#7 | B7 | Am Em | B7 Em | B7 Em',
};
const bourree4 = {
  m: 'G4:1 F#4:.5 E4 Eb4:1 E4:.5 F#4 | B3:1 C#4:.5 Eb4 E4:1 D4:.5 C4 | B3:1 A3:.5 G3 F#3:1 G3:.5 A3 | B3:.5 A3 G3 F#3 E3:1 E4:.5 F#4 | '
    + 'G4:1 F#4:.5 E4 Eb4:1 E4:.5 F#4 | B3:1 C#4:.5 Eb4 E4:1 D4:.5 C4 | B3:1 A3:.5 G3 F#3:1.5 G3:.5',
  c: 'Em B7 | B7 Em | Em B7 | Em | Em B7 | B7 Em | G D7',
};
const flowers0 = {
  m: 'A3:1 D4 F#4 | G4:2.75 F#4:.25 | F#4:3 | ~:3 | '
    + 'A3:1 D4 F#4 | G4:1 F#4:1.5 E4:.5 | A4:2 D4:1 | .:1 A3:.5 B3 C#4 D4 | '
    + 'Eb4:.5 F#4 Eb4 F#4 E4:1 | .:1 C4:.5 D4 Eb4 E4 | F#4:.5 A4 F#4 A4 G4:1 | .:1 E4:.5 F#4 G4 A4 | '
    + 'Bb4:.5 C#5 B4 Bb4 B4 C#5 | E5:.5 D5 C#5 D5 B4 G4 | F#4:2 E4:1 | ~:.5 Eb4 D4 C#4 B3 Bb3',
  c: 'D | C#dim | D | D | D | C#dim | D | D | A | C7 | Em | Em | Em | Em | E7 | A7',
};
const flowers1 = {
  m: 'A3:1 D4 F#4 | G4:2.75 F#4:.25 | F#4:3 | ~:3 | '
    + 'A3:1 D4 F#4 | G4:1 F#4:1.5 E4:.5 | A4:2 D4:1 | .:1 D4:.5 E4 F#4 G#4 | '
    + 'A4:.5 B4 G#4 B4 A4:1 | .:1 G4:.5 G#4 A4 B4 | C#5:.5 D5 C5 D5 C#5:1 | .:1 C5:.5 C#5 Eb5 F5 | '
    + 'F#5:.5 G#5 A5 F5 G#5 F#5 | A5:.5 F5 G5 F#5 A5 F#5 | A5:.5 F#5 A5 F#5 A5 F5 | F#5:.5 A4 B4 C#5 D5 E5',
  c: 'D | C#dim | D | D | D | C#dim | D | D7 | F#m | C# | F#m | C#7 | F#m | F#m D7 D7 | F#m F#m C#7 | F#m',
};
const flowers2 = {
  m: 'F#5:2 C#5:1 | E5:2 B4:1 | D5:2 G4:1 | C#6:1/3 D6 C#6 C6:1 C#6 | '
    + 'G5:2 D5:1 | F#5:2 C#5:1 | E5:2 A4:1 | D6:1/3 E6 D6 C#6:1 D6 | '
    + 'F#5:2 C#5:1 | E5:2 B4:1 | D5:2 G4:1 | C#5:1/3 D5 C#5 C5:1 C#5 | '
    + 'G5:2 D5:1 | G5:2 Eb5:1 | G5:2 E5:1 | A5:.5 A4 B4 C#5 D5 E5',
  c: 'D | D | A7 | A7 | G | A7 | D | D | D | D | A7 | A7 | Gm | Baug | C | A7',
};
const flowers3 = {
  m: 'F#5:2 C#5:1 | E5:2 B4:1 | D5:2 G4:1 | C#6:1/3 D6 C#6 C6:1 C#6 | '
    + 'G5:2 D5:1 | F#5:2 C#5:1 | E5:2 A4:1 | D6:1/3 E6 D6 C#6:1 D6 | '
    + 'F#5:2 C#5:1 | E5:2 B4:1 | D5:2 G4:1 | C#5:1/3 D5 C#5 C5:1 C#5 | '
    + 'B5:2 A5:1 | B5:2 A5:1 | C#6:.5 . E5 F#5 G5 G#5 | A5:.5 G4 E4 C#4 B3 Bb3',
  c: 'D | D | A7 | A7 | G | A7 | D | D | D | D | A7 | A7 | F | F7 | A7 | A7 A7 C7',
};
const flowers4 = {
  m: 'F#4:2 E4:1 | D4:.5 . C#5:1/3 D5 C#5 A4:.5 . | B4:1/3 C#5 B4 G4:.5 . C#5 . | D5:.5 . C#5:1/3 D5 C#5 A4:.5 . | '
    + 'B4:1/3 C#5 B4 G4:.5 . C#5 . | D5:1 . C#5 | D5:1 . C#5 | D5:1 .:2 | '
    + 'A5:1 .:2 | D6:1 .:2',
  c: 'A7 | D | G G A7 | D | G G A7 | D D A7 | D D A7 | D | A7 | D',
};
const stars0 = {
  m: 'C5:2 B4:1.5 C5:.5 | A4:1 C5:2 D5:1 | Eb5:1 E5 F5 F#5 | G5:1 . G4:2',
  c: 'C | F | Fm | G7',
};
const stars1 = {
  m: 'E5:1 .:.5 E5 E5:1 E5 | E5:1 .:.5 E5 F5:1 F5 | D5:.5 C#5 D5 E5 D5:1 C5 | B4:1 A4 B4 G4 | '
    + 'G4:1 .:.5 G4 G4:1 G4 | G4:1 .:.5 G#4 G#4:1 G#4 | A4:.5 G#4 A4 C5 B4:1 A4 | G#4:3 G#4:1 | '
    + 'G4:1 .:.5 G4 C5:1 A4 | G4:1 F#4 G4 E4 | D4:1 G3:.5 F#3 G3 F#3 G3:1 | D4:1 G3:.5 F#3 G3 F#3 G3:1 | '
    + 'G4:1 .:.5 G4 C5:1 .:.5 A4 | G4:1 F#4 G4 Eb4 | D4:1 F#4:.5 E4 F#4 E4 F#4:1 | G4:1 . G4:2',
  c: 'C E7 | Am Dm | G D7 | G G7 | C G7 | C E7 | Am | E7 | C | C | G7 | G7 | C | C C C Cm | D7 | G G7',
};
const stars2 = {
  m: 'E5:2 A5:1.5 G5:.5 | B4:2 A4 | G4:2 F5 | E5:2 D4:1.5 E4:.5 | '
    + 'F4:1 A4:2 C5:1 | D5:2 C5 | E4:4 | D4:2 G5:1.5 F5:.5 | '
    + 'E5:2 A5:1 G5 | B4:2 A4 | G4:2 F5 | E5:2 D4:1.5 E4:.5 | '
    + 'F4:1 A4 D5:1.5 C5:.5 | E4:1 G4 C5:1.5 E4:.5 | D4:4',
  c: 'C | G7 | G7 | C Dm | F | D7 | C | G7 | C | G7 | G7 | C Dm | F | C | G7',
};
const stars3 = {
  m: 'C5:2 Bb4:1 A4 | A4:2 G#4:1 A4 | A4:1 C5:.5 F5 A5 F5 A5 C6 | F6:1 . G#4 A4 | '
    + 'A4:2 G#4:1 A4 | C5:2 A4:1.5 C5:.5 | Bb4:4 | G4:2 G4 | '
    + 'G4:2 F#4:1 G4 | G4:2 F#4:1 G4 | Bb4:4 | ~:2 A4:1 G4 | '
    + 'A4:1 C5:3 | D5:3 D5:1 | G4:4 | ~:2 C5',
  c: 'F | F | F | F | F | F | C7 | C7 | C7 | C7 | C7 | C7 | F | Bb | C7 | C7 Caug',
};
const stars4 = {
  m: 'C5:2 Bb4:1 A4 | A4:2 G#4:1 A4 | A4:1 C5:.5 F5 A5 F5 A5 C6 | D6:1 . G#4 A4 | '
    + 'A4:2 G#4:1 A4 | Bb4:1 A4 G4 E4 | G4:4 | F4:2 F4 | '
    + 'F4:2 E4:1 F4 | G#4:2 G4:1 F4 | F5:4 | ~:1 F4 G4 A4 | '
    + 'C5:1 F4 G4 A4 | C5:1 C4 D4 A4 | G4:4',
  c: 'F | F | F | F | A7 | A7 | Dm | Dm | Bbm | Fdim | F | F | F | F C7 | C7',
};
const tell0 = {
  m: '.:1.5 D4:.25 D4 | D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 D4:.25 D4 | D4:.5 D4:.25 D4 G4:.5 B4:.25 B4 | '
    + 'A4:.5 F#4 D4 D4:.25 D4 | D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 G4:.25 B4 | D5:1.25 C5:.25 B4 A4 | '
    + 'G4:.5 B4 G4 D4:.25 D4',
  c: 'G | G | G | G | D7 | G | G | G | G',
};
const tell1 = {
  m: 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 D4:.25 D4 | D4:.5 D4:.25 D4 G4:.5 B4:.25 B4 | A4:.5 F#4 D4 D4:.25 D4 | '
    + 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 G4:.25 B4 | D5:1.25 C5:.25 B4 A4 | G4:.5 B4 G4 B4:.25 B4',
  c: 'G | G | G | D7 | G | G | G | G',
};
const tell2 = {
  m: 'B4:.5 B4:.25 B4 B4:.5 B4:.25 B4 | B4:.5 E5 B4 E5 | B4:.5 E5 B4 A4 | G4:.5 F#4 E4 B4:.25 B4 | '
    + 'B4:.5 B4:.25 B4 B4:.5 B4:.25 B4 | B4:.5 E5 B4 E5 | B4:.5 E5 D5 C#5 | D5:.5 C#5 D5 B4:.25 B4 | '
    + 'B4:.5 B4:.25 B4 B4:.5 B4:.25 B4 | B4:.5 E5 B4 E5 | B4:.5 E5 B4 A4 | G4:.5 F#4 E4 B4:.25 B4 | '
    + 'B4:.5 B4:.25 B4 B4:.5 B4:.25 B4 | B4:.5 E5 B4 E5 | B4:.5 E5 D5 C#5 | D5:.5 .:1 D4:.25 D4',
  c: 'Em | Em | Em | Em | Em | Em | G | D7 | Em | Em | Em | Em | Em | Em | G | D7',
};
const tell3 = {
  m: 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 D4:.25 D4 | D4:.5 D4:.25 D4 G4:.5 B4:.25 B4 | A4:.5 F#4 D4 D4:.25 D4 | '
    + 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 G4:.25 B4 | D5:1.25 C5:.25 B4 A4 | G4:.5 B4 G4 D4:.25 D4 | '
    + 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 D4:.25 D4 | D4:.5 D4:.25 D4 G4:.5 B4:.25 B4 | A4:.5 F#4 D4 D4:.25 D4 | '
    + 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 G4:.25 B4 | D5:1.25 C5:.25 B4 A4 | G4:.5 B4 G4 .',
  c: 'G | G | G | D7 | G | G | G | G | G | G | G | D7 | G | G | G | G',
};
const tell4 = {
  m: 'B4:.5 B4:.25 B4 B4:.5 B4:.25 B4 | B4:.5 E5 B4 E5 | B4:.5 E5 B4 A4 | G4:.5 F#4 E4 B4:.25 B4 | '
    + 'B4:.5 B4:.25 B4 B4:.5 B4:.25 B4 | B4:.5 E5 B4 E5 | B4:.5 E5 D5 C#5 | D5:.5 C#5 D5 B4:.25 B4',
  c: 'Em | Em | Em | Em | Em | Em | G | D7',
};
const tell5 = {
  m: 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 D4:.25 D4 | D4:.5 D4:.25 D4 G4:.5 B4:.25 B4 | A4:.5 F#4 D4 D4:.25 D4 | '
    + 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 G4:.25 B4 | D5:1.25 C5:.25 B4 A4 | G4:.5 B4 G4 D4:.25 D4',
  c: 'G | G | G | D7 | G | G | G | G',
};
const tell6 = {
  m: 'D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | G4:.5 A4 B4 D4:.25 D4 | D4:.5 D4:.25 D4 D4:.5 D4:.25 D4 | B4:.5 C5 D5 . | '
    + 'G4:.5 A4 B4 . | B3:.5 C4 D4 . | .:2 | D4:.25 Eb4 E4 F4 F#4 G4 G#4 A4 | '
    + 'Bb4:.25 B4 C5 C#5 D5 Eb5 E5 F#5 | G5:.5 F#5 G5 F#5 | G5:.5 F#5 G5 F#5',
  c: 'G | G | G | D7 | G | G | D7 | D7 | D7 | G | G',
};
const bumblebee0 = {
  m: 'E4:.25 Eb4 D4 C#4 D4 C#4 C4 B3 | E4:.25 Eb4 D4 C#4 D4 C#4 C4 B3 | E4:.25 Eb4 D4 C#4 C4 F4 E4 Eb4 | E4:.25 Eb4 D4 C#4 C4 C#4 D4 Eb4 | '
    + 'E4:.25 Eb4 D4 C#4 C4 F4 E4 Eb4 | E4:.25 Eb4 D4 C#4 C4 C#4 D4 Eb4 | E4:.25 Eb4 D4 C#4 D4 C#4 C4 B3 | C4:.25 C#4 D4 Eb4 E4 F4 E4 Eb4 | '
    + 'E4:.25 Eb4 D4 C#4 D4 C#4 C4 B3 | C4:.25 C#4 D4 Eb4 E4 F#4 G4 G#4 | A4:.25 G#4 G4 F#4 F4 Bb4 A4 G#4 | A4:.25 G#4 G4 F#4 F4 F#4 G4 G#4 | '
    + 'A4:.25 G#4 G4 F#4 F4 Bb4 A4 G#4 | A4:.25 G#4 G4 F#4 F4 F#4 G4 G#4 | A4:.25 G#4 G4 F#4 G4 F#4 F4 E4 | F4:.25 F#4 G4 G#4 A4 Bb4 A4 G#4 | '
    + 'A4:.25 G#4 G4 F#4 G4 F#4 F4 E4 | F4:.25 F#4 G4 G#4 A4 Bb4 A4 G#4',
  c: 'E7 | E7 | Am | Am D7 | Am | Am D7 | Am Dm | Am E7 | Am Dm | Am E7 | A7 Dm | Dm G | Am Dm | Dm G | Dm Gm | Dm A7 | Dm Gm | Dm A7',
};
const bumblebee1 = {
  m: 'A4:.25 A3 A3 A3 A3 A3 A4 A3 | Bb3:.25 A3 Bb3 Bb4 Bb3 A3 Bb3 Bb4 | A3:.25 A4 A4 A4 A4 A4 A4 A4 | Bb4:.25 A4 Bb4 Bb5 Bb4 A4 Bb4 Bb5 | '
    + 'A5:.25 Bb4 A4 G#4 A4 Bb4 A4 G#4 | A4:.25 Bb4 A4 G#4 A4 Bb4 A4 G#4 | A4:.25 Bb4 B4 C5 C#5 C5 B4 Bb4 | A4:.25 Bb4 B4 C5 C#5 C5 B4 Bb4 | '
    + 'A4:.25 D4 D4 D4 D4 D4 D4 D4 | Eb4:.25 D4 Eb4 Eb5 Eb4 D4 Eb4 Eb5 | D4:.25 D5 D5 D5 D5 D5 D5 D5 | Eb5:.25 D5 Eb5 Eb6 Eb5 D5 Eb5 Eb6 | '
    + 'D6:.25 Eb5 D5 C#5 D5 Eb5 D5 C#5 | D5:.25 Eb5 D5 C#5 D5 Eb5 D5 C#5 | D5:.25 Eb5 E5 F5 F#5 F5 E5 Eb5 | D5:.25 Eb5 E5 F5 F#5 F5 E5 Eb5',
  c: 'Dm | Bb7 | Dm | Bb7 | A Bb7 | A | Faug | Faug | D | Eb7 | D | Eb7 | Eb7 | Eb7 | Daug | Daug',
};
const bumblebee2 = {
  m: 'E6:.25 Eb6 D6 C#6 D6 C#6 C6 B5 | C6:.25 B5 Bb5 A5 G#5 G5 F#5 F5 | E5:.25 F5 E5 Eb5 E5 F5 E5 Eb5 | E5:.25 F5 E5 Eb5 E5 F5 E5 Eb5 | '
    + 'E5:.25 F5 E5 Eb5 . F4 E4 Eb4 | E4:.25 F4 E4 Eb4 E4 F4 E4 Eb4 | E4:.25 Eb4 D4 C#4 D4 C#4 C4 B3 | C4:.25 B3 Bb3 A3 G#3 G3 F#3 F3',
  c: 'E7 | E7 | E7 | E7 | E7 | E7 | Am Dm | Am',
};
const bumblebee3 = {
  m: 'E3:.25 F3 F#3 G3 G#3 A3 Bb3 B3 | C4:.25 C#4 D4 Eb4 E4 F4 F#4 G4 | G#4:.25 A4 Bb4 B4 C5 C#5 D5 Eb5',
  c: 'E7 | E7 | E7',
};
const bumblebee4 = {
  m: 'E5:.25 F5 E5 Eb5 E5 F5 E5 Eb5 | E5:.25 Eb5 D5 C#5 C5 F5 E5 Eb5 | E5:.25 Eb5 D5 C#5 C5 C#5 D5 Eb5 | E5:.25 Eb5 D5 C#5 C5 F5 E5 Eb5 | '
    + 'E5:.25 Eb5 D5 C#5 C5 C#5 D5 Eb5 | E5:.25 Eb5 D5 C#5 D5 C#5 C5 B4 | C5:.25 C#5 D5 Eb5 E5 F5 E5 Eb5 | E5:.25 Eb5 D5 C#5 D5 C#5 C5 B4 | '
    + 'C5:.25 C#5 D5 Eb5 E5 F#5 G5 G#5 | A5:.25 G#5 G5 F#5 F5 Bb5 A5 G#5 | A5:.25 G#5 G5 F#5 F5 F#5 G5 G#5 | A5:.25 G#5 G5 F#5 F5 Bb5 A5 G#5 | '
    + 'A5:.25 G#5 G5 F#5 F5 F#5 G5 G#5 | A5:.25 G#5 G5 F#5 G5 F#5 F5 E5 | F5:.25 F#5 G5 G#5 A5 Bb5 A5 G#5 | A5:.25 G#5 G5 F#5 F5 F#5 G5 G#5 | '
    + 'A5:.25 B5 C6 D6 E6 F6 E6 Eb6',
  c: 'Am | Am | Am Dm | Am | Am D7 | Am Dm | Am E7 | Am Dm | Am E7 | A7 Dm | Dm G7 | Dm | Dm G7 | Dm Gm | Dm A7 | Dm | Am E',
};
const bumblebee5 = {
  m: 'E6:.5 G#5:.25 A5 Bb5 B5 C6 C#6 | D6:.25 C#6 C6 B5 C6 B5 Bb5 A5 | G#5:.25 A5 Bb5 B5 C6 C#6 D6 Eb6 | E6:.25 F6 E6 Eb6 E6 F6 E6 Eb6 | '
    + 'E6:.5 G#5:.25 A5 Bb5 B5 C6 C#6 | D6:.25 C#6 C6 B5 C6 B5 Bb5 A5 | G#5:.25 A5 Bb5 B5 C6 C#6 D6 Eb6 | E6:.25 F6 E6 Eb6 E6 F#6 G6 G#6',
  c: 'Am | Dm | Am | E | Am | Dm | Am | E',
};
const rhapsody0 = {
  m: '.:1.5 G3:.25 G3 | C4:.5 . C4:1 | ~:.25 B3 C4 D4 Eb4 G#3 Eb4 D4 | C4:1 C4:.75 B3:.25 | '
    + 'C4:1.5 .:.25 D4 | Eb4:.5 . Eb4:1 | ~:.25 D4 Eb4 F4 G4 D4 G4 F4 | Eb4:1 Eb4:.75 D4:.25 | '
    + 'Eb4:1 G4 | C5:.5 . C5:1 | ~:.25 B4 C5 D5 Eb5 G#4 Eb5 D5 | C5:.5 . C5:.75 B4:.25 | '
    + 'C5:1.75 Eb5:.25',
  c: '- | Cm | G# | Cm | Cm | Eb | Bb7 | Eb | Eb G7 | Cm | Fm | Cm | Cm',
};
const rhapsody1 = {
  m: 'D5:.75 G4:.25 B4:.75 C5:.25 | D5:.75 F5:.25 Eb5:.75 D5:.25 | C5:.75 G4:.25 C5:.75 D5:.25 | Eb5:.75 G5:.25 F5:.75 Eb5:.25 | '
    + 'D5:.5 G4 B4 C5 | D5:.5 F5 Eb5 D5 | C5:.5 . C5:.75 D5:.25 | Eb5:.5 G4 C5:1',
  c: 'G7 | G7 | Cm | Cm | G7 | G7 | Cm | Cm',
};
const rhapsody2 = {
  m: 'D5:.375 Eb5:.125 F5:.375 G5:.125 G#5:.375 G5:.125 Bb5:.375 G#5:.125 | G5:.5 G4 A4 B4 | C5:.375 B4:.125 C5:.375 D5:.125 Eb5:.375 D5:.125 Eb5:.375 F5:.125 | F#5:.375 G5:.125 G#5:.375 G5:.125 F5:.375 Eb5:.125 D5:.375 C5:.125 | '
    + 'D5:.375 Eb5:.125 F5:.375 G5:.125 G#5:.375 G5:.125 Bb5:.375 G#5:.125 | G5:.5 G4 A4 B4 | C5:2',
  c: 'G7 | G7 | Cm | Cm | G7 | G7 | C',
};
const rhapsody3 = {
  m: 'B4:.5 C5 Bb4:.75 C5:.25 | B4:.5 C5 Bb4:.75 C5:.25 | B4:.5 C5 A4:.75 C5:.25 | B4:.5 C5 A4:.75 C5:.25 | '
    + 'B4:.5 C5 D5:.75 C5:.25 | B4:.5 C5 D5:.75 C5:.25 | B4:.5 C5 F5:.75 C5:.25 | B4:.5 C5 F5:.75 C5:.25',
  c: 'C7 | C7 | F | F | C7 | C7 | F | F',
};
const rhapsody4 = {
  m: 'D5:.5 Bb4 F4 D4 | F4:.5 Bb4 D5 F5 | C5:.5 A4 F4 C4 | F4:.5 A4 C5:1 | '
    + 'D5:.5 Bb4 F4 D4 | F4:.5 Bb4 D5 F5 | C5:.5 A4 F4 C4 | F4:.5 A4 C5:1',
  c: 'Bb | Bb | F | F | Bb | Bb | F | F',
};
const rhapsody5 = {
  m: 'D5:.5 . G4:1 | ~:.5 A4 Bb4 G4 | C5:.5 . F4:1 | ~:.5 G4 A4 F4 | '
    + 'E4:.5 F4 G4 A4 | Bb4:.5 C5 D5 E5 | F5:.5 E5 F5 G5 | A5:.5 G5 A5 F5',
  c: 'C7 | C7 | F | F | C7 | C7 | F | F',
};
const rhapsody6 = {
  m: 'F6:.5 . D5:1 | ~:.5 E5 F5 D5 | E6:.5 . C5:1 | ~:.5 D5 E5 C5 | '
    + 'B4:.5 C5 D5 E5 | F5:.5 G5 A5 B5 | C6:.5 B5 C6 D6 | E6:.5 D6 E6 C6',
  c: 'G7 | G7 | C | C | G7 | G7 | C | C',
};
const rhapsody7 = {
  m: 'C5:1 E5 | A5:1.5 G5:.5 | F5:.5 E5 Eb5 D5 | C#5:.5 C5 B4 C5 | '
    + 'C5:1 E5 | A5:1.5 G5:.5 | F5:.5 E5 D5 C5',
  c: 'C7 | C7 | F | F | C7 | C7 | F',
};
const czardas0 = {
  m: '.:.5 A3 Bb3 A3 | A4:2 | ~:.5 F4 F4 G4 | F4:.5 E4 Bb4:1 | '
    + '~:1.5 Bb3:.5 | Bb3:.5 A3 C#4 E4 | G4:.5 G4 F4 C#4 | E4:.5 D4 D4:.25 C#4 D4 E4 | '
    + 'F4:.5 A3 Bb3 A3 | A4:2 | ~:.5 F4 F4 G4 | F4:.5 E4 Bb4:1 | '
    + '~:1.5 Bb3:.5 | Bb3:.5 A3 D4 C#4 | G4:1.5 F4:.5 | E4:.5 D4 D4 C#4 | '
    + 'D4:1 .',
  c: '- | Dm | Dm | Gm | Gm | A7 | A7 | Dm | Dm | Dm | Dm | Gm | Gm | A7 | A7 | Dm A7 | Dm',
};
const czardas1 = {
  m: 'D5:.5 D6 . Bb5 | .:.5 A5 . F5 | E5:.5 D5:1 C#5:.5 | D5:1.5 .:.5 | '
    + 'D5:.25 E5 F5 E5 D5 E5 F5 E5 | D5:.25 E5 F5 E5 D5 E5 F5 D5 | F5:.5 E5:1 Eb5:.5 | E5:1.5 .:.5 | '
    + 'G5:.25 A5 Bb5 A5 G5 A5 Bb5 A5 | G5:.25 A5 Bb5 A5 G5 Bb5 A5 G5 | F5:.25 G5 A5 G5 F5 G5 A5 G5 | F5:.25 G5 A5 G5 F5 A5 G5 F5 | '
    + 'A4:.25 B4 C#5 D5 E5 F5 G5 A5 | Bb5:.25 A5 G5 F5 E5 D5 C#5 E5 | E5:.5 D5:1 C#5:.5 | D5:1.5 .:.5',
  c: 'Dm | Dm | Dm | Dm | Dm | Dm | Gm | Gm | Gm | Gm | Dm | Dm | A7 | A7 | Dm A7 | Dm',
};
const czardas2 = {
  m: 'D5:.5 D6 . Bb5 | .:.5 A5 . F5 | E5:.5 D5:1 C#5:.5 | D5:1.5 .:.5 | '
    + 'D5:.25 E5 F5 E5 D5 E5 F5 E5 | D5:.25 E5 F5 E5 D5 E5 F5 D5 | F5:.5 E5:1 Eb5:.5 | E5:1.5 .:.5 | '
    + 'G5:.25 A5 Bb5 A5 G5 A5 Bb5 A5 | G5:.25 A5 Bb5 A5 G5 Bb5 A5 G5 | F5:.25 G5 A5 G5 F5 G5 A5 G5 | F5:.25 G5 A5 G5 F5 A5 G5 F5 | '
    + 'A4:.25 B4 C#5 D5 E5 F5 G5 A5 | Bb5:.25 A5 G5 F5 E5 D5 C#5 E5 | E5:.5 D5:1 C#5:.5 | D5:1.5 .:.5',
  c: 'Dm | Dm | Dm | Dm | Dm | Dm | Gm | Gm | Gm | Gm | Dm | Dm | A7 | A7 | Dm A7 | Dm',
};
const czardas3 = {
  m: 'C5:.25 B4 C5 E5 G5 Bb5 G5 E5 | C5:.25 B4 C5 E5 G5 Bb5 G5 E5 | Bb4:.25 A4 Bb4 C5 D5 E5 F5 G5 | A5:1.5 .:.5 | '
    + 'A4:.25 G#4 A4 C#5 E5 G5 E5 C#5 | A4:.25 G#4 A4 C#5 E5 G5 E5 C#5 | A4:.25 G#4 A4 B4 C#5 D5 E5 D5 | F5:1.5 .:.5 | '
    + 'Bb5:.25 A5 G5 A5 Bb5 A5 G5 A5 | Bb5:.25 A5 G5 A5 Bb5 A5 G5 Bb5 | A5:.25 G5 F5 G5 A5 G5 F5 G5 | A5:.25 G5 F5 G5 A5 G5 F5 A5 | '
    + 'A4:.25 B4 C#5 D5 E5 F5 G5 A5 | Bb5:.25 A5 G5 F5 E5 D5 C#5 E5 | E5:.5 D5:1 C#5:.5 | D5:1.5 .:.5',
  c: 'C7 | C7 | F | F | A7 | A7 | Dm | Dm | Gm | Gm | Dm | Dm | A7 | A7 | Dm A7 | Dm',
};
const czardas4 = {
  m: 'D5:1 A4:.75 A4:.25 | B4:.5 A4 G4 F#4 | F#4:.5 E4 E4:.25 Eb4 E4 G4 | B4:1.5 .:.5 | '
    + 'B4:.75 C#4:.25 C#4:.5 E5 | E5:.75 G4:.25 G4:.5 G4 | G4:.5 F#4 F#4:.25 E4 F#4 G4 | A4:2',
  c: 'D | D Daug | G | G | A7 | A7 | D | D',
};
const czardas5 = {
  m: 'D5:.5 D6:1 B5:.5 | ~:.5 A5:1 F#5:.5 | E5:.5 D5:1 C#5:.5 | D5:1.5 .:.5 | '
    + 'D5:.25 E5 F#5 E5 D5 E5 F#5 E5 | D5:.25 E5 F#5 E5 D5 E5 F#5 D5 | F#5:.5 E5:1 Eb5:.5 | E5:1.5 .:.5 | '
    + 'G5:.25 A5 B5 A5 G5 A5 B5 A5 | G5:.25 A5 B5 A5 G5 A5 B5 G5 | F#5:.25 G5 A5 G5 F#5 G5 A5 G5 | F#5:.25 G5 A5 G5 F#5 G5 A5 F#5 | '
    + 'E5:.25 F#5 G#5 F#5 E5 F#5 G#5 F#5 | E5:.25 F#5 G#5 F#5 E5 F#5 G#5 E5 | A5:.5 A5:1 A5:.5 | ~:.5 A4:1 A4:.5',
  c: 'D | D | D | D | D | D | Em | Em | Em | Em | D | D | E7 | E7 | A7 | A7',
};
const czardas6 = {
  m: 'D5:.5 D6:1 B5:.5 | ~:.5 A5:1 F#5:.5 | E5:.5 D5:1 C#5:.5 | D5:1.5 .:.5 | '
    + 'D5:.25 E5 F#5 E5 D5 E5 F#5 E5 | D5:.25 E5 F#5 E5 D5 E5 F#5 D5 | F#5:.5 E5:1 Eb5:.5 | E5:1.5 .:.5 | '
    + 'G5:.25 A5 B5 A5 G5 A5 B5 A5 | G5:.25 A5 B5 A5 G5 A5 B5 G5 | F#5:.25 G5 A5 G5 F#5 G5 A5 G5 | F#5:.25 G5 A5 G5 F#5 G5 A5 F#5 | '
    + 'E5:.25 Eb5 E5 F#5 G5 F#5 G5 A5 | B5:.25 A5 G#5 A5 G#5 A5 B5 C#6 | D6:1 . | A5:1 .',
  c: 'D | D | D | D | D | D | Em | Em | Em | Em | D | D | Em | A7 | D | A7',
};

export const SONGS = [
  {
    id: 'habanera', style: 'classical', title: 'Carmen: Habanera', by: 'Georges Bizet', level: 2, bpb: 4,
    blurb: 'Slides downhill one half step at a time and dares you to follow.',
    sections: [
      { name: 'Rebellious Bird', bpm: 100, lead: habanera0.m, chords: habanera0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'stab' },
      { name: 'Around the Room', bpm: 104, lead: habanera1.m, chords: habanera1.c, drums: 'tango', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Bohemian', harm: true, bpm: 108, lead: habanera2.m, chords: habanera2.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Beware', bpm: 112, lead: j(habanera3.m, 'D5:1 . D5!:2'), chords: j(habanera3.c, 'D'), drums: 'rock', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'cancan', style: 'classical', title: 'Can-Can', by: 'Jacques Offenbach', level: 5, bpb: 4,
    blurb: 'High kicks. Keep the headstock out of the chandelier.',
    sections: [
      { name: 'Curtain', bpm: 148, lead: j(cancan0.m, cancan1.m), chords: j(cancan0.c, cancan1.c), drums: 'sneak', gtr: 'none', bass: 'two', org: 'stab' },
      { name: 'Kick Line', bpm: 156, lead: cancan2.m, chords: cancan2.c, drums: 'rock', gtr: 'stab', bass: 'two', org: 'hold' },
      { name: 'Petticoats', bpm: 160, lead: cancan3.m, chords: cancan3.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Everybody Kicks', tr: 3, ctr: 3, bpm: 168, lead: j(cancan2.m, cancan4.m), chords: j(cancan2.c, cancan4.c), drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
      { name: 'Splits', tr: 5, ctr: 5, bpm: 176, lead: j(cancan5.m, 'E5:1 A4:.5 B4 C#5 E5 D5 F#5', 'D5:1 D5 D5!:2'), chords: j(cancan5.c, 'A7', 'D'), drums: 'punk', gtr: 'open8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'bourree', style: 'classical', title: 'Bourrée in E minor', by: 'J. S. Bach', level: 5, bpb: 4,
    blurb: 'Written for the lute. Borrowed by rock bands ever since.',
    sections: [
      { name: 'By Lute', bpm: 96, lead: bourree0.m, chords: bourree0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'arp' },
      { name: 'By Amp', bpm: 104, lead: bourree1.m, chords: bourree1.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Second Half', bpm: 108, lead: bourree2.m, chords: bourree2.c, drums: 'rock', gtr: 'stab', bass: 'root8', org: 'hold' },
      { name: 'Down the Stairs', harm: true, bpm: 112, lead: j(bourree3.m, 'E3:2 E4!:2'), chords: j(bourree3.c, 'Em'), drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Once More, Louder', tr: 12, bpm: 118, lead: j(bourree4.m, 'G3:2 E4!:2'), chords: j(bourree4.c, 'G Em'), drums: 'punk', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'flowers', style: 'classical', title: 'Waltz of the Flowers', by: 'Pyotr Ilyich Tchaikovsky', level: 5, bpb: 3,
    blurb: 'The flowers have been told to headbang in three.',
    sections: [
      { name: 'Buds', bpm: 164, lead: flowers0.m, chords: flowers0.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'Petals', bpm: 168, lead: flowers1.m, chords: flowers1.c, drums: 'half', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'Full Bloom', bpm: 172, lead: flowers2.m, chords: flowers2.c, drums: 'rock', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Whole Garden', bpm: 176, lead: flowers3.m, chords: flowers3.c, drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
      { name: 'Last Bouquet', bpm: 180, lead: flowers4.m, chords: flowers4.c, drums: 'punk', gtr: 'stab', bass: 'root8', org: 'stab' },
    ],
  },
  {
    id: 'stars', style: 'classical', title: 'The Stars and Stripes Forever', by: 'John Philip Sousa', level: 6, bpb: 4,
    blurb: 'Fireworks are not included. Please supply your own.',
    sections: [
      { name: 'Attention', bpm: 208, lead: stars0.m, chords: stars0.c, drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
      { name: 'Forward', bpm: 212, lead: stars1.m, chords: stars1.c, drums: 'march', gtr: 'none', bass: 'two', org: 'stab' },
      { name: 'Down the Avenue', bpm: 216, lead: j(stars2.m, 'C4:1 . C5:2'), chords: j(stars2.c, 'C C7'), drums: 'march', gtr: 'stab', bass: 'two', org: 'hold' },
      { name: 'The Tune You Know', bpm: 216, lead: stars3.m, chords: stars3.c, drums: 'half', gtr: 'open', bass: 'two', org: 'hold' },
      { name: 'Fireworks', harm: true, bpm: 220, lead: j(stars4.m, 'F4:1 . F5!:2'), chords: j(stars4.c, 'F'), drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'tell', style: 'classical', title: 'William Tell: Finale', by: 'Gioachino Rossini', level: 7, bpb: 2,
    blurb: 'Hi-ho. Do not let go of the horse.',
    sections: [
      { name: 'Out of the Gate', bpm: 138, lead: tell0.m, chords: tell0.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'First Fence', bpm: 142, lead: tell1.m, chords: tell1.c, drums: 'rock', gtr: 'chug4', bass: 'root8', org: 'stab' },
      { name: 'Dark Woods', bpm: 144, lead: tell2.m, chords: tell2.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Open Field', bpm: 148, lead: tell3.m, chords: tell3.c, drums: 'punk', gtr: 'gallop', bass: 'gallop', org: 'hold' },
      { name: 'Woods Again', bpm: 148, lead: tell4.m, chords: tell4.c, drums: 'toms', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Home Stretch', tr: 5, ctr: 5, bpm: 152, lead: tell5.m, chords: tell5.c, drums: 'punk', gtr: 'gallop', bass: 'gallop', org: 'hold' },
      { name: 'Photo Finish', bpm: [152, 164], lead: j(tell6.m, 'G4!:2'), chords: j(tell6.c, 'G'), drums: 'punk', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'bumblebee', style: 'classical', title: 'Flight of the Bumblebee', by: 'Nikolai Rimsky-Korsakov', level: 9, bpb: 2,
    blurb: 'There is a bee in the amplifier.',
    sections: [
      { name: 'In Through the Window', bpm: 116, lead: bumblebee0.m, chords: bumblebee0.c, drums: 'sneak', gtr: 'none', bass: 'hold', org: 'stab' },
      { name: 'Around the Lamp', bpm: 120, lead: bumblebee1.m, chords: bumblebee1.c, drums: 'half', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Under the Table', bpm: 122, lead: bumblebee2.m, chords: bumblebee2.c, drums: 'rock', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Everyone Stand Still', bpm: 124, lead: bumblebee3.m, chords: bumblebee3.c, drums: 'toms', gtr: 'open', bass: 'hold', org: 'hold' },
      { name: 'Round Two', bpm: 126, lead: bumblebee4.m, chords: bumblebee4.c, drums: 'drive', gtr: 'stab', bass: 'root8', org: 'stab' },
      { name: 'Up the Curtain', bpm: 128, lead: bumblebee5.m, chords: bumblebee5.c, drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Swatted', bpm: [128, 120], lead: j('A5:.5 . E5 .', 'A4!:2'), chords: j('Am', 'Am'), drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'rhapsody', style: 'classical', title: 'Hungarian Rhapsody No. 2', by: 'Franz Liszt', level: 8, bpb: 2,
    blurb: 'Starts with a frown, ends with a chase. Cartoon cats know this one.',
    sections: [
      { name: 'Grand Entrance', bpm: 78, lead: rhapsody0.m, chords: rhapsody0.c, drums: 'half', gtr: 'open', bass: 'hold', org: 'hold' },
      { name: 'Tiptoe', bpm: 112, lead: rhapsody1.m, chords: rhapsody1.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'Faster Feet', bpm: 118, lead: rhapsody2.m, chords: rhapsody2.c, drums: 'rock', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'The Door Opens', bpm: 138, lead: rhapsody3.m, chords: rhapsody3.c, drums: 'rock', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Running', bpm: 146, lead: rhapsody4.m, chords: rhapsody4.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Running Further', bpm: 152, lead: rhapsody5.m, chords: rhapsody5.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Up the Walls', bpm: 156, lead: rhapsody6.m, chords: rhapsody6.c, drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
      { name: 'Off the Roof', bpm: [160, 176], lead: j(rhapsody7.m, 'F5:.5 C5 F5 A5', 'F5!:2'), chords: j(rhapsody7.c, 'F', 'F'), drums: 'punk', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'czardas', style: 'classical', title: 'Csárdás', by: 'Vittorio Monti', level: 8, bpb: 2,
    blurb: 'First you cry, then you dance. There is no middle setting.',
    sections: [
      { name: 'One Candle', bpm: 72, lead: czardas0.m, chords: czardas0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Boots On', bpm: 138, lead: czardas1.m, chords: czardas1.c, drums: 'rock', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Boots Faster', bpm: 150, lead: czardas2.m, chords: czardas2.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Sparks', bpm: 152, lead: czardas3.m, chords: czardas3.c, drums: 'punk', gtr: 'stab', bass: 'root8', org: 'hold' },
      { name: 'A Deep Breath', bpm: 88, lead: czardas4.m, chords: czardas4.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Table Dancing', bpm: 156, lead: czardas5.m, chords: czardas5.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Out of Breath', bpm: [160, 172], lead: j(czardas6.m, 'D5!:2'), chords: j(czardas6.c, 'D'), drums: 'punk', gtr: 'open8', bass: 'octave', org: 'hold' },
    ],
  },
];
