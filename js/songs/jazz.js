// Jazz, blues and rags, including six songs from 1931 that became public domain in 2027.
// Melodies and chords are public domain in the US and were converted from OpenBook (see README).
// The arrangements, section names, intros and endings are original to Fret Lab.
// Notation: core/notation.js. Band styles: songs/arranger.js. m is the melody, c the chords.

const j = (...a) => a.join(' | ');

const saints0 = {
  m: '.:1 F4 A4 Bb4 | C5:3 .:1 | .:1 F4 A4 Bb4 | C5:3 .:1 | '
    + '.:1 F4 A4 Bb4 | C5:2 A4 | F4:2 A4 | G4:3 .:1 | '
    + '.:1 A4 A4 G4 | F4:3 F4:1 | A4:2 C5 | C5:1 Bb4:3 | '
    + '.:1 Bb4 A4 Bb4 | C5:2 A4 | F4:2 G4 | F4:3 .:1 | '
    + '.:1 F4 A4 Bb4',
  c: '- | F | F | F | F | F | F | C7 | C7 | F | F7 | Bb | Bbm | F D7 | Gm7 C7 | F | C7',
};
const saints1 = {
  m: 'C5:3 .:1 | .:1 F4 A4 Bb4 | C5:3 .:1 | .:1 F4 A4 Bb4 | '
    + 'C5:2 A4 | F4:2 A4 | G4:3 .:1 | .:1 A4 A4 G4 | '
    + 'F4:3 F4:1 | A4:2 C5 | C5:1 Bb4:3 | .:1 Bb4 A4 Bb4 | '
    + 'C5:2 A4 | F4:2 G4 | F4:3 .:1',
  c: 'F | F | F | F | F | F | C7 | C7 | F | F7 | Bb | Bbm | F D7 | Gm7 C7 | F',
};
const saints2 = {
  m: 'C5:3 .:1 | .:1 F4 A4 Bb4 | C5:3 .:1 | .:1 F4 A4 Bb4 | '
    + 'C5:2 A4 | F4:2 A4 | G4:3 .:1 | .:1 A4 A4 G4 | '
    + 'F4:3 F4:1 | A4:2 C5 | C5:1 Bb4:3 | .:1 Bb4 A4 Bb4 | '
    + 'C5:2 A4 | F4:2 G4 | F4:4 | ~:1 .:3',
  c: 'F | F | F | F | F | F | C7 | C7 | F | F7 | Bb | Bbm | F D7 | Gm7 C7 | F | F',
};
const infirmary0 = {
  m: '.:2.5 D4:1 F4:.5 | A4:1 A4:.5 A4 G4:2 | A4:.5 F4 D4:2 D4:.5 F4 | A4:1.5 A4:.5 D5:1.5 C5:.5 | '
    + 'A4:2 .:1 D4:.5 F4 | A4:1 A4:.5 A4 G4:2 | A4:.5 F4 D4:2 .:.5 D4 | F4:1.5 F4:.5 A4:1.5 F4:.5 | '
    + 'D4:2 .:1 D4:.5 F4',
  c: '- | Dm A7 | Dm A7 | Dm Edim | A7 Bdim Cdim A7 | Dm A7 | Dm G | Bb7 A7 | Dm A7',
};
const infirmary1 = {
  m: 'A4:1 A4:.5 A4 G4:2 | A4:.5 F4 D4:2 D4:.5 F4 | A4:1.5 A4:.5 D5:1.5 C5:.5 | A4:2 .:1 D4:.5 F4 | '
    + 'A4:1 A4:.5 A4 G4:2 | A4:.5 F4 D4:2 .:.5 D4 | F4:1.5 F4:.5 A4:1.5 F4:.5 | D4:2 .:1 D4:.5 F4',
  c: 'Dm A7 | Dm A7 | Dm Edim | A7 Bdim Cdim A7 | Dm A7 | Dm G | Bb7 A7 | Dm A7',
};
const infirmary2 = {
  m: 'A4:1 A4:.5 A4 G4:2 | A4:.5 F4 D4:2 D4:.5 F4 | A4:1.5 A4:.5 D5:1.5 C5:.5 | A4:2 .:1 D4:.5 F4 | '
    + 'A4:1 A4:.5 A4 G4:2 | A4:.5 F4 D4:2 .:.5 D4 | F4:1.5 F4:.5 A4:1.5 F4:.5',
  c: 'Dm A7 | Dm A7 | Dm Edim | A7 Bdim Cdim A7 | Dm A7 | Dm G | Bb7 A7',
};
const stlouis0 = {
  m: '.:2.5 D5:.5 D5 D5 | D5:.5 D5:3.5 | .:.5 C5 C5 C#5 D5 Bb4:1.5 | A4:4 | '
    + '~:2.5 C5:.5 C5 C5 | C5:.5 C5:3.5 | .:.5 C5 C5 C#5 D5 A4:1.5 | G4:2 A4 | '
    + 'D5:2 C5',
  c: '- | Gm | Cm | D7 | D7 | D7 | D7 | Gm A7 | D D7',
};
const stlouis1 = {
  m: 'B4:.5 D5 B4 G4:2.5 | .:.5 Eb4 E4 G4 Bb4:1.5 A4:.5 | G4:4 | ~:3 .:1 | '
    + '.:.5 E4 G4 A4:2.5 | .:.5 E4 G4 A4 Bb4:1.5 A4:.5 | G4:4 | ~:2 . | '
    + 'F#4:.5 A4 F#4 D4:2.5 | .:1 Bb4:.5 Bb4 Bb4:1.5 A4:.5 | G4:4 | ~:2 .',
  c: 'G7 | C | G | G7 | C | C | G | G | D7 | Daug | G | G',
};
const stlouis2 = {
  m: 'D5:.5 D5 D5:3 | .:.5 C5 C5 C#5 D5 Bb4:1.5 | A4:4 | ~:2.5 C5:1 C5:.5 | '
    + 'C5:.5 C5:3.5 | .:1 C5:.5 C#5 D5 A4:1.5 | G4:4 | ~:2 .:1 D5:.5 D5 | '
    + 'D5:.5 D5:3.5 | .:.5 C5 C5 C#5 D5 Bb4:1.5 | A4:4 | ~:2 .:1 C5:.5 C5 | '
    + 'C5:.5 C5:1 C5:2.5 | .:1 C5:.5 C#5 D5:1 A4 | G4:2 A4 | D5:3 Bb4:.5 B4',
  c: 'Gm | Cm Cm Cm C#dim | D7 | D7 | D7 | D7 | Gm | Gm | Gm | Cm7 Cm7 Cm7 C#dim | D7 | D7 | D7 | D7 | Gm A7 | D7',
};
const stlouis3 = {
  m: 'G4:1 Bb4:.5 B4 G4:1 Bb4:.5 B4 | G4:1 Bb4:.5 B4 G4 Bb4 B4 G4 | ~:4 | ~:3 Bb4:.5 B4 | '
    + 'A4:1 G4:.5 E4 G4:1 A4:.5 Bb4 | A4:1 G4:.5 E4 G4 Bb4 B4 G4 | ~:4 | ~:3 Bb4:.5 B4 | '
    + 'D5:1 Bb4:.5 B4 D4 Bb4 B4 C4 | ~:.5 Bb4 B4 D4:1 Bb4:.5 B4 G4 | ~:4 | ~:4',
  c: 'G | G | G | G | C | C | G | G C | G | D7 | G | G',
};
const stlouis4 = {
  m: 'G4:1 Bb4:.5 B4 G4:1 Bb4:.5 B4 | G4:1 Bb4:.5 B4 G4 Bb4 B4 G4 | ~:4 | ~:3 Bb4:.5 B4 | '
    + 'A4:1 G4:.5 E4 G4:1 A4:.5 Bb4 | A4:1 G4:.5 E4 G4 Bb4 B4 G4 | ~:4 | ~:3 Bb4:.5 B4 | '
    + 'D5:1 Bb4:.5 B4 D4 Bb4 B4 C4 | ~:.5 Bb4 B4 D4:1 Bb4:.5 B4 G4',
  c: 'G | G | G | G | C | C | G | G C | G | D7',
};
const rag120 = {
  m: 'Eb5:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:.5 Eb5 D5 C5 Eb5 D5 C5 Eb5 | ~:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:4 | '
    + 'Eb5:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:.5 Eb5 D5 C5 Eb5 D5 C5 Eb5 | ~:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:4 | '
    + 'Eb5:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:.5 Eb5 D5 C5 Eb5 D5 C5 Eb5 | ~:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:4 | '
    + 'G5:2 F5 | D6:2 C6 | Bb5:1 C4 D4:1.5 Eb4:.5 | F4:.5 D4:1 C4 Bb3:1.5',
  c: 'Eb | Eb | Bb7 | Bb7 | Bb7 | Bb7 | Eb | Eb | Eb | Eb | Bb7 | Bb7 | F7 | F7 | Bb7 | Bb7',
};
const rag121 = {
  m: 'Eb5:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:.5 Eb5 D5 C5 Eb5 D5 C5 Eb5 | ~:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:4 | '
    + 'Eb5:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:.5 Eb5 D5 C5 Eb5 D5 C5 Eb5 | ~:.5 D5 C5 Eb5 D5 C5 Eb5 D5 | C5:4 | '
    + 'Eb5:1 Bb4:.5 Eb5:1 Bb4:.5 Eb5:1 | Eb5:1 Bb4:.5 Eb5:1 Bb4:.5 Eb5:1 | Eb5:1 C5:.5 Eb5:1 C5:.5 Eb5:1 | Eb5:3 .:1 | '
    + 'Bb4:1 C5 Eb5 C5 | G5:2 F5 | Eb5:4 | ~:2 Eb6:1 .',
  c: 'Eb | Eb | Bb7 | Bb7 | Bb7 | Bb7 | Eb | Eb | Eb | Eb7 | G# | B7 | Eb Cm7 | F7 Bb7 | Eb | Eb',
};
const rag122 = {
  m: 'Eb5:1 G5:.5 D5:1 G5:.5 C5 G5 | Bb4:.5 G5 Eb5 G5 D5 G5 C5 G5 | D5:1 G#5:.5 C5:1 G#5:.5 B4:1 | Bb4:4 | '
    + 'D5:1 G#5:.5 C5:1 G#5:.5 Bb4 G#5 | D5:1 G#5:.5 C5:1 G#5:.5 Bb4 G#5 | Eb5:1 G5:.5 D5:1 G5:.5 C5 G5 | Bb4:4 | '
    + 'G5:3 G5:1 | G5:3 G5:1 | .:.5 Eb5 F5 F#5:1 F5:.5 Eb5:1 | G5:4 | '
    + 'G5:1 F5 Eb5:.5 C5:1.5 | G5:2 F5 | Eb5:4 | ~:1 . Eb5 .',
  c: 'Eb | Eb | Bb7 | Bb7 | Bb7 | Bb7 | Eb | Eb | Eb | G7 | G# Adim | Eb Cm7 | F7 | Bb7 | Eb | Eb',
};
const rag123 = {
  m: 'Bb5:.5 A5 Bb5 C6 Bb5:1 . | Bb4:.5 A4 Bb4 C5 Bb4:1 . | Bb4:.5 Bb4 B4 B4 C5 C5 C#5 C#5 | D5:1 . Bb5 .',
  c: 'Bb7 | Bb7 | Bb7 | Bb7',
};
const rag124 = {
  m: 'B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | Bb5:.5 B4 C5 Bb5 B4 C5 Bb5:1 | B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | C6:4 | '
    + 'B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | Bb5:.5 B4 C5 Bb5 B4 C5 Bb5:1 | B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | C6:4 | '
    + 'B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | Bb5:.5 B4 C5 Bb5 B4 C5 Bb5:1 | B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | C6:4 | '
    + 'G5:2 F5 | A5:2 G5 | Bb5:.5 Bb4:1 G#4:.5 G#4 G#5 F4 F5 | Bb4:.5 Bb5 B4 B5 C5 C6 D5 D6',
  c: 'Eb | Eb | Bb7 | Bb7 | Bb7 | Bb7 | Eb | Eb | Eb | Eb | Bb7 | Bb7 | F7 | F7 | Bb7 | Bb7',
};
const rag125 = {
  m: 'B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | Bb5:.5 B4 C5 Bb5 B4 C5 Bb5:1 | B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | C6:4 | '
    + 'B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | Bb5:.5 B4 C5 Bb5 B4 C5 Bb5:1 | B4:.5 C5 Bb5 B4 C5 Bb5 B4 C5 | C6:4 | '
    + 'Eb5:1 Bb4:.5 Eb5:1 Bb4:.5 Eb5:1 | Eb5:1 Bb4:.5 Eb5:1 Bb4:.5 Eb5:1 | Eb5:1 C5:.5 Eb5:1 C5:.5 Eb5:1 | Eb5:3 .:1 | '
    + 'Bb5:2 C6:.5 Bb5 G5 Eb5 | G5:2 F5 | Eb5:1 C5:.5 Bb4:1 G4:.5 F4:1',
  c: 'Eb | Eb | Bb7 | Bb7 | Bb7 | Bb7 | Eb | Eb | Eb | Eb7 | G# | B7 | Eb Cm7 | F7 Bb7 | Eb',
};
const georgia0 = {
  m: 'D4:1 E4 F#4 D4 | A4:1 F#4 B4 A4 | D5:2 A4:.5 F#4:1 D4:.5 | ~:4 | '
    + 'D4:1 E4 F4 D4 | A4:1 F4 B4 A4 | D5:2 B4:.5 A4:1 G4:.5 | ~:4 | '
    + 'C4:1 D4 E4 C4 | G4:1 E4 A4 G4 | C5:2 G4:.5 E4:1 C4:.5 | ~:1 C4:.5 D4:1 C4:.5 D4:1 | '
    + 'A4:4 | ~:1 C4:.5 D4:1 C4:.5 D4:1 | A4:2.5 A4:1.5 | G4:1.5 A4:2.5',
  c: 'D7 | D7 | D7 | D7 | G7 | G7 | G7 | G7 | C7 | C7 | C7 | C7 | F | Caug | F | Em7 A7',
};
const georgia1 = {
  m: 'D4:1 E4 F#4 D4 | A4:1 F#4 B4 A4 | D5:2 A4:.5 F#4:1 D4:.5 | ~:4 | '
    + 'D4:1 E4 F4 D4 | A4:1 F4 B4 A4 | D5:2 B4:.5 A4:1 G4:.5 | ~:2 A4 | '
    + 'A4:1.5 A4:2.5 | G4:.5 E4:1 A4:2.5 | A4:1.5 A4:2.5 | G4:.5 E4:1 A4:2.5 | '
    + 'C4:.5 D4:1 F4 A4 C5:.5 | ~:.5 A4 C#5 D5:1.5 A4:1 | G4:2 C5:.5 A4:1 F4:.5 | ~:1 .:3',
  c: 'D7 | D7 | D7 | D7 | G7 | G7 | G7 | A7 | Dm7 | A7 | Dm7 | A7 | F E7 | Eb7 D7 | G7 C7 | F7 F7 E7 Eb7',
};
const georgia2 = {
  m: 'D4:1 E4 F#4 D4 | A4:1 F#4 B4 A4 | D5:2 A4:.5 F#4:1 D4:.5 | ~:4 | '
    + 'D4:1 E4 F4 D4 | A4:1 F4 B4 A4 | D5:2 B4:.5 A4:1 G4:.5 | ~:4 | '
    + 'C4:1 D4 E4 C4 | G4:1 E4 A4 G4 | C5:2 G4:.5 E4:1 C4:.5 | ~:1 C4:.5 D4:1 C4:.5 D4:1 | '
    + 'A4:4 | ~:1 C4:.5 D4:1 C4:.5 D4:1 | A4:2.5 A4:1.5 | G4:1.5 A4:2.5',
  c: 'D7 | D7 | D7 | D7 | G7 | G7 | G7 | G7 | C7 | C7 | C7 | C7 | F | Caug | F | Em7 A7',
};
const georgia3 = {
  m: 'D4:1 E4 F#4 D4 | A4:1 F#4 B4 A4 | D5:2 A4:.5 F#4:1 D4:.5 | ~:4 | '
    + 'D4:1 E4 F4 D4 | A4:1 F4 B4 A4 | D5:2 B4:.5 A4:1 G4:.5 | ~:2 A4 | '
    + 'A4:1.5 A4:2.5 | G4:.5 E4:1 A4:2.5 | A4:1.5 A4:2.5 | G4:.5 E4:1 A4:2.5 | '
    + 'C4:.5 D4:1 F4 A4 C5:.5 | ~:.5 A4 C#5 D5:1.5 A4:1 | G4:2 C5:.5 A4:1 F4:.5 | ~:4',
  c: 'D7 | D7 | D7 | D7 | G7 | G7 | G7 | A7 | Dm7 | A7 | Dm7 | A7 | F E7 | Eb7 D7 | G7 C7 | F',
};
const ritz0 = {
  m: 'C4:1 D4 F4 D4 | F4:.5 E4:1 G4:2.5 | C4:1 D4 F4 D4 | F4:.5 E4:1 G4:2.5 | '
    + 'Eb4:1 F4 G#4 F4 | G#4:.5 G4:1 Bb4:2.5 | Eb4:1 F4 G#4 F4 | G#4:.5 G4:1 Bb4:2.5 | '
    + 'C5:2 G4:1.5 E4:.5 | G4:1 F4 E4:.5 D4:1.5 | C5:2 G4:1.5 E4:.5 | G4:1 F4 E4:.5 D4:1.5 | '
    + 'A4:1 A4 E4 E4 | A4:4 | B4:1 B4 B4:.5 A4 G4:1 | C5:4',
  c: 'F G#dim | Gm7 C7 | F G#dim | Gm7 C7 | G# Bdim | Eb7 | G# Bdim | Eb7 | C C#dim | Dm7 G7 | C C#dim | Dm7 G7 | Am Am7 | D7 | G7 | C7 Caug Caug C7',
};
const ritz1 = {
  m: 'F4:1 G#4 C5 C4:.5 F4 | ~:.5 G#4 C5:1 C4 F4 | G#4:1 C5 C4:.5 F4:1 G#4:.5 | C5:1 C4 E4 G4 | '
    + 'Bb4:4 | ~:2 C5:.5 Bb4 G#4 G4 | F4:4 | .:4 | '
    + 'F4:1 G#4 C5 C4:.5 F4 | ~:.5 G#4 C5:1 C4 F4 | G#4:1 C5 C4:.5 F4:1 G#4:.5 | C5:1 C4 E4 G4 | '
    + 'Bb4:4 | ~:2 C5:.5 Bb4 G#4 G4 | F4:4 | .:4',
  c: 'Fm | Fm | Fm | Fm C7 C7 C7 | C7 | C7 | Fm | C#7 C7 | Fm | Fm | Fm | Fm C7 C7 C7 | C7 | C7 | Fm | C# F7',
};
const ritz2 = {
  m: 'Bb4:1 C5 C#5 Eb5 | F5:1 Eb5 C#5 C5 | Bb4:1 .:.5 Bb4:2.5 | .:4 | '
    + 'G#4:1 Bb4 C5 C#5 | Eb5:1 C#5 C5 Bb4 | G#4:1 .:.5 G#4:2.5 | G#4:.5 G#4:1 G#4 G4:1.5 | '
    + 'F4:1 G#4 C5 C4:.5 F4 | ~:.5 G#4 C5:1 C4 F4 | G#4:1 C5 C4:.5 F4:1 G#4:.5 | C5:1 C4 E4 G4 | '
    + 'Bb4:4 | ~:2 C5:.5 Bb4 G#4 G4 | F4:4 | ~:2 .',
  c: 'Bbm | Bbm Bbm F#7 F7 | Bbm | Eb Eb7 | G# Fm7 | Bbm7 Eb7 | G# | C#7 C#7 C#7 C7 | Fm | Fm | Fm | Fm C7 C7 C7 | C7 | C7 | Fm | C#7 C7 C7 C7',
};
const ritz3 = {
  m: 'F4:1 G#4 C5 C4:.5 F4 | ~:.5 G#4 C5:1 C4 F4 | G#4:1 C5 C4:.5 F4:1 G#4:.5 | C5:1 C4 E4 G4 | '
    + 'Bb4:4 | ~:2 C5:.5 Bb4 G#4 G4 | F4:4 | .:4 | '
    + 'F4:1 G#4 C5 C4:.5 F4 | ~:.5 G#4 C5:1 C4 F4 | G#4:1 C5 C4:.5 F4:1 G#4:.5 | C5:1 C4 E4 G4 | '
    + 'Bb4:4 | ~:2 C5:.5 Bb4 G#4 G4 | F4:4 | .:4',
  c: 'Fm | Fm | Fm | Fm C7 C7 C7 | C7 | C7 | Fm | C#7 C7 | Fm | Fm | Fm | Fm C7 C7 C7 | C7 | C7 | Fm | C# F7',
};
const ritz4 = {
  m: 'Bb4:1 C5 C#5 Eb5 | F5:1 Eb5 C#5 C5 | Bb4:1 .:.5 Bb4:2.5 | .:4 | '
    + 'G#4:1 Bb4 C5 C#5 | Eb5:1 C#5 C5 Bb4 | G#4:1 .:.5 G#4:2.5 | G#4:.5 G#4:1 G#4 G4:1.5 | '
    + 'F4:1 G#4 C5 C4:.5 F4 | ~:.5 G#4 C5:1 C4 F4 | G#4:1 C5 C4:.5 F4:1 G#4:.5 | C5:1 C4 E4 G4 | '
    + 'Bb4:4 | ~:2 C5:.5 Bb4 G#4 G4 | F4:4 | ~:3 .:1',
  c: 'Bbm | Bbm Bbm F#7 F7 | Bbm | Eb Eb7 | G# Fm7 | Bbm7 Eb7 | G# | C#7 C#7 C#7 C7 | Fm | Fm | Fm | Fm C7 C7 C7 | C7 | C7 | Fm Bbm | F',
};
const allofme0 = {
  m: 'C5:1 G4:.5 E4:2.5 | ~:2 C5:2/3 D5 C5 | B4:1 G#4:.5 E4:2.5 | ~:4 | '
    + 'A4:1.5 G4:.5 E4:2 | ~:1 Eb4 E4:2/3 Bb4 A4 | G4:2 F4 | ~:4 | '
    + 'E4:1.5 Eb4:.5 D4:2 | ~:2 E4:2/3 G#4 B4 | D5:2 C5 | ~:4 | '
    + 'B4:1.5 Bb4:.5 A4:2 | ~:2 A4:2/3 D5 B4 | A4:4 | B4:4',
  c: 'C | C | E7 | E7 | A7 | A7 | Dm | Dm | E7 | E7 | Am | Am | D7 | D7 | Dm7 | G7',
};
const allofme1 = {
  m: 'C5:1 G4:.5 E4:2.5 | ~:2 C5:2/3 D5 C5 | B4:1 G#4:.5 E4:2.5 | ~:4 | '
    + 'A4:1.5 G4:.5 E4:2 | ~:1 Eb4 E4:2/3 Bb4 A4 | G4:2 F4 | ~:4 | '
    + 'D5:2 C5:1 B4 | D5:3 C5:1 | B4:2 E4:1 G4 | B4:3 A4:1 | '
    + 'C5:2 A4:1 C5 | E5:2 E5 | C5:4 | ~:4',
  c: 'C | C | E7 | E7 | A7 | A7 | Dm | Dm | F | Fm | C Em7 | A7 | Dm7 | G7 | C Ebdim | Dm7 G7',
};
const allofme2 = {
  m: 'C5:1 G4:.5 E4:2.5 | ~:2 C5:2/3 D5 C5 | B4:1 G#4:.5 E4:2.5 | ~:4 | '
    + 'A4:1.5 G4:.5 E4:2 | ~:1 Eb4 E4:2/3 Bb4 A4 | G4:2 F4 | ~:4 | '
    + 'D5:2 C5:1 B4 | D5:3 C5:1 | B4:2 E4:1 G4 | B4:3 A4:1 | '
    + 'C5:2 A4:1 C5 | E5:2 E5 | C5:4',
  c: 'C | C | E7 | E7 | A7 | A7 | Dm | Dm | F | Fm | C Em7 | A7 | Dm7 | G7 | C Ebdim',
};
const timegoes0 = {
  m: '.:3.5 G4:.5 | G#4:.5 G4 F4 Eb4 F4:1.5 G4:.5 | Bb4:.5 G#4 G4 F4 G#4:1.5 Bb4:.5 | Eb5:.5 D5 C5 Bb4 C5:2 | '
    + '.:3 D5:1 | F5:.5 Eb5 D5 C5 D5:1 Eb5 | Bb4:1 Bb4 Eb4 F4 | G4:4 | '
    + '~:2 .:1.5 G4:.5',
  c: '- | Fm7 Bb7 | Bbm Bb7 | Eb Fm7 | F#dim Gm7 | F7 | Fm7 Bb7 | Eb | Fm7 Bb7',
};
const timegoes1 = {
  m: 'G#4:.5 G4 F4 Eb4 F4:1.5 G4:.5 | Bb4:.5 G#4 G4 F4 G#4:1.5 Bb4:.5 | Eb5:.5 D5 C5 Bb4 C5:2 | .:3 D5:1 | '
    + 'F5:.5 Eb5 D5 C5 D5:1 Eb5 | Bb4:1 Bb4 Eb4 F4 | Eb4:4 | ~:2 .',
  c: 'Fm7 Bb7 | Bbm Bb7 | Eb Fm7 | F#dim Gm7 | F7 | Fm7 Bb7 | Eb | Bbm7 Eb7',
};
const timegoes2 = {
  m: 'Eb4:.5 F4 Eb4 C5:1.5 C5:1 | C5:.5 C#5 C5 B4 C5:2 | F4:.5 G4 F4 C5:1.5 C5:1 | C5:.5 C#5 C5 B4 C5:2 | '
    + 'G4:.5 G#4 G4 Eb5:1.5 Eb5:1 | Eb5:.5 D5 Eb5 D5 F5:1 D5 | C5:1 C5 G4 G4 | Bb4:3 .:.5 G4',
  c: 'G# | C7 | Fm | Adim | Cm G#7 | F7 | Bb7 Bbdim | Bb7',
};
const timegoes3 = {
  m: 'G#4:.5 G4 F4 Eb4 F4 F4:1 G4:.5 | Bb4:.5 G#4 G4 F4 G#4 G#4:1 Bb4:.5 | Eb5:.5 D5 C5 Bb4 C5:2 | .:3 D5:1 | '
    + 'F5:.5 Eb5 D5 C5 D5:1 Eb5 | Bb4:1 Bb4:2 G4:1 | Bb4:2 Bb4',
  c: 'Fm7 Bb7 | Bbm Bb7 | Eb Fm7 | F#dim Gm7 | F7 | Gm7 C7 | Fm7 Bb7',
};
const dream0 = {
  m: 'G4:2 F#4:.5 G4 F#4 E4 | G4:2 F#4 | G4:2 F#4:.5 G4 F#4 E4 | G#4:2/3 B4 G#4 F4:1 E4 | '
    + 'A4:2 G4:.5 A4 G4 E4 | A4:2/3 G4 Eb4 G4:2 | D4:.5 E4 G4 A4 B4:1 E5 | D5:4 | '
    + 'G4:2 F#4:.5 G4 F#4 E4 | G4:2 F#4 | G4:2 F#4:.5 G4 F#4 E4 | G#4:2/3 B4 G#4 F4:1 E4 | '
    + 'A4:2 G4:.5 A4 G4 E4 | A4:2/3 G4 Eb4 G4:2 | D4:.5 E4 G4 A4 Bb4:1 A4 | G4:2 .',
  c: 'G | Eb7 D7 | G | E7 E7 Bdim E7 | Am | Cm | G A7 | D7 | G | Eb7 D7 | G | E7 E7 Bdim E7 | Am | Cm | G F7 Eb7 D7 | G G E7 Bb7',
};
const dream1 = {
  m: 'Eb5:2 C5:2/3 Eb5 C5 | Bb4:2/3 G4 Bb4 C4:1 D4 | Eb5:2 C5:2/3 Eb5 C5 | Bb4:4 | '
    + 'Eb5:2 C5:2/3 Eb5 C5 | Bb4:2/3 G4 Bb4 C4:1 D4 | Eb5:2 Bb4:1 C5 | D5:4',
  c: 'Eb Cm7 | Fm7 Bb7 | Eb Cm7 | Fm7 Bb7 | Eb Cm7 | Fm7 Bb7 | Eb Cm7 | Am7 D7',
};
const dream2 = {
  m: 'G4:2 F#4:.5 G4 F#4 E4 | G4:2 F#4 | G4:2 F#4:.5 G4 F#4 E4 | G#4:2/3 B4 G#4 F4:1 E4 | '
    + 'A4:2 G4:.5 A4 G4 E4 | A4:2/3 G4 Eb4 G4:2 | D4:.5 E4 G4 A4 Bb4:1 A4 | G4:4',
  c: 'G | Eb7 D7 | G | E7 E7 Bdim E7 | Am | Cm | G F7 Bb7 D7 | G',
};
const dream3 = {
  m: 'G4:2 F#4:.5 G4 F#4 E4 | G4:2 F#4 | G4:2 F#4:.5 G4 F#4 E4 | G#4:2/3 B4 G#4 F4:1 E4 | '
    + 'A4:2 G4:.5 A4 G4 E4 | A4:2/3 G4 Eb4 G4:2 | D4:.5 E4 G4 A4 Bb4:1 A4 | G4:4',
  c: 'G | Eb7 D7 | G | E7 E7 Bdim E7 | Am | Cm | G F7 Bb7 D7 | G',
};
const minnie0 = {
  m: '.:3 B4:1 | E4:1 G4 B4:.5 B4:1 B4:.5 | E5:.5 E5:1 C5:.5 B4 G4:1.5 | B4:.5 B4:1 C5:.5 B4:1 A4 | '
    + 'G4:1 C5 B4:.5 F#4:1.5 | E4:.5 E4:1 G4:.5 B4 B4:1.5 | E5:.5 C5:1 B4:2 B4:.5 | E5:.5 E5 C5 C5 B4:1 A4 | '
    + 'G4:.5 E4 F#4 E4:1 E5 B4:.5',
  c: '- | Em | Am Em | B7 | Em B7 | Em | Am Em | Em Am B7 B7 | Em B7 Em Em',
};
const minnie1 = {
  m: 'E5:.5 B4:1 E5:2.5 | ~:2.5 B4:1 G4:.5 | B4:.5 G4:1 B4:2.5 | ~:2.5 E5:1 B4:.5 | '
    + 'E5:.5 B4:1 E5:2.5 | ~:2.5 G4:1 E4:.5 | G4:.5 E4 F#4 E4:2.5 | ~:3 B4:1',
  c: 'Em | Em | Em | Em | Em | Em | Em B7 Em Em | Em Am Em B7',
};
const minnie2 = {
  m: 'E4:1 G4 B4:.5 B4:1 B4:.5 | E5:.5 E5:1 C5:.5 B4 G4:1.5 | B4:.5 B4:1 C5:.5 B4:1 A4 | G4:1 C5 B4:.5 F#4:1.5 | '
    + 'E4:.5 E4:1 G4:.5 B4 B4:1.5 | E5:.5 C5:1 B4:2 B4:.5 | E5:.5 E5 C5 C5 B4:1 A4 | G4:.5 E4 F#4 E4:1 E5 B4:.5',
  c: 'Em | Am Em | B7 | Em B7 | Em | Am Em | Em Am B7 B7 | Em B7 Em Em',
};
const minnie3 = {
  m: 'E5:.5 B4:1 E5:2.5 | ~:2.5 B4:1 G4:.5 | B4:.5 G4:1 B4:2.5 | ~:2.5 E5:1 B4:.5 | '
    + 'E5:.5 B4:1 E5:2.5 | ~:2.5 G4:1 E4:.5 | G4:.5 E4 F#4 E4:2.5 | ~:3 G4:1 | '
    + 'E4:1 C5 B4 B4 | E5:4',
  c: 'Em | Em | Em | Em | Em | Em | Em B7 Em Em | Em Em Em B7 | Em Am B7 B7 | Em',
};
const lazy0 = {
  m: 'D4:.5 F#4 A4 Eb5 D5 C5 C#4 D4 | C5:1 B4 Bb4:1.5 A4:.5 | B3:.5 D4 F4 A4 G4 F4 Bb3 B3 | E4:1 Eb4 D4:2 | '
    + 'E4:.5 D5 C5 B4 Bb4:1 C#4:.5 D4 | A4:1 G#4 G4:2 | G#4:.5 A4 C4 B3 Bb3 G4 D4 E4 | F4:1 A3:.5 C4:2.5',
  c: 'D7 | Adim Daug | G7 | Dm7 G7 | C7 | Gm7 C7 | F F Gm7 C7 | F',
};
const lazy1 = {
  m: 'D4:.5 F#4 A4 Eb5 D5 C5 C#4 D4 | C5:1 B4 Bb4:1.5 A4:.5 | B3:.5 D4 F4 A4 G4 F4 Bb3 B3 | E4:1 Eb4 D4:2 | '
    + 'D5:.5 C5 Bb4 A4 G#4:2 | F5:.5 E5 D5 C#5 C5:2 | D5:.5 F5 D5 A4 C5 A4:1 C4:.5 | F4:.5 F4 E4 F4 F#4:2 | '
    + 'D5:.5 F5 D5 A4 C5 A4:1 C4:.5 | F4:3 .:1',
  c: 'D7 | Adim Daug | G7 | Dm7 G7 | Bb Bdim | F D7 | G7 C7 | F D7 | G7 C7 | F',
};
const tiger0 = {
  m: '.:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | .:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | '
    + '.:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | .:1 G4:2 G4:1 | G4:2 D4:.5 .:1.5 | '
    + '.:1 F#4:2 F#4:1 | G4:2 A4:.5 .:1.5 | .:1 F#4:2 F#4:1 | G4:2 A4:.5 .:1.5 | '
    + '.:1 F#4:2 F#4:1 | G4:2 A4:.5 .:1.5 | G4:1 B3 C4 C#4 | D4:.5 D4 Eb4:1 E4 F#4',
  c: '- G G G | G | G | G | G | G | D7 | D7 | D7 | D7 | D7 | D7 | D7 | D7 | G | D7',
};
const tiger1 = {
  m: '.:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | .:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | '
    + 'G4:4 | ~:1 G4:.5 A4:1 G4:.5 A4:1 | G4:4 | ~:1 .:3 | '
    + '.:1 Bb4:2 Bb4:1 | Bb4:2 G4:.5 .:1.5 | .:1 B4:2 B4:1 | B4:2 G#4:.5 .:1.5 | '
    + '.:1 B4 A4 G4 | A4:.5 B4:1 D5:1.5 Bb4:1 | G4:4 | ~:1 .:3',
  c: 'G | G | G | G | G7 | G7 | C | C | C#dim | C#dim | G | E7 | A7 | D7 D7 D7 Daug | G | G',
};
const tiger2 = {
  m: '.:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | .:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | '
    + '.:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | .:1 G4:2 G4:1 | G4:2 D4:.5 .:1.5 | '
    + '.:1 F#4:2 F#4:1 | G4:2 A4:.5 .:1.5 | .:1 F#4:2 F#4:1 | G4:2 A4:.5 .:1.5 | '
    + '.:1 F#4:2 F#4:1 | G4:2 A4:.5 .:1.5 | G4:1 B3 C4 C#4 | D4:.5 D4 Eb4:1 E4 F#4',
  c: 'G | G | G | G | G | G | D7 | D7 | D7 | D7 | D7 | D7 | D7 | D7 | G | D7',
};
const tiger3 = {
  m: '.:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | .:1 G4:2 G4:1 | G4:2 B4:.5 .:1.5 | '
    + 'G4:4 | ~:1 G4:.5 A4:1 G4:.5 A4:1 | G4:4 | ~:1 .:3 | '
    + '.:1 Bb4:2 Bb4:1 | Bb4:2 G4:.5 .:1.5 | .:1 B4:2 B4:1 | B4:2 G#4:.5 .:1.5 | '
    + '.:1 B4 A4 G4 | A4:.5 B4:1 D5:1.5 Bb4:1',
  c: 'G | G | G | G | G7 | G7 | C | C | C#dim | C#dim | G | E7 | A7 | D7 D7 D7 Daug',
};
const rhythm0 = {
  m: '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:2.5 | .:1 C5:2 Bb4:.5 . | G4:1.5 F4:2.5 | '
    + '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:1 Eb5 C5:.5 | D5:1 D5 C5:.5 D5 C5:1 | Bb4:4 | '
    + '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:2.5 | .:1 C5:2 Bb4:.5 . | G4:1.5 F4:2.5 | '
    + '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:1 Eb5 C5:.5 | D5:1 D5 C5:.5 D5 C5:1 | Bb4:3 .:1',
  c: 'Bb Gm7 | Cm7 F7 | Bb C#dim | Cm7 F7 | Bb Bb7 | Eb Ebm | Bb F7 | Bb F7 | Bb Gm7 | Cm7 F7 | Bb C#dim | Cm7 F7 | Bb Bb7 | Eb Ebm | Bb F7 | Bb A7',
};
const rhythm1 = {
  m: '.:1 D5:2 D5:1 | D5:1.5 E5:2.5 | .:1 D5:2 D5:1 | D5:1.5 G4:2.5 | '
    + '.:1 C5:2 C5:1 | C5:1.5 D5:2.5 | .:1 C5:2 C5:1 | C5:1.5 C5:2.5',
  c: 'D7 | Am7 D7 | G7 | Dm7 G7 | C7 | Gm7 C7 | Cm7 | F7',
};
const rhythm2 = {
  m: '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:2.5 | .:1 C5:2 Bb4:.5 . | G4:1.5 F4:2.5 | '
    + '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:1 Eb5 C5:.5 | D5:1 D5 C5:.5 D5 C5:1 | F5:2 .:.5 Eb5:1 B4:.5 | '
    + 'D5:1 D5 C5:.5 Bb4 C5 Bb4 | ~:4',
  c: 'Bb Gm7 | Cm7 F7 | Bb C#dim | Cm7 F7 | Bb Bb7 | Eb Ebm7 | Bb G#7 | G7 | C7 F7 | Bb F7',
};
const rhythm3 = {
  m: '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:2.5 | .:1 C5:2 Bb4:.5 . | G4:1.5 F4:2.5 | '
    + '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:1 Eb5 C5:.5 | D5:1 D5 C5:.5 D5 C5:1 | Bb4:3 .:1 | '
    + '.:1 D5:2 D5:1 | D5:1.5 E5:2.5 | .:1 D5:2 D5:1 | D5:1.5 G4:2.5 | '
    + '.:1 C5:2 C5:1 | C5:1.5 D5:2.5 | .:1 C5:2 C5:1 | C5:1.5 C5:2.5',
  c: 'Bb Gm7 | Cm7 F7 | Bb C#dim | Cm7 F7 | Bb Bb7 | Eb Ebm | Bb F7 | Bb A7 | D7 | Am7 D7 | G7 | Dm7 G7 | C7 | Gm7 C7 | Cm7 | F7',
};
const rhythm4 = {
  m: '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:2.5 | .:1 C5:2 Bb4:.5 . | G4:1.5 F4:2.5 | '
    + '.:1 F4:2 G4:.5 . | Bb4:1.5 C5:1 Eb5 C5:.5 | D5:1 D5 C5:.5 D5 C5:1 | F5:2 .:.5 Eb5:1 B4:.5 | '
    + 'D5:1 D5 C5:.5 Bb4 C5 Bb4',
  c: 'Bb Gm7 | Cm7 F7 | Bb C#dim | Cm7 F7 | Bb Bb7 | Eb Ebm7 | Bb G#7 | G7 | C7 F7',
};
const alexander0 = {
  m: '.:2.5 G#4:.5 A4 G#4 | A4:2 G#4:1 A4:.5 G#4 | A4:3 A4:.5 G#4 | A4:1 G4 E4 C4 | '
    + 'F4:2 C#5:1 D5:.5 C#5 | D5:2 C#5:1 D5:.5 C#5 | D5:3 D5:.5 C#5 | D5:1 Bb4 F4 Bb4 | '
    + 'D5:3 A4:.5 Bb4 | C5:.5 C5 D5 A4 C5:1 D5:.5 A4 | C5:.5 C5 D5 A4 C5:1 . | F4:1 A4:.5 C4 F4:1 A4:.5 C4 | '
    + 'F4:.5 F4 A4 C4 F4:1 . | G4:1 G4:2 A4:1 | B4:1 G4 A4 B4 | C5:4 | '
    + 'Bb4:.5 A4 G4:1 .:.5 G#4 A4 G#4',
  c: '- | F | F | C7 | F | Bb | Bb | Bb | Bb | F | F | F | F | C | G7 | C | C7',
};
const alexander1 = {
  m: 'A4:2 G#4:1 A4:.5 G#4 | A4:3 A4:.5 G#4 | A4:1 G4 E4 C4 | F4:2 C#5:1 D5:.5 C#5 | '
    + 'D5:2 C#5:1 D5:.5 C#5 | D5:3 D5:.5 C#5 | D5:1 Bb4 F4 Bb4 | D5:2 A4:1 Bb4:.5 Bb4 | '
    + 'C5:1 C5 C5 A4 | G4:1 F4 A4 G4 | F4:2 F5 | D5:1 F5 B4 C5:.5 B4 | '
    + 'C5:2 B4:1 C5:.5 B4 | C5:2 D5:1 C#5 | D5:1 C5 A4 G4 | F4:2 G#4:1 A4:.5 G#4',
  c: 'F | F | C7 | F | Bb | Bb | Bb | Bb | F | F7 | Bb | F7 | F | F | C7 | F',
};
const alexander2 = {
  m: 'A4:2 G#4:1 A4:.5 G#4 | A4:3 A4:.5 G#4 | A4:1 G4 E4 C4 | F4:2 C#5:1 D5:.5 C#5 | '
    + 'D5:2 C#5:1 D5:.5 C#5 | D5:3 D5:.5 C#5 | D5:1 Bb4 F4 Bb4 | D5:3 A4:.5 Bb4 | '
    + 'C5:.5 C5 D5 A4 C5:1 D5:.5 A4 | C5:.5 C5 D5 A4 C5:1 . | F4:1 A4:.5 C4 F4:1 A4:.5 C4 | F4:.5 F4 A4 C4 F4:1 . | '
    + 'G4:1 G4:2 A4:1 | B4:1 G4 A4 B4 | C5:4 | Bb4:.5 A4 G4:1 .:.5 G#4 A4 G#4',
  c: 'F | F | C7 | F | Bb | Bb | Bb | Bb | F | F | F | F | C | G7 | C | C7',
};
const alexander3 = {
  m: 'A4:2 G#4:1 A4:.5 G#4 | A4:3 A4:.5 G#4 | A4:1 G4 E4 C4 | F4:2 C#5:1 D5:.5 C#5 | '
    + 'D5:2 C#5:1 D5:.5 C#5 | D5:3 D5:.5 C#5 | D5:1 Bb4 F4 Bb4 | D5:2 A4:1 Bb4:.5 Bb4 | '
    + 'C5:1 C5 C5 A4 | G4:1 F4 A4 G4 | F4:2 F5 | D5:1 F5 B4 C5:.5 B4 | '
    + 'C5:2 B4:1 C5:.5 B4 | C5:2 D5:1 C#5 | D5:1 C5 A4 G4',
  c: 'F | F | C7 | F | Bb | Bb | Bb | Bb | F | F7 | Bb | F7 | F | F | C7',
};
const singin0 = {
  m: '.:3 D4:1 | D5:2.5 B4:.5 A4 G4 | E4:3 D4:1 | G4:2.5 G4:.5 A4 B4 | '
    + 'D5:3 D4:.5 E4 | G4:2.5 A4:.5 B4:1 | D5:2 B4:1 D5 | D5:2.5 B4:.5 A4:1 | '
    + 'E4:3 D4:1 | D5:2.5 B4:.5 A4:1 | E4:3 D4:1 | D5:2 B4:1.5 A4:.5 | '
    + 'E4:3 D4:1 | D5:2.5 B4:.5 E4:1 | F#4:2.5 B4:.5 E4:1 | G4:2.5 E4:.5 G4:1 | '
    + 'E4:3 D4:.5 E4',
  c: '- | G | G | G | G | G | G G G G#dim | D7 | D7 | D7 | D7 | D7 | D7 | D7 | D7 | G | G',
};
const singin1 = {
  m: 'G4:2.5 A4:.5 B4:1 | D5:3 D4:.5 E4 | G4:2.5 A4:.5 B4:1 | D5:3 D4:1 | '
    + 'G4:2.5 A4:.5 B4:1 | D5:2 B4:1 D5 | D5:2.5 B4:.5 A4:1 | E4:3 D4:1 | '
    + 'D5:2 B4:1.5 A4:.5 | E4:3 D4:.5 D4 | D5:2.5 B4:.5 A4:1 | E4:3 D4:1 | '
    + 'D5:.5 D5:2.5 D4:1 | F#4:.5 F#4:1 B4:1.5 D4:1 | G4:4',
  c: 'G | G | G | G | G | G G G G#dim | D7 | D7 | D7 | D7 | D7 | D7 | D7 | D7 | G',
};
const singin2 = {
  m: 'D5:2.5 B4:.5 A4 G4 | E4:3 D4:1 | G4:2.5 G4:.5 A4 B4 | D5:3 D4:.5 E4 | '
    + 'G4:2.5 A4:.5 B4:1 | D5:2 B4:1 D5 | D5:2.5 B4:.5 A4:1 | E4:3 D4:1 | '
    + 'D5:2.5 B4:.5 A4:1 | E4:3 D4:1 | D5:2 B4:1.5 A4:.5 | E4:3 D4:1 | '
    + 'D5:2.5 B4:.5 E4:1 | F#4:2.5 B4:.5 E4:1',
  c: 'G | G | G | G | G | G G G G#dim | D7 | D7 | D7 | D7 | D7 | D7 | D7 | D7',
};
const fivefoot0 = {
  m: 'E4:1 G4 E4 . | E4:1 G#4 E4 .:.5 E4 | E4:1 A4 E4 . | E4:1 A4:.5 E4:1.5 A4:1 | '
    + 'C5:1 A4 C5 A4 | G4:2 A4 | E4:4 | .:4 | '
    + 'E4:1 G4 E4 . | E4:1 G#4 E4 . | E4:1 A4 E4 . | E4:1 A4:.5 E4:1.5 A4:1 | '
    + 'C5:1 A4 C5 A4 | G4:2 E4 | C4:4 | ~:1 E4 Eb4 E4',
  c: 'C | E7 | A7 | A7 | D7 | G7 | C | Dm7 | C | E7 | A7 | A7 | D7 | G7 | C | C',
};
const fivefoot1 = {
  m: 'B4:1 C5 B4 .:.5 E4 | B4:1 C5 B4 . | B4:1 A4 B4 A4 | ~:3 .:1 | '
    + 'A4:1 B4 A4 .:.5 D4 | A4:1 B4 A4 . | B4:1 D5 B4 G4 | F4:.5 E4:1 D4:1.5 Eb4:1 | '
    + 'E4:1 G4 E4 . | E4:1 G#4 E4 . | E4:1 A4 E4 A4 | E4:1 A4:.5 E4:1.5 A4:1 | '
    + 'C5:1 A4 C5 A4 | G4:2 A4 | C5:4 | ~:2 .',
  c: 'E7 | E7 | A7 | A7 | D7 | D7 | G7 | G7 | C | E7 | A7 | A7 | D7 | G7 | C | C',
};
const fivefoot2 = {
  m: 'B4:1 C5 B4 .:.5 E4 | B4:1 C5 B4 . | B4:1 A4 B4 A4 | ~:3 .:1 | '
    + 'A4:1 B4 A4 .:.5 D4 | A4:1 B4 A4 . | B4:1 D5 B4 G4 | F4:.5 E4:1 D4:1.5 Eb4:1 | '
    + 'E4:1 G4 E4 . | E4:1 G#4 E4 . | E4:1 A4 E4 A4 | E4:1 A4:.5 E4:1.5 A4:1 | '
    + 'C5:1 A4 C5 A4 | G4:2 A4',
  c: 'E7 | E7 | A7 | A7 | D7 | D7 | G7 | G7 | C | E7 | A7 | A7 | D7 | G7',
};
const muskrat0 = {
  m: 'G#4:.5 C4 Eb4 G#4:1 C4:.5 Eb4 G#4 | G4:.5 C#4 Eb4 G4:1.5 .:1 | G4:.5 C#4 Eb4 G4:1 C#4:.5 Eb4 G4 | G#4:.5 C4 Eb4 G#4:1.5 .:1 | '
    + 'G#4:.5 C4 Eb4 G#4:1 C4:.5 Eb4 G#4 | G4:.5 C#4 Eb4 G4:1.5 .:1 | G4:.5 F#4 G4 G#4 G4 F4 Eb4 C#4 | C4:1 Eb4:3 | '
    + 'G#4:.5 C4 Eb4 G#4:1 C4:.5 Eb4 G#4 | G4:.5 C#4 Eb4 G4:1.5 .:1 | G4:.5 C#4 Eb4 G4:1 C#4:.5 Eb4 G4 | G#4:.5 C4 Eb4 G#4:1.5 .:1 | '
    + 'F4:.5 A4:1 F4:.5 A4:1.5 F4:.5 | Bb4:1 G#4:.5 F4:1.5 B4:.5 C5 | ~:.5 B4 C5 Bb4 G#4 G#4 G4:1 | G#4:1 .:1.5 Eb4:.5 Eb4 E4',
  c: 'G# | Eb7 | Eb7 | G# | G# | Cm | G7 | Cm Eb7 Eb7 Eb7 | G# | Eb7 | Eb7 | G# | F7 | Bbm7 Bbm7 Fdim A7 | Bb7 Bb7 Bbm7 Eb7 | G#',
};
const muskrat1 = {
  m: 'F4:1 . F#4 . | G4:1 . C5 . | Bb4:1 G#4 G#4:2 | .:.5 G#4 G4 G#4 Bb4 G#4 G4 F4 | '
    + 'G#4:1 G4:.5 G4:2.5 | .:1 B4:.5 C5:1 Bb4:.5 G#4 Eb4 | F4:1 Eb4:.5 Eb4:2.5 | .:.5 C5:1 Bb4:.5 G#4 G#4 G4:1 | '
    + 'F4:1 . F#4 . | G4:1.5 G4:.5 C5 Bb4 Eb5 C5 | Bb4:1 G#4 G#4:2 | .:.5 G#4:1 G#4:.5 G4 G4 F#4:1 | '
    + 'F4:.5 F4:1 F4:.5 A4 F4 A4:1 | Bb4:1 G#4:.5 F4:2.5 | C5:.5 C5:1 B4:.5 C5 G#4 Bb4:1 | G#4:3 .:1',
  c: 'Bb7 D | Eb7 | G# | G# Fdim | Bbm7 Eb7 Eb7 Eb7 | Eb7 D7 Eb7 Eb7 | G# | G# | Bb7 D | Eb7 | G# | G#7 G#7 G7 F#7 | F7 | Bbm7 | Bb7 Eb7 | G#',
};
const muskrat2 = {
  m: 'F4:1 . F#4 . | G4:1 . C5 . | Bb4:1 G#4 G#4:2 | .:.5 G#4 G4 G#4 Bb4 G#4 G4 F4 | '
    + 'G#4:1 G4:.5 G4:2.5 | .:1 B4:.5 C5:1 Bb4:.5 G#4 Eb4 | F4:1 Eb4:.5 Eb4:2.5 | .:.5 C5:1 Bb4:.5 G#4 G#4 G4:1 | '
    + 'F4:1 . F#4 . | G4:1.5 G4:.5 C5 Bb4 Eb5 C5 | Bb4:1 G#4 G#4:2 | .:.5 G#4:1 G#4:.5 G4 G4 F#4:1 | '
    + 'F4:.5 F4:1 F4:.5 A4 F4 A4:1 | Bb4:1 G#4:.5 F4:2.5 | C5:.5 C5:1 B4:.5 C5 G#4 Bb4:1',
  c: 'Bb7 D | Eb7 | G# | G# Fdim | Bbm7 Eb7 Eb7 Eb7 | Eb7 D7 Eb7 Eb7 | G# | G# | Bb7 D | Eb7 | G# | G#7 G#7 G7 F#7 | F7 | Bbm7 | Bb7 Eb7',
};
const happydays0 = {
  m: 'C5:1 C5:.5 C5 C5:1 C5 | C5:1 . G4:2',
  c: '- | -',
};
const happydays1 = {
  m: 'C4:1 . E4 E4 | E4:1 G4:3 | G4:1 . C5 C5 | C5:1 E5:3 | '
    + 'E5:1 . C5 C5 | C5:1 G4:3 | G4:1 . E4 E4 | E4:1 E5:2 Eb5:1 | '
    + 'D5:1 . B4 B4 | B4:1 G4:3 | G4:1 . F4 F4 | F4:1 D5:2 E5:1 | '
    + 'C5:2 C5 | C5:2 C5 | C5:2 .:1 A4 | G4:1 F4 E4 D4',
  c: 'C | C | C | C | C | C | C | C C C Cdim | G7 | G7 | G7 | G7 | C | F | C | C',
};
const happydays2 = {
  m: 'C5:3 .:1 | C4:1 . E4 E4 | E4:1 G4:3 | G4:1 . C5 C5 | '
    + 'C5:1 E5:3 | E5:1 . C5 C5 | C5:1 G4:3 | G4:1 . E4 E4 | '
    + 'E4:1 E5:2 Eb5:1 | D5:1 . B4 B4 | B4:1 G4:3 | G4:1 . F4 F4 | '
    + 'F4:1 D5:2 E5:1 | C5:2 C5 | C5:2 C5 | C5:1 . G4:.5 G4 A4:1',
  c: 'C | C | C | C | C | C | C | C | C C C Cdim | G7 | G7 | G7 | G7 | C | F | C C C F',
};
const happydays3 = {
  m: 'C5:1 . C5:2 | B4:2 E4 | F#4:1 G#4:2 A4:1 | B4:4 | '
    + 'B4:2 C5 | D5:2 G4 | A4:1 B4:2 C5:1 | D5:4 | '
    + 'D5:1 F4 E4 D4',
  c: 'C Am | E | B7 | Cm | Cm | G | D7 | G7 | G7',
};
const happydays4 = {
  m: 'C4:1 . E4 E4 | E4:1 G4:3 | G4:1 . C5 C5 | C5:1 E5:3 | '
    + 'E5:1 . C5 C5 | C5:1 G4:3 | G4:1 . E4 E4 | E4:1 E5:2 Eb5:1 | '
    + 'D5:1 . B4 B4 | B4:1 G4:3 | G4:1 . F4 F4 | F4:1 D5:2 E5:1 | '
    + 'C5:2 C5 | C5:2 C5',
  c: 'C | C | C | C | C | C | C | C C C Cdim | G7 | G7 | G7 | G7 | C | F',
};
const indigo0 = {
  m: 'C5:2 B4:.5 C5:1 C5:.5 | ~:4 | Eb5:2 B4 | C5:4 | '
    + 'C5:2 B4:.5 C5:1 C5:.5 | ~:4 | B4:.5 B4:1 A4:1.5 G#4:1 | G4:2 F4:.5 F#4 G4:1',
  c: 'G# | Bb7 | Bbm7 Ebaug | G# | G# | Bb7 | E7 E7 Bm7 E7 | Eb7',
};
const indigo1 = {
  m: '.:1 G#4 G#4 G4 | .:1 Eb5:1.5 F5:.5 Eb5:1 | C#5:2 C#5:1 C#5 | Bb4:3 B4:1 | '
    + 'C5:2 B4:.5 C5:1 C5:.5 | ~:4 | Eb5:2 B4 | C5:4',
  c: 'G# | Ebm7 G#7 | C# | F#7 | G# | Bb7 | Bbm7 Ebaug | G# G# Bbm7 Eb7',
};
const indigo2 = {
  m: '.:1 Eb4:.5 E4 F4:1.5 Eb4:.5 | D4:.5 C5 B4 Bb4:2.5 | C5:.5 Bb4 G#4 F4 G4:1 Bb4 | Eb4:4 | '
    + '.:1 Eb4:.5 E4 F4:1.5 Eb4:.5 | D4:.5 C5 B4 Bb4:2.5 | C5:.5 B4 C5 B4 C5 B4:1.5 | Bb4:4',
  c: 'G# | Bb7 | Bbm7 Eb7 | G# G# Bbm7 Eb7 | G# | Bb7 | E7 | Eb7',
};
const indigo3 = {
  m: '.:.5 G#4 Bb4 Eb4 G#4 Bb4:1 Eb4:.5 | G#4:.5 Bb4 Eb4 G#4:2.5 | .:.5 G#4 Bb4 G#4 B4:1.5 G#4:.5 | B4:.5 G#4 Bb4 G#4:1 E4 Eb4:.5 | '
    + '.:1 Eb4:.5 E4 F4:1.5 Eb4:.5 | D4:.5 C5 B4 Bb4:2.5 | C5:.5 Bb4 G#4 F4 G4:1 Bb4',
  c: 'Ebm7 | G#7 | C#7 | E7 Eb7 | G# | Bb7 | Bbm7 Eb7',
};

