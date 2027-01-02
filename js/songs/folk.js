// Folk songs, carols, dances and singalongs.
// Melodies and chords are public domain in the US and were converted from OpenBook (see README).
// The arrangements, section names, intros and endings are original to Fret Lab.
// Notation: core/notation.js. Band styles: songs/arranger.js. m is the melody, c the chords.

const j = (...a) => a.join(' | ');

const jingle0 = {
  m: 'D4:1 B4 A4 G4 | D4:2 .:1 D4:.5 D4 | D4:1 B4 A4 G4 | E4:2 .:1 E4 | '
    + 'E4:1 C5 B4 A4 | F#4:2 .:1 F#4 | D5:1 D5 C5 A4 | B4:2 .:1 D4 | '
    + 'D4:1 B4 A4 G4 | D4:2 .:1 D4 | D4:1 B4 A4 G4 | E4:2 .:1 E4 | '
    + 'E4:1 C5 B4 A4 | D5:1 D5 D5:1.5 D5:.5 | E5:1 D5 C5 A4 | G4:2 D5',
  c: 'G | G | G | C | C Am | D | D D7 | G | G | G | G | C | C Am | G | G D7 | G D7',
};
const jingle1 = {
  m: 'B4:1 B4 B4:2 | B4:1 B4 B4:2 | B4:1 D5 G4:1.5 A4:.5 | B4:3 .:1 | '
    + 'C5:1 C5 C5:1.5 C5:.5 | C5:1 B4 B4 B4:.5 B4 | B4:1 A4 A4 B4 | A4:2 D5 | '
    + 'B4:1 B4 B4:2 | B4:1 B4 B4:2 | B4:1 D5 G4:1.5 A4:.5 | B4:4 | '
    + 'C5:1 C5 C5:1.5 C5:.5 | C5:1 B4 B4 B4:.5 B4 | D5:1 D5 C5 A4 | G4:3 D4:1',
  c: 'G | G | G | G G7 | C | G | A7 | D7 | G | G | G | G G7 | C | G | D D7 | G',
};
const jingle2 = {
  m: 'D4:1 B4 A4 G4 | D4:2 .:1 D4:.5 D4 | D4:1 B4 A4 G4 | E4:2 .:1 E4 | '
    + 'E4:1 C5 B4 A4 | F#4:2 .:1 F#4 | D5:1 D5 C5 A4 | B4:2 .:1 D4 | '
    + 'D4:1 B4 A4 G4 | D4:2 .:1 D4 | D4:1 B4 A4 G4 | E4:2 .:1 E4 | '
    + 'E4:1 C5 B4 A4 | D5:1 D5 D5:1.5 D5:.5 | E5:1 D5 C5 A4 | G4:2 D5',
  c: 'G | G | G | C | C Am | D | D D7 | G | G | G | G | C | C Am | G | G D7 | G D7',
};
const jingle3 = {
  m: 'B4:1 B4 B4:2 | B4:1 B4 B4:2 | B4:1 D5 G4:1.5 A4:.5 | B4:3 .:1 | '
    + 'C5:1 C5 C5:1.5 C5:.5 | C5:1 B4 B4 B4:.5 B4 | B4:1 A4 A4 B4 | A4:2 D5 | '
    + 'B4:1 B4 B4:2 | B4:1 B4 B4:2 | B4:1 D5 G4:1.5 A4:.5 | B4:4 | '
    + 'C5:1 C5 C5:1.5 C5:.5 | C5:1 B4 B4 B4:.5 B4 | D5:1 D5 C5 A4 | G4:4',
  c: 'G | G | G | G G7 | C | G | A7 | D7 | G | G | G | G G7 | C | G | D D7 | D7',
};
const grace0 = {
  m: '.:2 D4:1 | G4:2 B4:.5 G4 | B4:2 A4:1 | G4:2 E4:1 | '
    + 'D4:2 D4:1 | G4:2 B4:.5 G4 | B4:2 A4:1 | D5:3 | '
    + '~:1 . B4 | D5:1.5 B4:.5 D5 B4 | G4:2 D4:1 | E4:1.5 G4:.5 G4 E4 | '
    + 'D4:2 D4:1 | G4:2 B4:.5 G4 | B4:2 A4:1 | G4:3 | '
    + '~:1 . D4',
  c: '- | G | G | C | G | G | G | Dsus4 | D7 | G | G7 | C | G G D7 | Em Em G | Am7 Am7 D7 | G | G',
};
const grace1 = {
  m: 'G4:2 B4:.5 G4 | B4:2 A4:1 | G4:2 E4:1 | D4:2 D4:1 | '
    + 'G4:2 B4:.5 G4 | B4:2 A4:1 | D5:3 | ~:1 . B4 | '
    + 'D5:1.5 B4:.5 D5 B4 | G4:2 D4:1 | E4:1.5 G4:.5 G4 E4 | D4:2 D4:1 | '
    + 'G4:2 B4:.5 G4 | B4:2 A4:1 | G4:3',
  c: 'G | G | C | G | G | G | Dsus4 | D7 | G | G7 | C | G G D7 | Em Em G | Am7 Am7 D7 | G',
};
const grace2 = {
  m: 'G4:2 B4:.5 G4 | B4:2 A4:1 | G4:2 E4:1 | D4:2 D4:1 | '
    + 'G4:2 B4:.5 G4 | B4:2 A4:1 | D5:3 | ~:1 . B4 | '
    + 'D5:1.5 B4:.5 D5 B4 | G4:2 D4:1 | E4:1.5 G4:.5 G4 E4 | D4:2 D4:1 | '
    + 'G4:2 B4:.5 G4 | B4:2 A4:1 | G4:3 | ~:1 .:2',
  c: 'G | G | C | G | G | G | Dsus4 | D7 | G | G7 | C | G G D7 | Em Em G | Am7 Am7 D7 | G G C | G',
};
const ballgame0 = {
  m: 'C4:1 . C5 | A4:1 G4 E4 | G4:3 | D4:3 | '
    + 'C4:1 . C5 | A4:1 G4 E4 | G4:3 | ~:2 .:1 | '
    + 'A4:1 G#4 A4 | E4:1 F4 G4 | A4:2 F4:1 | D4:3 | '
    + 'A4:2 A4:1 | A4:1 B4 C5 | D5:1 B4 A4 | G4:1 E4 D4 | '
    + 'C4:1 . C5 | A4:1 G4 E4 | G4:3 | D4:2 D4:1 | '
    + 'C4:2 D4:1 | E4:1 F4 G4 | A4:3 | ~:1 A4 B4 | '
    + 'C5:3 | C5:3 | C5:1 B4 A4 | G4:1 F#4 G4 | '
    + 'A4:3 | B4:3 | C5:3 | .:3',
  c: 'C | C | G7 | G7 | C | C | G7 | G7 | A7 | A7 | Dm | Dm | D7 | D7 | G7 | G7 | C | C | G7 | G7 | C7 | C7 | F | Dm | F | G# | C | C | D7 | G7 | G7 | C',
};
const ballgame1 = {
  m: 'C4:1 . C5 | A4:1 G4 E4 | G4:3 | D4:3 | '
    + 'C4:1 . C5 | A4:1 G4 E4 | G4:3 | ~:2 .:1 | '
    + 'A4:1 G#4 A4 | E4:1 F4 G4 | A4:2 F4:1 | D4:3 | '
    + 'A4:2 A4:1 | A4:1 B4 C5 | D5:1 B4 A4 | G4:1 E4 D4 | '
    + 'C4:1 . C5 | A4:1 G4 E4 | G4:3 | D4:2 D4:1 | '
    + 'C4:2 D4:1 | E4:1 F4 G4 | A4:3 | ~:1 A4 B4 | '
    + 'C5:3 | C5:3 | C5:1 B4 A4 | G4:1 F#4 G4 | '
    + 'A4:3 | B4:3 | C5:3 | ~:1 .:2',
  c: 'C | C | G7 | G7 | C | C | G7 | G7 | A7 | A7 | Dm | Dm | D7 | D7 | G7 | G7 | C | C | G7 | G7 | C7 | C7 | F | Dm | F | G# | C | C | D7 | G7 | C | C',
};
const cielito0 = {
  m: 'C5:1 C5 A4 | B4:1 B4 G4 | C5:1 C5 A4 | B4:1 B4 G4 | '
    + 'C5:1 C5 A4 | B4:1 B4 G4 | F4:1 D4:2 | ~:3 | '
    + 'B4:3 | B4:2 A4:1 | F4:1 D4:2 | ~:2 .:1 | '
    + 'G4:1 G4 G4 | G4:2 F4:1 | E4:1 C4:2 | ~:3',
  c: 'C | G7 | C | G7 | C | C | Dm | Dm | G7 | G7 | Dm | Dm | G7 | G7 | C | C',
};
const cielito1 = {
  m: 'E5:3 | D5:2 C5:1 | A4:3 | ~:3 | '
    + 'D5:3 | D5:2 C5:1 | E5:1 C5:2 | ~:2 G4:1 | '
    + 'A4:2 G4:1 | A4:2 G4:1 | F5:1 F5 D5 | B4:2 G4:1 | '
    + 'A4:1 A4 G4 | F4:2 G4:1 | E4:1 C4:2 | ~:3',
  c: 'C | C | F | F | Dm | G7 | C | C | C | C | G7 | G7 | G7 | G7 | C | C',
};
const greensleeves0 = {
  m: '.:5/3 E4:1/3 | G4:2/3 A4:1/3 B4:.5 C5:1/6 B4:1/3 | A4:2/3 F#4:1/3 D4:.5 E4:1/6 F#4:1/3 | G4:2/3 E4:1/3 E4:.5 Eb4:1/6 E4:1/3 | '
    + 'F#4:2/3 Eb4:1/3 B3:2/3 E4:1/3 | G4:2/3 A4:1/3 B4:.5 C5:1/6 B4:1/3 | A4:2/3 F#4:1/3 D4:.5 E4:1/6 F#4:1/3 | G4:1/3 F#4 E4 Eb4:.5 C#4:1/6 Eb4:1/3 | '
    + 'E4:2/3 E4:1/3 E4:2/3 .:1/3',
  c: '- | Em | D | Em F#7 | B | Em | D | Em B7 | Em',
};
const greensleeves1 = {
  m: 'D5:1 D5:.5 C5:1/6 B4:1/3 | A4:2/3 F#4:1/3 D4:.5 E4:1/6 F#4:1/3 | G4:2/3 E4:1/3 E4:.5 Eb4:1/6 E4:1/3 | F#4:2/3 Eb4:1/3 B3:2/3 .:1/3 | '
    + 'D5:1 D5:.5 C5:1/6 B4:1/3 | A4:2/3 F#4:1/3 D4:.5 E4:1/6 F#4:1/3 | G4:1/3 F#4 E4 Eb4:.5 C#4:1/6 Eb4:1/3 | E4:1 E4',
  c: 'G | D | Em F#7 | B | G | D | Em B7 | Em',
};
const greensleeves2 = {
  m: 'G4:2/3 A4:1/3 B4:.5 C5:1/6 B4:1/3 | A4:2/3 F#4:1/3 D4:.5 E4:1/6 F#4:1/3 | G4:2/3 E4:1/3 E4:.5 Eb4:1/6 E4:1/3 | F#4:2/3 Eb4:1/3 B3:2/3 E4:1/3 | '
    + 'G4:2/3 A4:1/3 B4:.5 C5:1/6 B4:1/3 | A4:2/3 F#4:1/3 D4:.5 E4:1/6 F#4:1/3 | G4:1/3 F#4 E4 Eb4:.5 C#4:1/6 Eb4:1/3 | E4:2/3 E4:1/3 E4:2/3 .:1/3',
  c: 'Em | D | Em F#7 | B | Em | D | Em B7 | Em',
};
const sailor0 = {
  m: 'A4:1 A4:.75 A4:.25 A4:.5 D4 F4 A4 | G4:1 G4:.75 G4:.25 G4:.5 C4 E4 G4 | A4:1 A4:.75 A4:.25 A4:.5 B4 C5 D5 | C5:.5 A4 G4 E4 D4:1 D4',
  c: 'Dm | C | Dm | C Dm',
};
const sailor1 = {
  m: 'A4:.5 A4:.25 A4 A4:.5 A4:.25 A4 A4:.5 D4 F4 A4 | G4:.5 G4:.25 G4 G4:.5 G4:.25 G4 G4:.5 C4 E4 G4 | A4:.5 A4:.25 A4 A4:.5 A4:.25 A4 A4:.5 B4 C5 D5 | C5:.5 A4 G4 E4 D4:1 D4',
  c: 'Dm | C | Dm | C Dm',
};
const hava0 = {
  m: 'E4:2 E4 | ~:1 G#4 F4 E4 | G#4:2 G#4 | G#4:1 B4 A4 G#4 | '
    + 'A4:2 A4 | ~:1 C5 B4 A4 | G#4:2 F4:2/3 E4 F4 | G#4:4',
  c: 'E | E | E | E | Am | Am | E Dm | E',
};
const hava1 = {
  m: 'G#4:1 G#4:2 F4:1 | E4:1 E4 E4:2 | F4:1 F4:2 E4:1 | D4:1 D4 D4:2 | '
    + 'D4:2 F4:1.5 E4:.5 | D4:1 D4 A4:2 | G#4:2 F4:2/3 E4 F4 | G#4:4',
  c: 'E | E | Dm | Dm | Dm | Dm | E Dm | E',
};
const hava2 = {
  m: 'A4:4 | A4:4 | A4:2 A4 | A4:2 A4 | '
    + 'A4:.5 A4 A4:1 C5:1.5 B4:.5 | A4:1 C5 B4 A4 | A4:.5 A4 A4:1 C5:1.5 B4:.5 | A4:1 C5 B4 A4 | '
    + 'B4:.5 B4 B4:1 D5:1.5 C5:.5 | B4:1 D5 C5 B4 | B4:.5 B4 B4:1 D5:1.5 C5:.5 | B4:1 D5 C5 B4 | '
    + 'B4:.5 B4 B4:1 E5:2 | .:4 | E4:1.5 E4:.5 C5 B4 A4 G#4 | A4:4',
  c: 'Am | Am | Am Dm | Am Dm | Am Am7 | F Am | Am Am7 | F Am | Dm E7 | Dm | Dm E7 | Dm | E | E | E7 | Am',
};
const hava3 = {
  m: 'A4:.5 A4 A4:1 C5:1.5 B4:.5 | A4:1 C5 B4 A4 | A4:.5 A4 A4:1 C5:1.5 B4:.5 | A4:1 C5 B4 A4 | '
    + 'B4:.5 B4 B4:1 D5:1.5 C5:.5 | B4:1 D5 C5 B4 | B4:.5 B4 B4:1 D5:1.5 C5:.5 | B4:1 D5 C5 B4 | '
    + 'B4:.5 B4 B4:1 E5:2 | .:4 | E4:1.5 E4:.5 C5 B4 A4 G#4 | A4:4',
  c: 'Am Am7 | F Am | Am Am7 | F Am | Dm E7 | Dm | Dm E7 | Dm | E | E | E7 | Am',
};
const dark0 = {
  m: 'Bb4:1.5 A4:2.5 | .:1.5 A4:.5 G#4:1 A4 | Bb4:1.5 A4:2.5 | .:2 A4:1 D5 | '
    + 'D5:1.5 C#5:2.5 | .:.5 E5:1.5 F5:1 C#5 | E5:1.5 D5:2.5 | .:2 F5:1 G5 | '
    + 'F5:1.5 E5 Bb4:1 | ~:2 E5:1 F5 | E5:1.5 D5 A4:1 | ~:1.5 A4:.5 G#4:1 A4 | '
    + 'Bb4:2 A4 | E5:2 F5 | D5:4 | ~:4',
  c: 'A7 | A7 | Dm | Dm | A7 | A7 | Bb | Bb | Gm | Gm | Dm | Dm | A7 | A7 | Dm | Dm',
};
const funiculi0 = {
  m: '.:5/3 C5:1/3 | F5:2 | ~:2/3 F5:1/3 E5:2/3 E5:1/3 | C5:2/3 C5:1/3 D5:2/3 D5:1/3 | '
    + 'A4:1 A4 | ~:2/3 A4:1/3 G4:2/3 F4:1/3 | F4:2 | ~:2/3 .:1/3 A4 G4 F4 | '
    + 'F4:2 | ~:1/3 .:4/3 C5:1/3 | F5:2 | ~:2/3 F5:1/3 E5:2/3 E5:1/3 | '
    + 'C5:2/3 C5:1/3 D5:2/3 D5:1/3 | A4:1 A4 | ~:2/3 A4:1/3 G4:2/3 F4:1/3 | F4:2 | '
    + '~:1/3 . A4 G4:2/3 F4:1/3 | F4:2 | ~:1/3 .:4/3 A4:1/3',
  c: 'F | F | F | F | F | F C7 | F | F | F | F | F | F | F | F | F C7 | F | F C7 | F | F',
};
const funiculi1 = {
  m: 'A4:2 | ~:2/3 A4:1/3 B4:2/3 B4:1/3 | A4:2/3 A4:1/3 B4:2/3 B4:1/3 | A4:1/3 .:2/3 A4:1 | '
    + '~:1/3 E4 E4:2/3 E4 | E4:2 | ~:1/3 . E4 E4:2/3 E4:1/3 | E4:2 | '
    + '~:1/3 .:4/3 C5:1/3 | C5:2 | ~:2/3 C5:1/3 D5:2/3 D5:1/3 | C5:2/3 C5:1/3 D5:2/3 D5:1/3 | '
    + 'C5:1/3 .:2/3 C5:1 | ~:1/3 . G4 G4:2/3 G4:1/3 | G4:2 | ~:1/3 . G4 G4:2/3 G4:1/3 | '
    + 'G4:2 | ~:1/3 . A4 B4 C5 D5',
  c: 'Am | Am E7 | Am E7 | Am | Am E7 | Am | Am E7 | Am | Am | C | C G7 | C G7 | C | C G7 | C | C G7 | C | C',
};
const funiculi2 = {
  m: 'E5:1 D5:1/3 .:2/3 | E5:1 D5:1/3 .:2/3 | F5:1/3 . E5 D5 . F5 | E5:5/3 .:1/3 | '
    + 'E5:1 D5:1/3 .:2/3 | E5:1 D5:1/3 .:2/3 | F5:1/3 . E5 D5 . F5 | C5:1/3 . A4 A4:2/3 A4:1/3 | '
    + 'A4:2/3 A4:1/3 A4:2/3 A4:1/3 | A4:2/3 A4:1/3 A4:2/3 A4:1/3 | A4:2/3 A4:1/3 A4:2/3 A4:1/3 | F5:2 | '
    + '.:2 | G5:1/3 . F5 D5 . F5 | C5:1/3 . A4 A4 . Bb4 | C5:1/3 . Bb4 A4 . G4 | '
    + 'F4:1/3 .:1 F5:1/3 .',
  c: 'C7 | C7 | C7 | C7 | C7 | C7 | C7 | F | A7 | Dm | A7 | Dm | Dm | Bb | F | C7 | F',
};
const scotland0 = {
  m: 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4 | D4:1 G4:.5 G4 G4:2 | '
    + 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4 | D4:1 C4:.5 B3 C4:2',
  c: 'C | C | F C | G7 | C | C | F C | G7 C',
};
const scotland1 = {
  m: 'D5:1 D5:.5 D5 D5 B4 G4:1 | C5:1 E5:.5 D5 C5 A4 G4:1 | C5:1 C5:.5 C5 B4:1 B4:.5 B4 | A4:.5 C5 B4 A4 G4:2 | '
    + 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4 | D4:1 G4:.5 G4 G4:2 | '
    + 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4 | D4:1 C4:.5 C4 C4:2',
  c: 'G | C | F G | F G7 | C | C | F C | G7 | C | C | F C | G7 C',
};
const scotland2 = {
  m: 'D5:1 D5:.5 D5 D5 B4 G4:1 | C5:1 E5:.5 D5 C5 A4 G4:1 | C5:1 C5:.5 C5 B4:1 B4:.5 B4 | A4:.5 C5 B4 A4 G4:2 | '
    + 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4 | D4:1 G4:.5 G4 G4:2 | '
    + 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4 | D4:1 C4:.5 C4 C4:2',
  c: 'G | C | F G | F G7 | C | C | F C | G7 | C | C | F C | G7 C',
};
const scotland3 = {
  m: 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4 | D4:1 G4:.5 G4 G4:2 | '
    + 'C4:1 C4:.5 D4 E4 C4 E4 G4 | C5:1 C5:.5 B4 C5 G4 E4 C4 | F4:1 A4:.5 F4 E4 G4 E4 C4',
  c: 'C | C | F C | G7 | C | C | F C',
};
const turkey0 = {
  m: '.:3 E5:.5 D5 | C5:.5 B4 C5 D5 C5:1 E4:.5 F4 | G4:.5 F#4 G4 A4 G4:1 A4:.5 G4 | F4:1 F4:.5 E4 D4:1 D5:.5 C5 | '
    + 'B4:.5 C5 B4 A4 G4 . E5 D5',
  c: '- | C | C C C A7 | Dm Dm Dm D7 | G D7 G7 G7',
};
const turkey1 = {
  m: 'C5:.5 B4 C5 D5 C5:1 E4:.5 F4 | G4:.5 F#4 G4 A4 G4:1 C5:.5 D5 | E5:.5 E5:1 E5 D5:.5 C5 D5 | E5:.5 D5:1 C#5:.5 D5:1 E5:.5 D5 | '
    + 'C5:.5 B4 C5 D5 C5:1 E4:.5 F4 | G4:.5 F#4 G4 A4 G4:1 C5:.5 D5 | E5:.5 D5 E5 F5 G5 E5 C5 D5 | E5:.5 C5 D5 B4 C5:1 E5:.5 D5 | '
    + 'C5:.5 B4 C5 D5 C5:1 E4:.5 F4 | G4:.5 F#4 G4 A4 G4:1 C5:.5 D5 | E5:.5 E5:1 E5 D5:.5 C5 D5 | E5:.5 D5:1 C#5:.5 D5:1 E5:.5 D5 | '
    + 'C5:.5 B4 C5 D5 C5:1 E4:.5 F4 | G4:.5 F#4 G4 A4 G4:1 C5:.5 D5 | E5:.5 D5 E5 F5 G5 E5 C5 D5 | E5:.5 C5 D5 B4 C5:1 G5',
  c: 'C | C | C | D7 G7 | C | C | C C C G# | C G7 C C | C | C | C | D7 G7 | C | C | C C C G# | C G7 C C',
};
const turkey2 = {
  m: 'E5:.5 G5:1 G5:.5 G5:2 | E5:.5 G5:1 G5:.5 G5:2 | F5:.5 A5:1 A5:.5 A5:2 | F5:.5 A5:1 A5:.5 A5:1 G5 | '
    + 'C6:1 C6 G5 G5 | E5:1 E5 D5 C5:.5 D5 | E5:.5 D5 E5 F5 G5 E5 C5 D5 | E5:.5 C5 D5 B4 C5:1 G5 | '
    + 'E5:.5 G5:1 G5:.5 G5:2 | E5:.5 G5:1 G5:.5 G5:2 | F5:.5 A5:1 A5:.5 A5:2 | F5:.5 A5:1 A5:.5 A5:1 G5 | '
    + 'C6:1 C6 G5 G5 | E5:1 E5 D5 C5:.5 D5 | E5:.5 D5 E5 F5 G5 E5 C5 D5 | E5:.5 C5 D5 B4 C5:1 C4',
  c: 'C | C C7 | F | F F F G7 | C G7 | C C G7 G# | C C C G# | C G7 C C | C | C C7 | F | F F F G7 | C G7 | C C G7 G# | C C C G# | C G7 C C',
};
const turkey3 = {
  m: 'C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 D4 F4:1 F4:.5 G4 | A4:1 A4:.5 Bb4 C5 Bb4 G4 E4 | '
    + 'C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 D4 F4:1 F4:.5 G4 | A4:.5 F4 G4 E4 F4:1 A4',
  c: 'F Bb | F Bb | F | F C7 | F Bb | F Bb | F F F C# | F C7 F F',
};
const turkey4 = {
  m: 'C5:1 C5:.5 A4 D5:1 D5:.5 A4 | C5:1 C5:.5 A4 D5:1 D5:.5 A4 | C5:1 F5:.5 E5 D5:1 G5:.5 F5 | E5:2 C6 | '
    + 'C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 D4 F4:1 F4:.5 G4 | A4:.5 F4 G4 E4 F4:1 A4 | '
    + 'C5:1 C5:.5 A4 D5:1 D5:.5 A4 | C5:1 C5:.5 A4 D5:1 D5:.5 A4 | C5:1 F5:.5 E5 D5:1 G5:.5 F5 | E5:2 C6 | '
    + 'C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 F4 D4:1 D4:.5 F4 | C4:1 C4:.5 D4 F4:1 F4:.5 G4 | A4:.5 F4 G4 E4 F4:1 C5',
  c: 'F Dm | F Dm | F F Bb G7 | C7 | F Bb | F Bb | F F F C# | F C7 F F | F Dm | F Dm | F F Bb G7 | C7 | F Bb | F Bb | F F F C# | F C7 F F',
};
const turkey5 = {
  m: 'A4:.5 C5 C5 C5 C5:2 | A4:.5 C5 C5 C5 C5:2 | Bb4:.5 C5 C5 D5 D5:2 | Bb4:.5 D5 D5 D5 D5:1 C5 | '
    + 'F5:1 F5 C5 C5 | A4:1 A4 G4 F4:.5 G4 | A4:.5 G4 A4 Bb4 C5 A4 F4 G4 | A4:.5 F4 G4 E4 F4:1 C5 | '
    + 'A4:.5 C5 C5 C5 C5:2 | A4:.5 C5 C5 C5 C5:2 | Bb4:.5 C5 C5 D5 D5:2 | Bb4:.5 D5 D5 D5 D5:1 C5 | '
    + 'F5:1 F5 C5 C5 | A4:1 A4 G4 F4:.5 G4 | A4:.5 G4 A4 Bb4 C5 A4 F4 G4 | A4:.5 F4 G4 E4 F4:1 C5:1/3 D5 E5 | '
    + 'F5:1 A4:1/3 Bb4 B4 C5:1 F4:1/3 G4 G#4 | A4:1 C4:1/3 D4 E4 F4:1 A4:1/3 Bb4 B4 | C5:1 .:.5 C4 C#4:1 C4 | .:1 E5 F5 .',
  c: 'F | F F7 | Bb | Bb Bb Bb C7 | F C7 | F F C C# | F F F C# | F C7 F F | F | F F7 | Bb | Bb Bb Bb C7 | F C7 | F F C C# | F F F C# | F C7 F F | F | F | F F C#7 C7 | C7 F',
};
const washer0 = {
  m: '.:4/3 D5:1/3 C5 | B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 D5 C5 B4 | C5:1/3 A4 A4 D4 A4 A4 | '
    + 'C5:1/3 A4 C5 E5 D5 C5 | B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 D5 C5 B4 | C5:1/3 B4 C5 A4 D5 C5 | '
    + 'B4:1/3 G4 G4 G4:2/3 G4:1/6 A4',
  c: '- | G | G | D7 | D7 | G | G | D7 | G',
};
const washer1 = {
  m: 'B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 B4 A4 G4 | A4:1/3 F#4 F#4 D4 F#4 F#4 | A4:1/3 F#4 A4 A4 G4 F#4 | '
    + 'E4:1/3 G4 G4 D4 G4 G4 | C4:1/3 G4 G4 B3 G4 G4 | A4:1/3 B4 C5 A4 D5 C5 | B4:1/3 G4 G4 G4 D5 C5',
  c: 'G | G | D7 | D7 | C G | C G | D7 | G',
};
const washer2 = {
  m: 'B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 D5 C5 B4 | C5:1/3 A4 A4 D4 A4 A4 | C5:1/3 A4 C5 E5 D5 C5 | '
    + 'B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 D5 C5 B4 | C5:1/3 B4 C5 A4 D5 C5 | B4:1/3 G4 G4 G4:2/3 G4:1/6 A4 | '
    + 'B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 B4 A4 G4 | A4:1/3 F#4 F#4 D4 F#4 F#4 | A4:1/3 F#4 A4 A4 G4 F#4 | '
    + 'E4:1/3 G4 G4 D4 G4 G4 | C4:1/3 G4 G4 B3 G4 G4 | A4:1/3 B4 C5 A4 D5 C5 | B4:1/3 G4 G4 G4 D5 C5',
  c: 'G | G | D7 | D7 | G | G | D7 | G | G | G | D7 | D7 | C G | C G | D7 | G',
};
const washer3 = {
  m: 'B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 D5 C5 B4 | C5:1/3 A4 A4 D4 A4 A4 | C5:1/3 A4 C5 E5 D5 C5 | '
    + 'B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 D5 C5 B4 | C5:1/3 B4 C5 A4 D5 C5 | B4:1/3 G4 G4 G4:2/3 G4:1/6 A4 | '
    + 'B4:1/3 G4 G4 D4 G4 G4 | B4:1/3 G4 B4 B4 A4 G4 | A4:1/3 F#4 F#4 D4 F#4 F#4 | A4:1/3 F#4 A4 A4 G4 F#4 | '
    + 'E4:1/3 G4 G4 D4 G4 G4 | C4:1/3 G4 G4 B3 G4 G4 | A4:1/3 B4 C5 A4 D5 C5',
  c: 'G | G | D7 | D7 | G | G | D7 | G | G | G | D7 | D7 | C G | C G | D7',
};
const maggie0 = {
  m: '.:3 G4:.5 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | E4:1 B4:.5 E4 A4 F#4 D4 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | '
    + 'B4:.5 A4 B4 C#5 D5 B4 A4 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | E4:1 B4:.5 E4 A4 F#4 D4 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | '
    + 'B4:.5 A4 B4 C#5 D5 A4 F#4 A4 | D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | D5:.5 E5 F#5 G5 A5 F#5 G5 E5 | D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | '
    + 'B4:.5 A4 B4 C#5 D5 A4 F#4 A4 | D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | D5:.5 E5 F#5 G5 A5 F#5 G5 E5 | A5:.5 F#5 G5 E5 F#5 D5 E5 C#5 | '
    + 'B4:.5 A4 B4 C#5 D5 A4 F#4 D4',
  c: '- | Em | Em D | Em | Em D | Em | Em D | Em | Em D | D A7 | D A7 | D A | G D | D A7 | D A7 | D | G D',
};
const maggie1 = {
  m: 'E4:1 B4:.5 E4 D5 E4 B4 E4 | E4:1 B4:.5 E4 A4 F#4 D4 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | B4:.5 A4 B4 C#5 D5 B4 A4 F#4 | '
    + 'E4:1 B4:.5 E4 D5 E4 B4 E4 | E4:1 B4:.5 E4 A4 F#4 D4 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | B4:.5 A4 B4 C#5 D5 A4 F#4 A4',
  c: 'Em | Em D | Em | Em D | Em | Em D | Em | Em D',
};
const maggie2 = {
  m: 'D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | D5:.5 E5 F#5 G5 A5 F#5 G5 E5 | D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | B4:.5 A4 B4 C#5 D5 A4 F#4 A4 | '
    + 'D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | D5:.5 E5 F#5 G5 A5 F#5 G5 E5 | A5:.5 F#5 G5 E5 F#5 D5 E5 C#5 | B4:.5 A4 B4 C#5 D5 A4 F#4 D4',
  c: 'D A7 | D A7 | D A | G D | D A7 | D A7 | D | G D',
};
const maggie3 = {
  m: 'E4:1 B4:.5 E4 D5 E4 B4 E4 | E4:1 B4:.5 E4 A4 F#4 D4 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | B4:.5 A4 B4 C#5 D5 B4 A4 F#4 | '
    + 'E4:1 B4:.5 E4 D5 E4 B4 E4 | E4:1 B4:.5 E4 A4 F#4 D4 F#4 | E4:1 B4:.5 E4 D5 E4 B4 E4 | B4:.5 A4 B4 C#5 D5 A4 F#4 A4 | '
    + 'D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | D5:.5 E5 F#5 G5 A5 F#5 G5 E5 | D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | B4:.5 A4 B4 C#5 D5 A4 F#4 A4 | '
    + 'D5:1 F#5:.5 D5 C#5:1 E5:.5 C#5 | D5:.5 E5 F#5 G5 A5 F#5 G5 E5 | A5:.5 F#5 G5 E5 F#5 D5 E5 C#5 | B4:.5 A4 B4 C#5 D5 A4 F#4 D4',
  c: 'Em | Em D | Em | Em D | Em | Em D | Em | Em D | D A7 | D A7 | D A | G D | D A7 | D A7 | D | G D',
};
const choclo0 = {
  m: '.:2.5 A4:.5 A4 Bb4 | Bb4:.5 A4 A4 D5 D5 F5 F5 Bb5 | Bb5:1 A5 .:.5 A5 A5 D6 | D6:.5 A5 A5 F5 F5 G5 G5 F5 | '
    + 'F5:1 E5 .:.5 A4 A4 Bb4 | Bb4:.5 A4 A4 C#5 C#5 E5 E5 Bb5 | Bb5:1 A5 .:.5 A5 G#5 A5 | E6:.5 C#6 C#6 A5 A5 G5 G5 F5 | '
    + 'E5:1 D5 .:.5 A4 A4 Bb4 | Bb4:.5 A4 A4 D5 D5 F5 F5 Bb5 | Bb5:1 A5 .:.5 A5 A5 D6 | D6:.5 A5 A5 F#5 F#5 A5 A5 C6 | '
    + 'C6:1 Bb5 B4:.5 B4 Bb5 . | Bb5:.5 A5 A5 G5 G5 F5 F5 E5 | E5:1 D5 D5:.5 F5 E5 D5 | D5:1 C#5 E5:.5 G5 F5 E5 | '
    + 'D5:2 .:.5 C5 B4 C5',
  c: '- | Dm | Dm | Dm | A7 | A7 | A7 | A7 | Dm | Dm | Dm | D7 | Gm | Gm | Dm | A7 | Dm',
};
const choclo1 = {
  m: 'Bb5:.5 Bb5:1 Bb5:.5 C6 Bb5 A5 G5 | Bb5:.5 A5:1 E5:.5 G5 F5 E5 D5 | F5:.5 E5:1 Bb4:.5 E5 D5 C5 B4 | D5:1 C5 A4:.5 G#4 A4 . | '
    + 'G5:.5 G5:1 G5:.5 A5 G5 F5 E5 | G5:1 F5 .:.5 F5 G5 F5 | E5:.5 D5 C#5 D5 E5 F5 G5 G#5',
  c: 'C7 | F | C7 | F | A7 | Dm | E7',
};
const choclo2 = {
  m: 'A5:2 .:.5 A4 A5 F#5',
  c: 'A',
};
const choclo3 = {
  m: 'Eb5:.5 A4:1 F5:.5 Eb5 A4 Eb5 F5 | G5:1 E5 .:.5 A4 G5 E5 | C5:.5 A4:1 C5:.5 A4 C5 E5 G5 | F#5:1 D5 .:.5 A4 F#5 E5 | '
    + 'Eb5:.5 B4 Bb4 B4 C#5 Eb5 E5 F#5 | A5:1 G5 .:.5 E5 Eb5 E5 | F#5:1 E5 .:.5 D5 E5 D5 | D5:1 C#5 .:.5 A4 A5 F#5',
  c: 'D | A7 | A7 | D | B7 | Em | E7 | A',
};
const choclo4 = {
  m: 'A5:2 .:.5 A4 A5 F#5 | Eb5:.5 A4:1 F5:.5 Eb5 A4 Eb5 F5 | G5:1 E5 .:.5 A4 G5 E5 | C5:.5 A4:1 C5:.5 A4 C5 E5 G5 | '
    + 'F#5:1 D5 .:.5 A4 F#5 E5 | Eb5:.5 B4 Bb4 B4 C#5 Eb5 E5 F#5 | A5:1 G5 .:.5 E5 Eb5 E5 | F#5:1 E5 .:.5 D5 E5 D5 | '
    + 'F#5:.5 E5 Eb5 E5 B4 D5 C#5 E5',
  c: 'A | D | A7 | A7 | D | B7 | Em | E7 | E A7',
};
const choclo5 = {
  m: 'Bb4:.5 A4 A4 D5 D5 F5 F5 Bb5 | Bb5:1 A5 .:.5 A5 A5 D6 | D6:.5 A5 A5 F5 F5 G5 G5 F5 | F5:1 E5 .:.5 A4 A4 Bb4 | '
    + 'Bb4:.5 A4 A4 C#5 C#5 E5 E5 Bb5 | Bb5:1 A5 .:.5 A5 G#5 A5 | E6:.5 C#6 C#6 A5 A5 G5 G5 F5 | E5:1 D5 .:.5 A4 A4 Bb4 | '
    + 'Bb4:.5 A4 A4 D5 D5 F5 F5 Bb5 | Bb5:1 A5 .:.5 A5 A5 D6 | D6:.5 A5 A5 F#5 F#5 A5 A5 C6 | C6:1 Bb5 B4:.5 B4 Bb5 . | '
    + 'Bb5:.5 A5 A5 G5 G5 F5 F5 E5 | E5:1 D5 D5:.5 F5 E5 D5 | D5:1 C#5 E5:.5 G5 F5 E5',
  c: 'Dm | Dm | Dm | A7 | A7 | A7 | A7 | Dm | Dm | Dm | D7 | Gm | Gm | Dm | A7',
};
const bells0 = {
  m: 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | '
    + 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1',
  c: 'Em | Em | C | Em | Em | Em | C | Em',
};
const bells1 = {
  m: 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | '
    + 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | '
    + 'E5:1 E5:.5 E5 D5 C5 | B4:1 B4:.5 B4 A4 G4 | A4:1 A4:.5 A4 B4 A4 | E4:1 E4:.5 E4 E4:1 | '
    + 'B3:.5 C#4 Eb4 E4 F#4 G4 | A4:.5 B4 A4:1 G4 | B3:.5 C#4 Eb4 E4 F#4 G4 | A4:.5 B4 A4:1 G4',
  c: 'C | C | Am7 | Em | C | Em | C | Em | Em | Em | Am | Em | B7 | B7 | B7 | B7',
};
const bells2 = {
  m: 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | '
    + 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | '
    + 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | '
    + 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1',
  c: 'Em | Em | C | Em | Em | Em | C | Em | C | C | Am7 | Em | C | Em | C | Em',
};
const bells3 = {
  m: 'E5:1 E5:.5 E5 D5 C5 | B4:1 B4:.5 B4 A4 G4 | A4:1 A4:.5 A4 B4 A4 | E4:1 E4:.5 E4 E4:1 | '
    + 'B3:.5 C#4 Eb4 E4 F#4 G4 | A4:.5 B4 A4:1 G4 | B3:.5 C#4 Eb4 E4 F#4 G4 | A4:.5 B4 A4:1 G4 | '
    + 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | '
    + 'G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1 | G4:1 F#4:.5 G4 E4:1',
  c: 'Em | Em | Am | Em | B7 | B7 | B7 | B7 | Em | Em | C | C | Em | C | Am | C',
};
const bells4 = {
  m: 'E5:1 E5:.5 E5 D5 C5 | B4:1 B4:.5 B4 A4 G4 | A4:1 A4:.5 A4 B4 A4 | E4:1 E4:.5 E4 E4:1',
  c: 'Em | Em | Am | Em',
};
const bells5 = {
  m: 'B4:1 A4:.5 B4 E4:1 | E4:3',
  c: 'Em | Em',
};
const godrest0 = {
  m: '.:3 E4:1 | E4:1 B4 B4 A4 | G4:1 F#4 E4 D4 | E4:1 F#4 G4 A4 | '
    + 'B4:3 E4:1 | E4:1 B4 B4 A4 | G4:1 F#4 E4 D4 | E4:1 F#4 G4 A4 | '
    + 'B4:3 B4:1',
  c: 'Em | Em | Em D | C D | B7 | Em | Em D | C D | B7',
};
const godrest1 = {
  m: 'C5:1 A4 B4 C5 | D5:1 E5 B4 A4 | G4:1 E4 F#4 G4 | A4:2 G4:1 A4 | '
    + 'B4:2 C5:1 B4 | B4:1 A4 G4 F#4 | E4:2 G4:.5 F#4 E4:1 | A4:2 G4:1 A4 | '
    + 'B4:1 C5 D5 E5 | B4:1 A4 G4 F#4 | E4:4 | ~:3 E4:1',
  c: 'Am | G | Em | D | G | Em B7 | Em | D | G | Em B7 | Em | Em',
};
const godrest2 = {
  m: 'E4:1 B4 B4 A4 | G4:1 F#4 E4 D4 | E4:1 F#4 G4 A4 | B4:3 E4:1 | '
    + 'E4:1 B4 B4 A4 | G4:1 F#4 E4 D4 | E4:1 F#4 G4 A4 | B4:3 B4:1',
  c: 'Em | Em D | C D | B7 | Em | Em D | C D | B7',
};
const godrest3 = {
  m: 'C5:1 A4 B4 C5 | D5:1 E5 B4 A4 | G4:1 E4 F#4 G4 | A4:2 G4:1 A4 | '
    + 'B4:2 C5:1 B4 | B4:1 A4 G4 F#4 | E4:2 G4:.5 F#4 E4:1 | A4:2 G4:1 A4 | '
    + 'B4:1 C5 D5 E5 | B4:1 A4 G4 F#4',
  c: 'Am | G | Em | D | G | Em B7 | Em | D | G | Em B7',
};
const susanna0 = {
  m: '.:3 G4:.5 A4 | B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 G4 | '
    + 'A4:3 G4:.5 A4 | B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 A4 | '
    + 'G4:3 G4:.5 A4',
  c: '- | G | G | G | D7 | G | G | G D7 | G',
};
const susanna1 = {
  m: 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 G4 | A4:3 G4:.5 A4 | '
    + 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 A4 | G4:3 .:1',
  c: 'G | G | G | D7 | G | G | G D7 | G',
};
const susanna2 = {
  m: 'C5:2 C5 | E5:1 E5:2 E5:1 | D5:1 D5 B4 G4 | A4:3 G4:.5 A4 | '
    + 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 A4 | G4:3 .:1',
  c: 'C | C | G | D7 | G | G | G D7 | G',
};
const susanna3 = {
  m: 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 G4 | A4:3 G4:.5 A4 | '
    + 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 A4 | G4:3 G4:.5 A4 | '
    + 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 G4 | A4:3 G4:.5 A4 | '
    + 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 A4',
  c: 'G | G | G | D7 | G | G | G D7 | G | G | G | G | D7 | G | G | G D7',
};
const susanna4 = {
  m: 'C5:2 C5 | E5:1 E5:2 E5:1 | D5:1 D5 B4 G4 | A4:3 G4:.5 A4 | '
    + 'B4:1 D5 D5 E5 | D5:1 B4 G4 A4 | B4:1 B4 A4 A4',
  c: 'C | C | G | D7 | G | G | G D7',
};
const cripple0 = {
  m: '.:3.5 E5:.5 | G#5:.5 A5 A5 A5 F#5 E5 C#5 A4 | D5:.5 E5 F#5 D5 E5:1 E5:.5 E5 | B4:.5 C#5 E5:1 C#5:.5 B4 A4 F#4 | '
    + 'E4:.5 F#4 A4 B4 A4:1 E5:.5 E5 | G#5:.5 A5:1 B5:.5 A5 F#5 E5 C#5 | D5:.5 E5 F#5 D5 E5:1 E5:.5 E5 | B4:.5 C#5 E5 F#5 E5 C#5 B4 A4 | '
    + 'E4:.5 F#4 A4 B4 A4:1.5 A4:.5',
  c: '- | A | D A | A | E A | A | D A | A | E A',
};
const cripple1 = {
  m: 'B4:.5 C#5 C#5 C#5 B4 A4 F#4 A4 | B4:.5 C#5 B4 A4 F#4:1 A4 | B4:.5 C#5 E5 C#5 B4 A4 F#4 D4 | E4:.5 F#4 A4 B4 A4:1 A4:.5 A4 | '
    + 'B4:.5 C#5 C#5 C#5 B4 C#5 C#5 C#5 | B4:.5 C#5 B4 A4 F#4:1 A4 | B4:.5 C#5 E5 F#5 E5 C#5 B4 A4 | E4:.5 F#4 A4 B4 A4:2',
  c: 'A | A | A | E | A | A | A | E',
};
const cripple2 = {
  m: 'G#5:.5 A5 A5 A5 F#5 E5 C#5 A4 | D5:.5 E5 F#5 D5 E5:1 E5:.5 E5 | B4:.5 C#5 E5:1 C#5:.5 B4 A4 F#4 | E4:.5 F#4 A4 B4 A4:1 E5:.5 E5 | '
    + 'G#5:.5 A5:1 B5:.5 A5 F#5 E5 C#5 | D5:.5 E5 F#5 D5 E5:1 E5:.5 E5 | B4:.5 C#5 E5 F#5 E5 C#5 B4 A4 | E4:.5 F#4 A4 B4 A4:1.5 A4:.5',
  c: 'A | D A | A | E A | A | D A | A | E A',
};
const cripple3 = {
  m: 'B4:.5 C#5 C#5 C#5 B4 A4 F#4 A4 | B4:.5 C#5 B4 A4 F#4:1 A4 | B4:.5 C#5 E5 C#5 B4 A4 F#4 D4 | E4:.5 F#4 A4 B4 A4:1 A4:.5 A4 | '
    + 'B4:.5 C#5 C#5 C#5 B4 C#5 C#5 C#5 | B4:.5 C#5 B4 A4 F#4:1 A4 | B4:.5 C#5 E5 F#5 E5 C#5 B4 A4',
  c: 'A | A | A | E | A | A | A',
};
const joeclark0 = {
  m: '.:3 E5:1 | E5:1 F#5 G5 F#5 | E5:1 D5 C#5 A4 | E5:1 F#5 G5 F#5 | '
    + 'E5:4 | E5:1 F#5 G5 F#5 | E5:1 D5 C#5:2 | A4:.5 B4 C#5 A4 B4:1 G4 | '
    + 'A4:3 E5:1 | F#5:1 G5 F#5 E5 | D5:1 C#5 A4 E5 | F#5:1 G5 F#5 E5 | '
    + '~:3 E5:1 | F#5:1 G5 F#5 E5 | D5:1 C#5:2 A4:.5 B4 | C#5:.5 A4 B4:1 G4 A4 | '
    + '~:2 E4:1 A4',
  c: '- | A | A | A | G | A | A | A G | A | A | A | A A A G | G G G A | A | A | A G G A | A',
};
const joeclark1 = {
  m: 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:1 | A4:.5 B4 C#5:1 A4 B4 | ~:1 E4:2 A4:1 | '
    + 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:.5 B4 | C#5:.5 A4 B4:1 G4 A4 | ~:2 E4:1 A4 | '
    + 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:1 | A4:.5 B4 C#5:1 A4 B4 | ~:1 E4:2 A4:1 | '
    + 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:.5 B4 | C#5:.5 A4 B4:1 G4 A4 | ~:2 .',
  c: 'A | A | A A A G | G G G A | A | A | A G G A | A | A | A | A A A G | G G G A | A | A | A G G A | A -',
};
const joeclark2 = {
  m: 'E5:1 F#5 G5 F#5 | E5:1 D5 C#5 A4 | E5:1 F#5 G5 F#5 | E5:4 | '
    + 'E5:1 F#5 G5 F#5 | E5:1 D5 C#5:2 | A4:.5 B4 C#5 A4 B4:1 G4 | A4:3 E5:1 | '
    + 'F#5:1 G5 F#5 E5 | D5:1 C#5 A4 E5 | F#5:1 G5 F#5 E5 | ~:3 E5:1 | '
    + 'F#5:1 G5 F#5 E5 | D5:1 C#5:2 A4:.5 B4 | C#5:.5 A4 B4:1 G4 A4 | ~:2 E4:1 A4',
  c: 'A | A | A | G | A | A | A G | A | A | A | A A A G | G G G A | A | A | A G G A | A',
};
const joeclark3 = {
  m: 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:1 | A4:.5 B4 C#5:1 A4 B4 | ~:1 E4:2 A4:1 | '
    + 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:.5 B4 | C#5:.5 A4 B4:1 G4 A4 | ~:2 E4:1 A4 | '
    + 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:1 | A4:.5 B4 C#5:1 A4 B4 | ~:1 E4:2 A4:1 | '
    + 'A4:.5 B4 C#5:1 A4 E5 | D5:1 C#5:2 A4:.5 B4',
  c: 'A | A | A A A G | G G G A | A | A | A G G A | A | A | A | A A A G | G G G A | A | A',
};
const cucaracha0 = {
  m: '.:1 D4:.5 D4 G4 G4 B4 B4 | D5:1.5 B4 .:1 | .:.5 B4:1 D5:.5 C5 B4 A4 B4 | C5:1.5 A4 .:1 | '
    + '.:1 D4:.5 D4 F#4 F#4 A4 A4 | C5:1.5 A4 .:1 | .:.5 D5:1 E5:.5 D5 C5 B4 A4 | B4:1.5 G4 .:1 | '
    + '.:1 D4:.5 D4 G4 G4 B4 B4 | D5:4 | ~:.5 D5:1 D5:.5 D5 C5 B4 D5 | C5:1.5 A4 .:1 | '
    + 'D4:.5 E4:1 F#4:.5 A4:1 B4 | C5:1 D5:3 | ~:.5 D5:1 E5:.5 D5 C5 B4 A4 | G4:2 .:.5 D4 D4 D4',
  c: 'G | G | G | D7 | D7 | D7 | D7 | G | G | G | G | D7 | D7 | D7 | D7 | G',
};
const cucaracha1 = {
  m: 'G4:1.5 B4:1 D4:.5 D4 D4 | G4:1.5 B4 .:1 | .:1 G4:.5 G4 F#4 F#4 E4 E4 | D4:2 .:.5 D4 D4 D4 | '
    + 'F#4:1.5 A4:1 D4:.5 D4 D4 | F#4:1.5 A4 .:1 | .:1 D5:.5 E5 D5 C5 B4 A4 | B4:1.5 G4:1 D4:.5 D4 D4 | '
    + 'G4:1.5 B4:1 D4:.5 D4 D4 | G4:1.5 B4 .:1 | .:1 G4:.5 G4 F#4 F#4 E4 E4 | D4:2.5 D4:.5 D4 D4 | '
    + 'F#4:1.5 A4:1 D4:.5 D4 D4 | F#4:1.5 A4 .:1 | .:1 D5:.5 E5 D5 C5 B4 A4',
  c: 'G | G | G | D7 | D7 | D7 | D7 | G | G | G | G | D7 | D7 | D7 | D7',
};
const auld0 = {
  m: '.:3 C4:1 | F4:1.5 E4:.5 F4:1 A4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 F4:.5 A4:1 C5 | '
    + 'D5:3 D5:1 | C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 D4:.5 D4:1 C4 | '
    + 'F4:3 D5:1',
  c: '- | F | C7 | F | Bb | F | C7 A7 | Bb C7 | F',
};
const auld1 = {
  m: 'C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 D5 | C5:1.5 A4:.5 A4:1 C5 | D5:3 D5:1 | '
    + 'C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 D4:.5 D4:1 C4 | F4:3 C4:1',
  c: 'F | C7 | F | Bb | F | C7 A7 | Bb C7 | F',
};
const auld2 = {
  m: 'F4:1.5 E4:.5 F4:1 A4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 F4:.5 A4:1 C5 | D5:3 D5:1 | '
    + 'C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 D4:.5 D4:1 C4 | F4:3 D5:1',
  c: 'F | C7 | F | Bb | F | C7 A7 | Bb C7 | F',
};
const auld3 = {
  m: 'C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 D5 | C5:1.5 A4:.5 A4:1 C5 | D5:3 D5:1 | '
    + 'C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 D4:.5 D4:1 C4',
  c: 'F | C7 | F | Bb | F | C7 A7 | Bb C7',
};
const joshua0 = {
  m: 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 .:1 | G4:.5 E4:1 G4:1.5 .:1 | A4:.5 F4:1 A4 G4:.5 F4 E4 | '
    + 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 F4:.5 G4 | A4:1 G4 F4 E4 | D4:2 .:1 D5:.5 D5 | '
    + 'D5:.5 A4 A4 A4 A4:1 A4 | A4:.5 A4 A4:2 A4:.5 A4 | D5:.5 A4 A4 A4 A4:1 A4 | A4:2 .:1 D5:.5 D5 | '
    + 'D5:1 A4 A4 A4 | A4:1 A4:.5 A4:1 .:.5 F4 G4 | A4:.5 A4 G4:1 F4 E4 | D4:2 .',
  c: 'Dm | Dm | A7 | Dm | Dm | Dm | A7 | A7 A7 A7 Dm | Dm | Dm | Dm | A7 | Dm | Dm | A7 | Dm',
};
const joshua1 = {
  m: 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 .:1 | G4:.5 E4:1 G4:1.5 .:1 | A4:.5 F4:1 A4 G4:.5 F4 E4 | '
    + 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 F4:.5 G4 | A4:1 G4 F4 E4 | D4:2 .:1 D5:.5 D5 | '
    + 'D5:.5 A4 A4 A4 A4:1 A4 | A4:.5 A4 A4:2 A4:.5 A4 | D5:.5 A4 A4 A4 A4:1 A4 | A4:2 .:1 D5:.5 D5 | '
    + 'D5:1 A4 A4 A4 | A4:1 A4:.5 A4:1 .:.5 F4 G4 | A4:.5 A4 G4:1 F4 E4 | D4:2 .',
  c: 'Dm | Dm | A7 | Dm | Dm | Dm | A7 | A7 A7 A7 Dm | Dm | Dm | Dm | A7 | Dm | Dm | A7 | Dm',
};
const joshua2 = {
  m: 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 .:1 | G4:.5 E4:1 G4:1.5 .:1 | A4:.5 F4:1 A4 G4:.5 F4 E4 | '
    + 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 F4:.5 G4 | A4:1 G4 F4 E4 | D4:2 .:1 D5',
  c: 'Dm | Dm | A7 | Dm | Dm | Dm | A7 | Dm',
};
const joshua3 = {
  m: 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 .:1 | G4:.5 E4:1 G4:1.5 .:1 | A4:.5 F4:1 A4 G4:.5 F4 E4 | '
    + 'D4:.5 C#4 D4 E4 F4 E4 F4 G4 | A4:.5 F4:1 A4:1.5 F4:.5 G4 | A4:1 G4 F4 E4',
  c: 'Dm | Dm | A7 | Dm | Dm | Dm | A7',
};
const matilda0 = {
  m: 'F#4:.5 F#4 F#4 F#4 E4:1 E4 | D4:.5 E4 F#4 D4 B3 C#4 D4:1 | A3:1 D4:.5 F#4 A4:1 A4:.5 A4 | A4:.5 A4 A4:1 A4 D4:.5 E4 | '
    + 'F#4:1 F#4:.5 F#4 E4:1 E4 | D4:.5 E4 F#4 D4 B3 C#4 D4:1 | A3:1 D4:.5 F#4 A4:1 G4:.5 F#4 | E4:1 E4:.5 E4 D4:1 .',
  c: 'D A | Bm Bm G D | D A7 | D A7 D D | D A | Bm G | D | A7 D',
};
const matilda1 = {
  m: 'A4:1 A4:.5 A4 A4:1 F#4 | D5:1 D5:.5 C#5 B4:1 A4 | A4:1 A4:.5 A4 B4:1 A4:.5 A4 | A4:1 G4:.5 F#4 E4:1 D4:.5 E4 | '
    + 'F#4:1 F#4:.5 F#4 E4:1 E4 | D4:.5 E4 F#4 D4 B3 C#4 D4:1 | A3:1 D4:.5 F#4 A4:1 G4:.5 F#4 | E4:1 E4:.5 E4 D4:1 .',
  c: 'D | G D | D G | D A | D A7 | Bm G | D | A7 D',
};
const matilda2 = {
  m: 'A4:1 A4:.5 A4 A4:1 F#4 | D5:1 D5:.5 C#5 B4:1 A4 | A4:1 A4:.5 A4 B4:1 A4:.5 A4 | A4:1 G4:.5 F#4 E4:1 D4:.5 E4 | '
    + 'F#4:1 F#4:.5 F#4 E4:1 E4 | D4:.5 E4 F#4 D4 B3 C#4 D4:1 | A3:1 D4:.5 F#4 A4:1 G4:.5 F#4',
  c: 'D | G D | D G | D A | D A7 | Bm G | D',
};
const danny0 = {
  m: '.:1 E4 F4 G4 | A4:3 G4:1 | A4:1 D5 C5 A4 | G4:1 F4 D4:2 | '
    + '.:1 F4 A4 Bb4 | C5:3 D5:1 | C5:1 A4 F4 A4 | G4:4 | '
    + '.:1 E4 F4 G4',
  c: '- | F | F | Bb | Bb | F | Dm7 | Gm7 | C7',
};
const danny1 = {
  m: 'A4:3 G4:1 | A4:1 D5 C5 A4 | G4:1 F4 D4 C4 | D4:1 E4 F4 G4 | '
    + 'A4:3 Bb4:1 | A4:1 G4 F4 G4 | F4:4 | .:1 C5 D5 E5',
  c: 'F | F7 | Bb | Bb | Bb | C7 | F | Bb F F F',
};
const danny2 = {
  m: 'F5:3 E5:1 | E5:1 D5 C5 D5 | C5:1 A4 F4:2 | .:1 C5 D5 E5 | '
    + 'F5:3 E5:1 | E5:1 D5 C5 A4 | G4:4 | .:1 C5 C5 C5',
  c: 'F | Bb | F | C7 | F | Bb | G7 | C7',
};
const danny3 = {
  m: 'A5:3 G5:1 | G5:1 F5 D5 F5 | C5:1 A4 F4:2 | .:1 E4 F4 G4 | '
    + 'A4:1 D5 C5 A4 | G4:1 F4 D4 E4 | F4:4',
  c: 'F7 | Bb | F | Bbm | F | Gm7 C7 | F',
};
const solemio0 = {
  m: '.:.5 F5 F5 E5 | C5:2 | ~:.5 E5 E5 D5 | Bb4:2 | '
    + '~:.5 E5 E5 D5 | D5:.5 C5 C5 Bb4 | A4:1 G4 | F4:1 . | '
    + '.:.5 C5 Bb4 A4',
  c: 'F | F | F | C7 | C7 | C7 | C7 | F | F',
};
const solemio1 = {
  m: 'G4:1 F4 | ~:.5 G4 A4 F4 | E4:1 D4 | ~:.5 E4 F4 G4 | '
    + 'E4:.5 D4 D4:1 | ~:.5 E4 F4 G4 | D4:1 C4 | ~:.5 C5 Bb4 A4 | '
    + 'G4:1 F4 | F4:.5 G4 A4 F4 | E4:1 D4 | ~:.5 Bb4 A4 G4 | '
    + 'C5:.5 A4 G4 F4 | G4:1.5 A4:.5 | G4:1/6 A4 G4 F4:1.5',
  c: 'F | F | Gm | Gm | C7 | C7 | F | F | F | F | Gm | Gm Bbm | F | C7 | F',
};
const solemio2 = {
  m: '.:.5 F5 F5 E5 | C5:1 C5 | ~:.5 E5 E5 D5 | Bb4:2 | '
    + '~:.5 E5 E5 D5 | Bb4:1 Bb4 | ~:.5 G4 A4 Bb4 | C5:2 | '
    + '~:1 .:.5 C5 | C#5:2 | ~:.5 Bb4 F5 C#5 | C5:1 C5 | '
    + '~:.5 A4 G4 F4 | C5:2 | ~:.5 A4 G4 F4 | F4:2 | '
    + '~:.5 F5 F5 E5',
  c: 'F | F | F | C7 | C7 | C7 | C7 | F | F | Bbm | Bbm | F | F | C7 | C7 | F | F',
};
const solemio3 = {
  m: 'F4:.5 F5 F5 E5 | C5:1 C5 | ~:.5 E5 E5 D5 | Bb4:2 | '
    + '~:.5 E5 E5 D5 | Bb4:1 Bb4 | ~:.5 G4 A4 Bb4 | C5:2 | '
    + '~:1 .:.5 C5 | C#5:2 | ~:.5 Bb4 F5 C#5 | C5:1 C5 | '
    + '~:.5 A4 G4 F4 | C5:2 | ~:.5 A4 G4 F4 | F4:2 | '
    + '~:.5 F5 F5 E5',
  c: 'F | F | F | C7 | C7 | C7 | C7 | F | F | Bbm | Bbm | F | F | C7 | C7 | F | F',
};
const tarantella0 = {
  m: '.:1 G5:2/3 G5:1/3 | D5:2/3 D5:1/3 G5:2/3 G5:1/3 | D5:1 C5:2/3 D5:1/3 | Eb5:2/3 Eb5:1/3 Eb5 F5 Eb5 | '
    + 'D5:1 D5:2/3 Eb5:1/3 | D5:2/3 C5:1/3 C5:2/3 D5:1/3 | C5:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 | Bb4:2/3 A4:1/3 Bb4:2/3 A4:1/3 | '
    + 'G4:2/3 .:1/3 G5:2/3 G5:1/3 | D5:2/3 D5:1/3 G5:2/3 G5:1/3 | D5:1 C5:2/3 D5:1/3 | Eb5:2/3 Eb5:1/3 Eb5 F5 Eb5 | '
    + 'D5:1 D5:2/3 Eb5:1/3 | D5:2/3 C5:1/3 C5:2/3 D5:1/3 | C5:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 | Bb4:2/3 A4:1/3 Bb4:2/3 A4:1/3 | '
    + 'G4:2/3 .:1/3 D5:2/3 Eb5:1/3',
  c: '- | Gm | Gm | Cm | Gm | D7 | Gm | D7 | Gm | Gm | Gm | Cm | Gm | D7 | Gm | D7 | Gm',
};
const tarantella1 = {
  m: 'F5:2/3 F5:1/3 G5:2/3 F5:1/3 | Eb5:2/3 D5:1/3 C5:2/3 D5:1/3 | Eb5:2/3 Eb5:1/3 F5:2/3 Eb5:1/3 | D5:2/3 C5:1/3 Bb4:2/3 D5:1/3 | '
    + 'F5:2/3 F5:1/3 G5:2/3 F5:1/3 | Eb5:2/3 D5:1/3 C5:2/3 D5:1/3 | Eb5:1/3 F5 Eb5 D5:2/3 C5:1/3 | Bb4:2/3 .:1/3 D5:2/3 Eb5:1/3 | '
    + 'F5:2/3 F5:1/3 G5:2/3 F5:1/3 | Eb5:2/3 D5:1/3 C5:2/3 D5:1/3 | Eb5:2/3 Eb5:1/3 F5:2/3 Eb5:1/3 | D5:2/3 C5:1/3 Bb4:2/3 D5:1/3 | '
    + 'F5:2/3 F5:1/3 G5:2/3 F5:1/3 | Eb5:2/3 D5:1/3 C5:2/3 D5:1/3 | Eb5:1/3 F5 Eb5 D5:2/3 C5:1/3 | Bb4:2/3 .:1/3 G4:2/3 A4:1/3',
  c: 'Bb | F7 | F7 | Bb | G7 | Cm | F7 | Bb | Bb | F7 | F7 | Bb | G7 | Cm | F7 | Bb Gm',
};
const tarantella2 = {
  m: 'Bb4:1/3 A4 Bb4 C5 Bb4 A4 | Bb4:1/3 A4 Bb4 C5 Bb4 A4 | Bb4:1/3 A4 G4 F#4 G4 A4 | G4:2/3 .:1/3 G4:2/3 A4:1/3 | '
    + 'Bb4:1/3 A4 Bb4 C5 Bb4 C5 | D5:1/3 C5 D5 Eb5 D5 C5 | Bb4:1/3 A4 G4 F#4 G4 A4 | G4:2/3 .:1/3 G4:2/3 A4:1/3 | '
    + 'Bb4:1/3 A4 Bb4 C5 Bb4 A4 | Bb4:1/3 A4 Bb4 C5 Bb4 A4 | Bb4:1/3 A4 G4 F#4 G4 A4 | G4:2/3 .:1/3 G4:2/3 A4:1/3 | '
    + 'Bb4:1/3 A4 Bb4 C5 Bb4 C5 | D5:1/3 C5 D5 Eb5 D5 C5 | Bb4:1/3 A4 G4 F#4 G4 A4 | G4:2/3 .:1/3 F4 G4 A4',
  c: 'Gm Cm | Gm Cm | Gm D7 | Gm | Gm Cm | Gm Cm | Gm D7 | D7 | D7 Cm | Gm Cm | Gm D7 | Gm | Gm Cm | Gm Cm | Gm D7 | Gm F7',
};
const tarantella3 = {
  m: 'Bb4:1/3 A4 Bb4 D5 C#5 D5 | F5:2/3 F5:1/3 F5 G5 F5 | F5:2/3 Eb5:1/3 Eb5 F5 Eb5 | Eb5:2/3 D5:1/3 F4 G4 A4 | '
    + 'Bb4:1/3 A4 Bb4 D5 C#5 D5 | F5:2/3 F5:1/3 F5 E5 F5 | A5:1/3 G5 F5 Eb5 D5 C5 | Bb4:1 Bb4:2/3 .:1/3',
  c: 'Bb | Bb | F7 | Bb | Bb | Bb | F7 | Bb',
};
const tarantella4 = {
  m: 'D5:2/3 D5:1/3 G5:2/3 G5:1/3 | D5:1 C5:2/3 D5:1/3 | Eb5:2/3 Eb5:1/3 Eb5 F5 Eb5 | D5:1 D5:2/3 Eb5:1/3 | '
    + 'D5:2/3 C5:1/3 C5:2/3 D5:1/3 | C5:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 | Bb4:2/3 A4:1/3 Bb4:2/3 A4:1/3 | G4:2/3 .:1/3 G5:2/3 G5:1/3 | '
    + 'D5:2/3 D5:1/3 G5:2/3 G5:1/3 | D5:1 C5:2/3 D5:1/3 | Eb5:2/3 Eb5:1/3 Eb5 F5 Eb5 | D5:1 D5:2/3 Eb5:1/3 | '
    + 'D5:2/3 C5:1/3 C5:2/3 D5:1/3 | C5:2/3 Bb4:1/3 Bb4:2/3 C5:1/3 | Bb4:2/3 A4:1/3 Bb4:2/3 A4:1/3',
  c: 'Gm | Gm | Cm | Gm | D7 | Gm | D7 | Gm | Gm | Gm | Cm | Gm | D7 | Gm | D7',
};
const cumparsita0 = {
  m: 'D4:1 C5 A4 F#4 | .:.5 D4 Eb4 D4 C#4:1 D4 | D4:1 D5 Bb4 G4 | .:.5 D4 Eb4 D4 C#4:1 D4 | '
    + 'D4:1 C5 A4 F#4 | .:.5 D4 Eb4 D4 C#4:1 D4 | D4:1 D5 Bb4 G4 | .:.5 D4 Eb4 D4 C#4:1 D4',
  c: 'D7 | D7 | Gm | Gm | D7 | D7 | Gm | Gm',
};
const cumparsita1 = {
  m: '.:1 G5 F5 G5 | .:.5 F5 G5 F5 G5:1 A5 | Bb5:1 G5 F#5 G5 | .:.5 F#5 G5 F#5 G5:1 A5 | '
    + 'Bb5:1 G5 F#5 G5 | .:.5 F#5 G5 F#5 . G5:1 Bb5:.5 | A4:1 D5 C5 D5 | .:.5 C5 Bb4 A4 G4 Eb4 F#4 C4 | '
    + 'G4:1 Eb5:.5 D5 C5 . Bb4 A4 | G4:1 .:.5 D5 G5:1 .',
  c: 'Cm | Cm | Gm | Gm | D7 | D7 | D7 | D7 | Gm D7 | Gm',
};
const cumparsita2 = {
  m: 'G4:.5 A4 Bb4:1 Bb4:.5 G4 A4 Bb4 | A4:.5 Bb4:.25 A4 G4:3 | .:.5 G5 G5 F5 F5 Eb5 Eb5 D5 | D5:2 C5 | '
    + '.:.5 A5 A5 G5 G5 F#5 F#5:1 | .:.5 Eb5 Eb5 D5 D5:2 | .:.5 C5 . C5 . Bb4 . A4 | G4:1 D4:2 .:1 | '
    + 'G4:.5 A4 Bb4:1 Bb4:.5 G4 A4 Bb4 | A4:.5 Bb4:.25 A4 G4:3 | .:.5 G5 G5 F5 F5 Eb5 Eb5 D5 | C5:3 .:1 | '
    + 'C5:.5 Eb5 . G5 G5 F#5 G5:1 | Bb4:.5 D5 . G5 G5 F#5 G5:1 | .:.5 D5 A5 F#5 D5 C5:1 F#5:.5 | G5:1 D5 Eb5:.5 F#5 G5:1',
  c: 'Gm | Gm | G7 | Cm | C | D7 | Cm D7 | Gm | Gm | Gm | G7 | Cm | Cm | Gm | D7 | Gm D7 D7 Gm',
};

