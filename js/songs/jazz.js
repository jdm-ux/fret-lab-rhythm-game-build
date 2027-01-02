// Jazz, blues and rags, including five songs from 1931 that became public domain in 2027.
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
];