export const SONGS = [
  {
    id: 'saints', style: 'jazz', title: 'When the Saints Go Marching In', by: 'Traditional', level: 1, bpb: 4, swing: true,
    blurb: 'Four notes up, then let it ring. Impossible to play sadly.',
    sections: [
      { name: 'Street Corner', bpm: 156, lead: saints0.m, chords: saints0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Second Line', fills: true, bpm: 156, lead: j(saints1.m, '.:1 G4 B4 C5'), chords: j(saints1.c, 'D7'), drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Whole Parade', harm: true, fills: true, tr: 2, ctr: 2, bpm: 160, lead: saints2.m, chords: saints2.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'infirmary', style: 'jazz', title: 'St. James Infirmary', by: 'Traditional', level: 3, bpb: 4, swing: true,
    blurb: 'Slow, smoky and full of bad news.',
    sections: [
      { name: 'Down the Hall', bpm: 104, lead: infirmary0.m, chords: infirmary0.c, drums: 'brush', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'So Cold', fills: true, bpm: 108, lead: infirmary1.m, chords: infirmary1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Crap Shooters', harm: true, fills: true, tr: 12, bpm: 112, lead: infirmary1.m, chords: infirmary1.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
      { name: 'Jazz Band on the Hearse', bpm: 112, lead: j(infirmary2.m, 'D4:2 .'), chords: j(infirmary2.c, 'Dm A7'), drums: 'half', gtr: 'follow', bass: 'two', org: 'hold' },
      { name: 'Gone', bpm: [100, 70], lead: j('F4:1 E4 D4!:2', 'D4!:4'), chords: j('Bb7 A7', 'Dm'), drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'stlouis', style: 'jazz', title: 'St. Louis Blues', by: 'W. C. Handy', level: 4, bpb: 4, swing: true,
    blurb: 'The blues that taught everyone else the blues, with a tango hidden in the middle.',
    sections: [
      { name: 'Evening Sun', bpm: 116, lead: stlouis0.m, chords: stlouis0.c, drums: 'brush', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Going Down', fills: true, bpm: 124, lead: stlouis1.m, chords: stlouis1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Tango in Minor', fills: true, bpm: 120, lead: stlouis2.m, chords: stlouis2.c, drums: 'tango', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'Blue as Can Be', fills: true, bpm: 132, lead: stlouis3.m, chords: stlouis3.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
      { name: 'Blue, Louder', harm: true, fills: true, bpm: [136, 124], lead: j(stlouis4.m, '~:2 B4:1 D5', 'G4!:4'), chords: j(stlouis4.c, 'G D7', 'G'), drums: 'shuffle', gtr: 'open8', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'rag12', style: 'jazz', title: '12th Street Rag', by: 'Euday L. Bowman', level: 7, bpb: 4, swing: true,
    blurb: 'Three notes in a four-beat bar. Your hands will argue about it.',
    sections: [
      { name: 'Three Against Four', bpm: 200, lead: rag120.m, chords: rag120.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'stab' },
      { name: 'Corner of 12th', bpm: 208, lead: rag121.m, chords: rag121.c, drums: 'swing', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Player Piano', bpm: 208, lead: rag122.m, chords: rag122.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Break', bpm: 208, lead: rag123.m, chords: rag123.c, drums: 'none', gtr: 'follow', bass: 'follow', org: 'none' },
      { name: 'Trio', bpm: 212, lead: rag124.m, chords: rag124.c, drums: 'shuffle', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Out the Door', bpm: 216, lead: j(rag125.m, 'Eb5:1 . Eb5!:2'), chords: j(rag125.c, 'Eb'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'georgia', style: 'jazz', title: 'Sweet Georgia Brown', by: 'Ben Bernie & Maceo Pinkard', level: 5, bpb: 4, swing: true,
    blurb: 'Walk it like you mean it.',
    sections: [
      { name: 'Strut', bpm: 176, lead: georgia0.m, chords: georgia0.c, drums: 'brush', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'No Gal Made', bpm: 180, lead: georgia1.m, chords: georgia1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Strut, With Hat', harm: true, fills: true, bpm: 188, lead: georgia2.m, chords: georgia2.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Two Left Feet, Oh So Neat', fills: true, bpm: 192, lead: georgia3.m, chords: georgia3.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'ritz', style: 'jazz', title: 'Puttin’ On the Ritz', by: 'Irving Berlin', level: 6, bpb: 4, swing: true,
    blurb: 'The tune keeps tripping over the beat on purpose. Trust the count.',
    sections: [
      { name: 'Well Dressed', bpm: 180, lead: ritz0.m, chords: ritz0.c, drums: 'brush', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'Top Hat', bpm: 188, lead: ritz1.m, chords: ritz1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Park Avenue', fills: true, bpm: 188, lead: ritz2.m, chords: ritz2.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'hold' },
      { name: 'Top Hat, Turned Up', harm: true, fills: true, bpm: 196, lead: ritz3.m, chords: ritz3.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
      { name: 'Spending Every Dime', fills: true, tr: 2, ctr: 2, bpm: 200, lead: ritz4.m, chords: ritz4.c, drums: 'shuffle', gtr: 'open8', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'allofme', style: 'new', title: 'All of Me', by: 'Gerald Marks & Seymour Simons', level: 3, bpb: 4, swing: true,
    blurb: 'Why not take all of it? New to the public domain in 2027.',
    sections: [
      { name: 'Take My Lips', bpm: 164, lead: allofme0.m, chords: allofme0.c, drums: 'brush', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'Your Goodbye', fills: true, bpm: 168, lead: allofme1.m, chords: allofme1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Take My Amp', harm: true, fills: true, tr: 3, ctr: 3, bpm: 172, lead: allofme0.m, chords: allofme0.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'hold' },
      { name: 'All of It', fills: true, tr: 3, ctr: 3, bpm: 172, lead: j(allofme2.m, 'C5!:4'), chords: j(allofme2.c, 'C'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'timegoes', style: 'new', title: 'As Time Goes By', by: 'Herman Hupfeld', level: 3, bpb: 4, swing: true,
    blurb: 'You must remember this. New to the public domain in 2027.',
    sections: [
      { name: 'Closing Time', bpm: 88, lead: timegoes0.m, chords: timegoes0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Fundamental Things', bpm: 90, lead: timegoes1.m, chords: timegoes1.c, drums: 'brush', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'Moonlight', bpm: 94, lead: timegoes2.m, chords: timegoes2.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Same Old Story', harm: true, fills: true, bpm: [94, 76], lead: j(timegoes3.m, 'Eb5!:4'), chords: j(timegoes3.c, 'Eb'), drums: 'swing', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'dream', style: 'new', title: 'Dream a Little Dream of Me', by: 'Fabian Andre & Wilbur Schwandt', level: 2, bpb: 4, swing: true,
    blurb: 'Soft lights, slow dancing. New to the public domain in 2027.',
    sections: [
      { name: 'Stars', bpm: 112, lead: dream0.m, chords: dream0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Sycamore Breeze', harm: true, bpm: 114, lead: dream1.m, chords: dream1.c, drums: 'half', gtr: 'open', bass: 'walk', org: 'hold' },
      { name: 'Little Dream', fills: true, bpm: 116, lead: dream2.m, chords: dream2.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Linger', harm: true, fills: true, bpm: [116, 96], lead: dream3.m, chords: dream3.c, drums: 'swing', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'minnie', style: 'new', title: 'Minnie the Moocher', by: 'Cab Calloway & Irving Mills', level: 4, bpb: 4, swing: true,
    blurb: 'The band calls, you answer. New to the public domain in 2027.',
    sections: [
      { name: 'Here’s the Story', bpm: 112, lead: minnie0.m, chords: minnie0.c, drums: 'sneak', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'Hi-De-Hi', bpm: 118, lead: minnie1.m, chords: minnie1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'The King of Sweden', fills: true, bpm: 122, lead: minnie2.m, chords: minnie2.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'hold' },
      { name: 'Ho-De-Ho', harm: true, fills: true, bpm: [126, 112], lead: minnie3.m, chords: minnie3.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'lazy', style: 'new', title: 'Lazy River', by: 'Hoagy Carmichael & Sidney Arodin', level: 5, bpb: 4, swing: true,
    blurb: 'The river is lazy. The melody is not. New to the public domain in 2027.',
    sections: [
      { name: 'Old Mill Run', bpm: 108, lead: lazy0.m, chords: lazy0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Under the Trees', bpm: 112, lead: lazy1.m, chords: lazy1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'hold' },
      { name: 'Rapids', tr: 2, ctr: 2, bpm: 118, lead: lazy0.m, chords: lazy0.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Up, Up, Up', harm: true, tr: 2, ctr: 2, bpm: [120, 112], lead: lazy1.m, chords: lazy1.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'tiger', style: 'jazz', title: 'Tiger Rag', by: 'Original Dixieland Jass Band', level: 3, bpb: 4, swing: true,
    blurb: 'Hold that tiger. Hold that note, too.',
    sections: [
      { name: 'The Cage', bpm: 216, lead: tiger0.m, chords: tiger0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'It Growls', bpm: 224, lead: tiger1.m, chords: tiger1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Loose', harm: true, bpm: 232, lead: tiger2.m, chords: tiger2.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Hold That Tiger', harm: true, fills: true, bpm: 236, lead: j(tiger3.m, 'G4:2 B4', 'G4!:4'), chords: j(tiger3.c, 'G D7', 'G'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'rhythm', style: 'jazz', title: 'I Got Rhythm', by: 'George Gershwin', level: 5, bpb: 4, swing: true,
    blurb: 'Every beat lands just after you expect it. Who could ask for anything more?',
    sections: [
      { name: 'I Got', bpm: 176, lead: rhythm0.m, chords: rhythm0.c, drums: 'brush', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'Old Man Trouble', bpm: 184, lead: rhythm1.m, chords: rhythm1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Anything More', bpm: 188, lead: rhythm2.m, chords: rhythm2.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'hold' },
      { name: 'Got It Louder', harm: true, bpm: 196, lead: rhythm3.m, chords: rhythm3.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'stab' },
      { name: 'Who Could Ask', harm: true, bpm: 200, lead: j(rhythm4.m, 'Bb4:2 Bb5!'), chords: j(rhythm4.c, 'Bb'), drums: 'shuffle', gtr: 'open8', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'alexander', style: 'jazz', title: 'Alexander’s Ragtime Band', by: 'Irving Berlin', level: 5, bpb: 4, swing: true,
    blurb: 'Come on and hear. Louder than in 1911.',
    sections: [
      { name: 'Come On Along', bpm: 176, lead: alexander0.m, chords: alexander0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Bugle Call', bpm: 184, lead: alexander1.m, chords: alexander1.c, drums: 'swing', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Best Band in the Land', bpm: 188, lead: alexander2.m, chords: alexander2.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Swanee River in Ragtime', harm: true, bpm: 194, lead: j(alexander3.m, 'F4:2 F5!'), chords: j(alexander3.c, 'F'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'singin', style: 'jazz', title: 'Singin’ in the Rain', by: 'Nacio Herb Brown', level: 2, bpb: 4, swing: true,
    blurb: 'Please keep the actual amplifier dry.',
    sections: [
      { name: 'Drizzle', bpm: 160, lead: singin0.m, chords: singin0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Lamp Post', fills: true, bpm: 168, lead: j(singin1.m, 'G4:3 D4:1'), chords: j(singin1.c, 'G'), drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Puddles', harm: true, fills: true, tr: 2, ctr: 2, bpm: 176, lead: j(singin2.m, 'G4:2 B4', 'G4!:4'), chords: j(singin2.c, 'G D7', 'G'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'fivefoot', style: 'jazz', title: 'Five Foot Two, Eyes of Blue', by: 'Ray Henderson', level: 2, bpb: 4, swing: true,
    blurb: 'Has anybody seen my guitarist?',
    sections: [
      { name: 'Has Anybody Seen', bpm: 176, lead: fivefoot0.m, chords: fivefoot0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Turned-Up Nose', bpm: 184, lead: fivefoot1.m, chords: fivefoot1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Could She Love', harm: true, fills: true, tr: 3, ctr: 3, bpm: 190, lead: fivefoot0.m, chords: fivefoot0.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'hold' },
      { name: 'Has Anybody Seen My Gal', harm: true, fills: true, tr: 3, ctr: 3, bpm: 196, lead: j(fivefoot2.m, 'C5:2 G4', 'C5!:4'), chords: j(fivefoot2.c, 'C G7', 'C'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'muskrat', style: 'jazz', title: 'Muskrat Ramble', by: 'Kid Ory', level: 7, bpb: 4, swing: true,
    blurb: 'Small animal, large trombone.',
    sections: [
      { name: 'Out of the Burrow', bpm: 188, lead: muskrat0.m, chords: muskrat0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Ramble', bpm: 196, lead: muskrat1.m, chords: muskrat1.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Through the Reeds', bpm: 200, lead: muskrat0.m, chords: muskrat0.c, drums: 'shuffle', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Ramble On', harm: true, bpm: 204, lead: j(muskrat2.m, 'G#4:2 G#5!'), chords: j(muskrat2.c, 'G#'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'happydays', style: 'jazz', title: 'Happy Days Are Here Again', by: 'Milton Ager', level: 1, bpb: 4, swing: true,
    blurb: 'Aggressively cheerful.',
    sections: [
      { name: 'Skies Above', bpm: 184, lead: j(happydays0.m, happydays1.m), chords: j(happydays0.c, happydays1.c), drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Are Clear Again', bpm: 192, lead: happydays2.m, chords: happydays2.c, drums: 'swing', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Cares and Troubles', bpm: 192, lead: happydays3.m, chords: happydays3.c, drums: 'half', gtr: 'open', bass: 'walk', org: 'hold' },
      { name: 'Happy Again', harm: true, bpm: 200, lead: j(happydays4.m, 'C5:2 G4', 'C5!:4'), chords: j(happydays4.c, 'C G7', 'C'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
  {
    id: 'indigo', style: 'new', title: 'Mood Indigo', by: 'Duke Ellington, Barney Bigard & Irving Mills', level: 4, bpb: 4, swing: true,
    blurb: 'The bluest blue there is. New to the public domain in 2027.',
    sections: [
      { name: 'Blue', bpm: 96, lead: indigo0.m, chords: indigo0.c, drums: 'brush', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Bluer', bpm: 100, lead: indigo1.m, chords: indigo1.c, drums: 'swing', gtr: 'open', bass: 'two', org: 'hold' },
      { name: 'Since She Said Goodbye', bpm: 104, lead: indigo2.m, chords: indigo2.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'Mood Indigo', harm: true, fills: true, bpm: [106, 92], lead: j(indigo3.m, 'G#4:2 Eb5!'), chords: j(indigo3.c, 'G#'), drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
    ],
  },
];