export const SONGS = [
  {
    id: 'jingle', style: 'folk', title: 'Jingle Bells', by: 'James Lord Pierpont', level: 1, bpb: 4,
    blurb: 'The one-horse open sleigh has been fitted with amplifiers.',
    sections: [
      { name: 'First Snow', bpm: 172, lead: jingle0.m, chords: jingle0.c, drums: 'sneak', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Bells', bpm: 176, lead: jingle1.m, chords: jingle1.c, drums: 'rock', gtr: 'stab', bass: 'two', org: 'hold' },
      { name: 'Off the Road', bpm: 180, lead: jingle2.m, chords: jingle2.c, drums: 'punk', gtr: 'chug4', bass: 'root8', org: 'stab' },
      { name: 'Sleigh, Airborne', harm: true, tr: 2, ctr: 2, bpm: 184, lead: jingle3.m, chords: jingle3.c, drums: 'drive', gtr: 'open8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'grace', style: 'folk', title: 'Amazing Grace', by: 'Traditional', level: 2, bpb: 3,
    blurb: 'Long notes and nowhere to hide. Lean on the bends.',
    sections: [
      { name: 'Empty Hall', bpm: 100, lead: grace0.m, chords: grace0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Filling Up', bpm: 102, lead: j(grace1.m, '~:1 . E4'), chords: j(grace1.c, 'D7'), drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Lights On', harm: true, fills: true, tr: 2, ctr: 2, bpm: 104, lead: grace2.m, chords: grace2.c, drums: 'rock', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'ballgame', style: 'folk', title: 'Take Me Out to the Ball Game', by: 'Albert Von Tilzer', level: 2, bpb: 3,
    blurb: 'Seventh inning. Everyone is singing, half of them in tune.',
    sections: [
      { name: 'Organ Fill', bpm: 168, lead: j('G4:1 C5 E5', 'G5:2 E5:1', 'G4:1 B4 D5', 'G5!:3'), chords: j('C', 'C', 'G7', 'G7'), drums: 'none', gtr: 'none', bass: 'hold', org: 'double' },
      { name: 'Seventh Inning', bpm: 172, lead: ballgame0.m, chords: ballgame0.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'Home Run', harm: true, fills: true, tr: 2, ctr: 2, bpm: 176, lead: ballgame1.m, chords: ballgame1.c, drums: 'rock', gtr: 'stab', bass: 'root4', org: 'hold' },
    ],
  },
  {
    id: 'cielito', style: 'folk', title: 'Cielito Lindo', by: 'Quirino Mendoza y Cortés', level: 2, bpb: 3,
    blurb: 'Sing it with your arms around somebody.',
    sections: [
      { name: 'Serenade', bpm: 172, lead: cielito0.m, chords: cielito0.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'Ay, Ay, Ay', harm: true, bpm: 176, lead: cielito1.m, chords: cielito1.c, drums: 'half', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'From the Top', tr: 2, ctr: 2, bpm: 180, lead: cielito0.m, chords: cielito0.c, drums: 'rock', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Everyone Now', harm: true, fills: true, tr: 2, ctr: 2, bpm: 184, lead: cielito1.m, chords: cielito1.c, drums: 'drive', gtr: 'open', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'greensleeves', style: 'folk', title: 'Greensleeves', by: 'Traditional', level: 3, bpb: 2,
    blurb: 'A love song from the 1500s that always wanted a power chord.',
    sections: [
      { name: 'By Candle', bpm: 66, lead: greensleeves0.m, chords: greensleeves0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'arp6' },
      { name: 'My Joy', harm: true, bpm: 66, lead: greensleeves1.m, chords: greensleeves1.c, drums: 'sneak', gtr: 'open', bass: 'hold', org: 'hold' },
      { name: 'By Torch', bpm: 70, lead: greensleeves2.m, chords: greensleeves2.c, drums: 'jig', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'By Floodlight', harm: true, bpm: 70, lead: greensleeves1.m, chords: greensleeves1.c, drums: 'jigrock', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Embers', bpm: [66, 50], lead: j('E4:2/3 G4:1/3 B4:1', 'E5!:2'), chords: j('Em', 'Em'), drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'sailor', style: 'folk', title: 'Drunken Sailor', by: 'Traditional', level: 3, bpb: 4,
    blurb: 'What shall we do with him? Nobody has ever decided.',
    sections: [
      { name: 'Early in the Morning', bpm: 108, lead: j(sailor0.m, sailor0.m), chords: j(sailor0.c, sailor0.c), drums: 'sneak', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'Hoist the Amps', bpm: 116, lead: j(sailor1.m, sailor0.m), chords: j(sailor1.c, sailor0.c), drums: 'toms', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'All Hands', bpm: 120, lead: j(sailor1.m, sailor1.m), chords: j(sailor1.c, sailor1.c), drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Man Overboard', tr: 3, ctr: 3, bpm: 126, lead: j(sailor0.m, sailor1.m), chords: j(sailor0.c, sailor1.c), drums: 'punk', gtr: 'gallop', bass: 'gallop', org: 'hold' },
    ],
  },
  {
    id: 'hava', style: 'folk', title: 'Hava Nagila', by: 'Traditional', level: 4, bpb: 4,
    blurb: 'It starts politely. It does not stay that way.',
    sections: [
      { name: 'Join Hands', bpm: 116, lead: hava0.m, chords: hava0.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'The Circle', bpm: 128, lead: hava1.m, chords: hava1.c, drums: 'half', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Wake Up, Brothers', bpm: [132, 150], lead: hava2.m, chords: hava2.c, drums: 'rock', gtr: 'chug4', bass: 'root8', org: 'hold' },
      { name: 'Chairs in the Air', bpm: [152, 172], lead: j(hava0.m, hava1.m), chords: j(hava0.c, hava1.c), drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
      { name: 'Spinning', tr: 12, bpm: [172, 190], lead: hava3.m, chords: hava3.c, drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'dark', style: 'folk', title: 'Dark Eyes', by: 'Florian Hermann', level: 4, bpb: 4, swing: true,
    blurb: 'Smoke, velvet, and one very dramatic guitarist.',
    sections: [
      { name: 'Corner Table', bpm: 132, lead: dark0.m, chords: dark0.c, drums: 'brush', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Second Glass', fills: true, bpm: 152, lead: dark0.m, chords: dark0.c, drums: 'swing', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'On the Table', harm: true, fills: true, tr: 3, ctr: 3, bpm: 172, lead: dark0.m, chords: dark0.c, drums: 'shuffle', gtr: 'open', bass: 'walk', org: 'hold' },
      { name: 'Lights Up', bpm: [150, 110], lead: j('D5:1 A4 F4 E4', 'D4!:4'), chords: j('Dm A7', 'Dm'), drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'funiculi', style: 'folk', title: 'Funiculì, Funiculà', by: 'Luigi Denza', level: 3, bpb: 2,
    blurb: 'Written in 1880 to celebrate a cable car. Hold on to the rail.',
    sections: [
      { name: 'Ticket Booth', bpm: 112, lead: funiculi0.m, chords: funiculi0.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'Going Up', bpm: 114, lead: funiculi1.m, chords: funiculi1.c, drums: 'jig', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'The View', bpm: 118, lead: funiculi2.m, chords: funiculi2.c, drums: 'jigrock', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Runaway Car', harm: true, bpm: [122, 136], lead: j('.:1 A4:1/3 B4 C5', funiculi2.m), chords: j('C7', funiculi2.c), drums: 'jigrock', gtr: 'stab', bass: 'root4', org: 'hold' },
    ],
  },
  {
    id: 'scotland', style: 'folk', title: 'Scotland the Brave', by: 'Traditional', level: 4, bpb: 4,
    blurb: 'A march for bagpipes. Distortion gets surprisingly close.',
    sections: [
      { name: 'Over the Hill', bpm: 112, lead: scotland0.m, chords: scotland0.c, drums: 'march', gtr: 'none', bass: 'hold', org: 'drone' },
      { name: 'Pipes and Drums', bpm: 118, lead: scotland1.m, chords: scotland1.c, drums: 'march', gtr: 'stab', bass: 'root4', org: 'drone' },
      { name: 'Full Kilt', harm: true, bpm: 124, lead: scotland2.m, chords: scotland2.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'drone' },
      { name: 'Last Charge', tr: 12, bpm: 130, lead: j(scotland3.m, 'D4:1 C4:.5 B3 C4!:2'), chords: j(scotland3.c, 'G7 C'), drums: 'punk', gtr: 'open8', bass: 'root8', org: 'drone' },
    ],
  },
  {
    id: 'turkey', style: 'folk', title: 'Turkey in the Straw', by: 'Traditional', level: 5, bpb: 4, gaps: { easy: 0.72 },
    blurb: 'Barn dance tempo. The barn may not survive.',
    sections: [
      { name: 'Tune Up', bpm: 184, lead: turkey0.m, chords: turkey0.c, drums: 'none', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Barn Door', bpm: 192, lead: turkey1.m, chords: turkey1.c, drums: 'rock', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Hayloft', bpm: 200, lead: turkey2.m, chords: turkey2.c, drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
      { name: 'New Key, Same Turkey', bpm: 200, lead: turkey3.m, chords: turkey3.c, drums: 'sneak', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Chase It', bpm: 204, lead: turkey4.m, chords: turkey4.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Feathers Everywhere', bpm: [204, 216], lead: turkey5.m, chords: turkey5.c, drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'washer', style: 'folk', title: 'The Irish Washerwoman', by: 'Traditional', level: 5, bpb: 2,
    blurb: 'A jig with no rests. Breathe at the ends.',
    sections: [
      { name: 'Soap', bpm: 104, lead: washer0.m, chords: washer0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'drone' },
      { name: 'Water', bpm: 108, lead: washer1.m, chords: washer1.c, drums: 'jig', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'Rinse', bpm: 112, lead: washer2.m, chords: washer2.c, drums: 'jigrock', gtr: 'open', bass: 'root4', org: 'drone' },
      { name: 'Scrub', bpm: 114, lead: washer2.m, chords: washer2.c, drums: 'jigrock', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Spin Cycle', tr: 2, ctr: 2, bpm: [116, 130], lead: j(washer3.m, 'B4:1/3 G4 D4 G4!:1'), chords: j(washer3.c, 'G'), drums: 'jigrock', gtr: 'open', bass: 'root4', org: 'hold' },
    ],
  },
  {
    id: 'maggie', style: 'folk', title: 'Drowsy Maggie', by: 'Traditional', level: 7, bpb: 4, gaps: { easy: 0.72 },
    blurb: 'Despite the name, this one is for people who are wide awake.',
    sections: [
      { name: 'Half Asleep', bpm: 160, lead: maggie0.m, chords: maggie0.c, drums: 'sneak', gtr: 'none', bass: 'two', org: 'drone' },
      { name: 'Second Kettle', bpm: 176, lead: maggie1.m, chords: maggie1.c, drums: 'rock', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Wide Awake', bpm: 180, lead: maggie2.m, chords: maggie2.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Out the Window', bpm: [184, 200], lead: j(maggie3.m, 'E4!:4'), chords: j(maggie3.c, 'Em'), drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'choclo', style: 'folk', title: 'El Choclo', by: 'Ángel Villoldo', level: 6, bpb: 4,
    blurb: 'A tango from 1903. Sharp turns, sharp shoes.',
    sections: [
      { name: 'First Step', bpm: 124, lead: choclo0.m, chords: choclo0.c, drums: 'tango', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'Across the Floor', bpm: 126, lead: j(choclo1.m, choclo2.m), chords: j(choclo1.c, choclo2.c), drums: 'tango', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'Major Mood', bpm: 128, lead: choclo3.m, chords: choclo3.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Turns', bpm: 130, lead: j(choclo4.m, 'D5:2 .:.5 A4 A4 Bb4'), chords: j(choclo4.c, 'D'), drums: 'rock', gtr: 'stab', bass: 'root8', org: 'stab' },
      { name: 'Last Dip', bpm: 134, lead: j(choclo5.m, 'D5:1 A4 D5!:2'), chords: j(choclo5.c, 'Dm'), drums: 'tango', gtr: 'chug4', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'bells', style: 'folk', title: 'Shchedryk (Carol of the Bells)', by: 'Mykola Leontovych', level: 3, bpb: 3,
    blurb: 'Four notes, over and over, and somehow it only gets bigger.',
    sections: [
      { name: 'One Bell', bpm: 150, lead: bells0.m, chords: bells0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'More Bells', bpm: 156, lead: bells1.m, chords: bells1.c, drums: 'sneak', gtr: 'chug4', bass: 'root4', org: 'hold' },
      { name: 'Every Bell', tr: 12, bpm: 162, lead: bells2.m, chords: bells2.c, drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Bell Tower', harm: true, bpm: 166, lead: bells3.m, chords: bells3.c, drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
      { name: 'Ringing Out', harm: true, bpm: [166, 140], lead: j(bells4.m, bells5.m), chords: j(bells4.c, bells5.c), drums: 'punk', gtr: 'open', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'godrest', style: 'folk', title: 'God Rest Ye Merry, Gentlemen', by: 'Traditional', level: 2, bpb: 4,
    blurb: 'The most metal of the carols. It was already in a minor key.',
    sections: [
      { name: 'Carolers at the Door', bpm: 138, lead: godrest0.m, chords: godrest0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Comfort', bpm: 144, lead: godrest1.m, chords: godrest1.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Joy', harm: true, bpm: 152, lead: godrest2.m, chords: godrest2.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Comfort and Joy', harm: true, bpm: 156, lead: j(godrest3.m, 'E4:2 B4', 'E4!:4'), chords: j(godrest3.c, 'Em', 'Em'), drums: 'punk', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'susanna', style: 'folk', title: 'Oh! Susanna', by: 'Stephen Foster', level: 1, bpb: 4,
    blurb: 'A banjo on the knee counts as a second guitar.',
    sections: [
      { name: 'On the Porch', bpm: 176, lead: susanna0.m, chords: susanna0.c, drums: 'none', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Down the Road', bpm: 184, lead: susanna1.m, chords: susanna1.c, drums: 'sneak', gtr: 'stab', bass: 'two', org: 'hold' },
      { name: 'Don’t You Cry', harm: true, bpm: 188, lead: susanna2.m, chords: susanna2.c, drums: 'rock', gtr: 'stab', bass: 'two', org: 'hold' },
      { name: 'Louisiana Bound', bpm: 192, lead: j(susanna3.m, 'G4:3 .:1'), chords: j(susanna3.c, 'G'), drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Banjo on Eleven', harm: true, tr: 5, ctr: 5, bpm: 196, lead: j(susanna4.m, 'G4:2 G4!'), chords: j(susanna4.c, 'G'), drums: 'punk', gtr: 'open8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'cripple', style: 'folk', title: 'Cripple Creek', by: 'Traditional', level: 6, bpb: 4, gaps: { easy: 0.72 },
    blurb: 'Going up fast. Coming down in a whirl.',
    sections: [
      { name: 'Up the Creek', bpm: 168, lead: cripple0.m, chords: cripple0.c, drums: 'sneak', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'In the Water', bpm: 176, lead: cripple1.m, chords: cripple1.c, drums: 'rock', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Up Again', bpm: 184, lead: cripple2.m, chords: cripple2.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'In Deeper', bpm: 188, lead: cripple1.m, chords: cripple1.c, drums: 'punk', gtr: 'stab', bass: 'octave', org: 'stab' },
      { name: 'Flash Flood', bpm: [192, 204], lead: j(cripple2.m, cripple3.m, 'E4:.5 F#4 A4 B4 A4!:2'), chords: j(cripple2.c, cripple3.c, 'E A'), drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'joeclark', style: 'folk', title: 'Old Joe Clark', by: 'Traditional', level: 4, bpb: 4,
    blurb: 'Nobody in this song has a good word for Joe.',
    sections: [
      { name: 'Fare Thee Well', bpm: 176, lead: joeclark0.m, chords: joeclark0.c, drums: 'sneak', gtr: 'none', bass: 'two', org: 'hold' },
      { name: 'Round and Round', bpm: 184, lead: joeclark1.m, chords: joeclark1.c, drums: 'rock', gtr: 'stab', bass: 'two', org: 'stab' },
      { name: 'Sixteen Stories', bpm: 192, lead: joeclark2.m, chords: joeclark2.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Gone, Joe', harm: true, bpm: 200, lead: j(joeclark3.m, 'C#5:.5 A4 B4:1 G4:2', 'A4!:4'), chords: j(joeclark3.c, 'A G', 'A'), drums: 'punk', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'cucaracha', style: 'folk', title: 'La Cucaracha', by: 'Traditional Mexican', level: 4, bpb: 4,
    blurb: 'Five legs, perfect rhythm.',
    sections: [
      { name: 'Under the Stove', bpm: 180, lead: cucaracha0.m, chords: cucaracha0.c, drums: 'sneak', gtr: 'none', bass: 'two', org: 'stab' },
      { name: 'Can’t Walk Anymore', bpm: 188, lead: j(cucaracha1.m, 'G4:3 .:1'), chords: j(cucaracha1.c, 'G'), drums: 'rock', gtr: 'stab', bass: 'two', org: 'hold' },
      { name: 'Across the Kitchen', tr: 3, ctr: 3, bpm: 196, lead: cucaracha0.m, chords: cucaracha0.c, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Lights On, Everybody Run', harm: true, tr: 3, ctr: 3, bpm: 204, lead: j(cucaracha1.m, 'G4:2 G5!'), chords: j(cucaracha1.c, 'G'), drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'auld', style: 'folk', title: 'Auld Lang Syne', by: 'Traditional Scottish', level: 1, bpb: 4,
    blurb: 'Link arms. Nobody knows the second verse.',
    sections: [
      { name: 'Before Midnight', bpm: 104, lead: auld0.m, chords: auld0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Cup of Kindness', bpm: 108, lead: auld1.m, chords: auld1.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Countdown', bpm: 114, lead: auld2.m, chords: auld2.c, drums: 'rock', gtr: 'chug4', bass: 'root8', org: 'hold' },
      { name: 'Happy New Year', harm: true, bpm: 120, lead: j(auld3.m, 'F4:2 F5!'), chords: j(auld3.c, 'F'), drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'joshua', style: 'folk', title: 'Joshua Fit the Battle of Jericho', by: 'Traditional spiritual', level: 4, bpb: 4,
    blurb: 'The walls were warned about the volume.',
    sections: [
      { name: 'Marching Around', bpm: 148, lead: joshua0.m, chords: joshua0.c, drums: 'sneak', gtr: 'none', bass: 'walk', org: 'hold' },
      { name: 'Ram’s Horns', bpm: 160, lead: joshua1.m, chords: joshua1.c, drums: 'rock', gtr: 'stab', bass: 'walk', org: 'stab' },
      { name: 'The Walls', bpm: 168, lead: joshua2.m, chords: joshua2.c, drums: 'toms', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Tumbling Down', harm: true, bpm: 176, lead: j(joshua3.m, 'D4:2 D5!'), chords: j(joshua3.c, 'Dm'), drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold' },
    ],
  },
  {
    id: 'matilda', style: 'folk', title: 'Waltzing Matilda', by: 'Marie Cowan', level: 2, bpb: 4,
    blurb: 'Camping trip with a tragic ending and an excellent chorus.',
    sections: [
      { name: 'By the Billabong', bpm: 104, lead: matilda0.m, chords: matilda0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Who’ll Come A-Waltzing', bpm: 108, lead: matilda1.m, chords: matilda1.c, drums: 'half', gtr: 'open', bass: 'two', org: 'hold' },
      { name: 'Jolly Jumbuck', bpm: 116, lead: matilda0.m, chords: matilda0.c, drums: 'rock', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'You and Me', harm: true, bpm: 120, lead: j(matilda2.m, 'E4:1 E4:.5 E4 D4!:2'), chords: j(matilda2.c, 'A7 D'), drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'danny', style: 'folk', title: 'Danny Boy (Londonderry Air)', by: 'Traditional Irish', level: 3, bpb: 4,
    blurb: 'The pipes are calling. So is the solo.',
    sections: [
      { name: 'From Glen to Glen', bpm: 88, lead: danny0.m, chords: danny0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Down the Mountainside', fills: true, bpm: 92, lead: danny1.m, chords: danny1.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Come Ye Back', harm: true, fills: true, bpm: 96, lead: danny2.m, chords: danny2.c, drums: 'rock', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'I’ll Be Here', harm: true, bpm: [98, 78], lead: j(danny3.m, 'F5!:4'), chords: j(danny3.c, 'F'), drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'solemio', style: 'folk', title: '’O Sole Mio', by: 'Eduardo di Capua', level: 4, bpb: 2,
    blurb: 'Written in Naples, sung on every gondola anyway.',
    sections: [
      { name: 'Morning', bpm: 76, lead: solemio0.m, chords: solemio0.c, drums: 'none', gtr: 'none', bass: 'hold', org: 'arp6' },
      { name: 'After the Storm', bpm: 80, lead: solemio1.m, chords: solemio1.c, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'My Own Sun', harm: true, bpm: 84, lead: solemio2.m, chords: solemio2.c, drums: 'rock', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'High Noon', harm: true, bpm: [88, 78], lead: j(solemio3.m, 'F4:1 F5!'), chords: j(solemio3.c, 'F'), drums: 'drive', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'tarantella', style: 'folk', title: 'Tarantella', by: 'Traditional Italian', level: 5, bpb: 2,
    blurb: 'The cure for a spider bite is to dance faster.',
    sections: [
      { name: 'First Bite', bpm: 126, lead: tarantella0.m, chords: tarantella0.c, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'Into the Square', bpm: 132, lead: tarantella1.m, chords: tarantella1.c, drums: 'jig', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'Spinning', bpm: 138, lead: tarantella2.m, chords: tarantella2.c, drums: 'jigrock', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Everybody In', bpm: 142, lead: tarantella3.m, chords: tarantella3.c, drums: 'jigrock', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Cured', bpm: [146, 164], lead: j(tarantella4.m, 'G4:2/3 D5:1/3 G5!:1'), chords: j(tarantella4.c, 'Gm'), drums: 'jigrock', gtr: 'open', bass: 'root4', org: 'hold' },
    ],
  },
  {
    id: 'cumparsita', style: 'folk', title: 'La Cumparsita', by: 'Gerardo Matos Rodríguez', level: 6, bpb: 4,
    blurb: 'The tango. Look stern and do not miss.',
    sections: [
      { name: 'Entrance', bpm: 118, lead: cumparsita0.m, chords: cumparsita0.c, drums: 'tango', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'Long Stride', bpm: 122, lead: cumparsita1.m, chords: cumparsita1.c, drums: 'tango', gtr: 'stab', bass: 'root4', org: 'hold' },
      { name: 'The Little Parade', bpm: 124, lead: cumparsita2.m, chords: cumparsita2.c, drums: 'rock', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'One More Turn', harm: true, bpm: 128, lead: cumparsita0.m, chords: cumparsita0.c, drums: 'tango', gtr: 'open8', bass: 'root8', org: 'hold' },
    ],
  },
];
