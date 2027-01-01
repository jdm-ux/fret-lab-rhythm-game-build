// Six more public-domain melodies, taken from Mutopia Project scores (see README).
// The band arrangements, intros, bridges and endings are original to Fret Lab.
// '~' carries the previous note on, usually across a bar line.

const j = (...a) => a.join(' | ');

/* ---------- Canon in D ---------- */
const CA = 'F#5:2 E5 | D5:2 C#5 | B4:2 A4 | B4:2 C#5 | '
  + 'D5:2 C#5 | B4:2 A4 | G4:2 F#4 | G4:2 E4';
const CB = 'D4:1 F#4 A4 G4 | F#4:1 D4 F#4 E4 | D4:1 B3 D4 A4 | G4:1 B4 A4 G4 | '
  + 'F#4:1 D4 E4 C#5 | D5:1 F#5 A5 A4 | B4:1 G4 A4 F#4 | D4:1 D5 D5:1.5 C#5:.5';
const CC = 'D5:.5 C#5 D5 D4 C#4 A4 E4 F#4 | D4:.5 D5 C#5 B4 C#5 F#5 A5 B5 | G5:.5 F#5 E5 G5 F#5 E5 D5 C#5 | B4:.5 A4 G4 F#4 E4 G4 F#4 E4 | '
  + 'D4:.5 E4 F#4 G4 A4 E4 A4 G4 | F#4:.5 B4 A4 G4 A4 G4 F#4 E4 | D4:.5 B3 B4 C#5 D5 C#5 B4 A4 | G4:.5 F#4 E4 B4 A4 B4 A4 G4';
const CD = 'F#4:1 F#5 E5:2 | .:1 D5 F#5:2 | B5:2 A5 | B5:2 C#6 | '
  + 'D6:1 D5 C#5:2 | .:1 B4 D5:2 | D5:3 D5:1 | D5:1 G5 E5 A5';
const CE = 'A5:.5 F#5:.25 G5 A5:.5 F#5:.25 G5 A5 A4 B4 C#5 D5 E5 F#5 G5 | F#5:.5 D5:.25 E5 F#5:.5 F#4:.25 G4 A4 B4 A4 G4 A4 F#4 G4 A4 | G4:.5 B4:.25 A4 G4:.5 F#4:.25 E4 F#4 E4 D4 E4 F#4 G4 A4 B4 | G4:.5 B4:.25 A4 B4:.5 C#5:.25 D5 A4 B4 C#5 D5 E5 F#5 G5 A5 | '
  + 'F#5:.5 D5:.25 E5 F#5:.5 E5:.25 D5 E5 C#5 D5 E5 F#5 E5 D5 C#5 | D5:.5 B4:.25 C#5 D5:.5 D4:.25 E4 F#4 G4 F#4 E4 F#4 D5 C#5 D5 | B4:.5 D5:.25 C#5 B4:.5 A4:.25 G4 A4 G4 F#4 G4 A4 B4 C#5 D5 | B4:.5 D5:.25 C#5 D5:.5 C#5:.25 B4 C#5 D5 E5 D5 C#5 D5 B4 C#5';
const CF = 'F#5:.5 F#4 G4 F#4 E4 E5 F#5 E5 | D5:.5 F#4 D4 B4 A4 A3 G3 A3 | B3:.5 B4 C#5 B4 A4 A3 G3 A3 | B3:.5 B4 A4 B4 C#5 C#4 B3 C#4 | '
  + 'D4:.5 D5 E5 D5 C#5 C#4 D4 C#4 | B3:.5 B4 A4 B4 C#5 C#4 F#4 E4 | D4:.5 D5 E5 G5 F#5 F#4 A4 F#5 | D5:.5 G5 F#5 G5 E5 A4 G4 A4';

/* ---------- The Entertainer ---------- */
const EI = 'D6:.25 E6 C6 A5:.5 B5:.25 G5:.5 | D5:.25 E5 C5 A4:.5 B4:.25 G4:.5 | D4:.25 E4 C4 .:1.25 | .:1 G5:.5 D4:.25 Eb4';
const EA = 'E4:.25 C5:.5 E4:.25 C5:.5 E4:.25 C5 | ~:1.25 C6:.25 D6 Eb6 | E6:.25 C6 D6 E6:.5 B5:.25 D6:.5 | C6:1.5 D4:.25 Eb4 | '
  + 'E4:.25 C5:.5 E4:.25 C5:.5 E4:.25 C5 | ~:1.5 A5:.25 G5 | F#5:.25 A5 C6 E6:.5 D6:.25 C6 A5 | D6:1.5 D4:.25 Eb4 | '
  + 'E4:.25 C5:.5 E4:.25 C5:.5 E4:.25 C5 | ~:1.25 C6:.25 D6 Eb6 | E6:.25 C6 D6 E6:.5 B5:.25 D6:.5 | C6:1.5 C6:.25 D6 | '
  + 'E6:.25 C6 D6 E6:.5 C6:.25 D6 C6 | E6:.25 C6 D6 E6:.5 C6:.25 D6 C6 | E6:.25 C6 D6 E6:.5 B5:.25 D6:.5 | C6:1.5 D4:.25 Eb4';
const EB = 'G5:.5 A5:.25 G5:.5 E5:.25 F5 F#5 | G5:.5 A5:.25 G5:.5 E5:.25 C5 G4 | A4:.25 B4 C5 D5 E5 D5 C5 D5 | G4:.25 E5 F5 G5 A5 G5 E5 F5 | '
  + 'G5:.5 A5:.25 G5:.5 E5:.25 F5 F#5 | G5:.5 A5:.25 G5:.5 G5:.25 A5 Bb5 | B5:.25 B5:.5 B5 A5:.25 F#5 D5 | G5:1.25 E5:.25 F5 F#5 | '
  + 'G5:.5 A5:.25 G5:.5 E5:.25 F5 F#5 | G5:.5 A5:.25 G5:.5 E5:.25 C5 G4 | A4:.25 B4 C5 D5 E5 D5 C5 D5 | C5:1.25 G4:.25 F#4 G4 | '
  + 'C5:.5 A4:.25 C5:.5 A4:.25 C5 A4 | G4:.25 C5 E5 G5:.5 E5:.25 C5 G4 | A4:.5 C5 E5:.25 D5:.5 C5:.25 | ~:1.25 E6:.25 F6 F#6';
const EC = 'A5:.25 G#5 A5:1 C6:.5 | D6:.5 Bb4:.25 A4 Bb4 C5 D5:.5 | F5:.25 E5 F5:1 A5:.5 | Bb5:.5 G4:.25 F#4 G4 A4 Bb4 G5 | '
  + 'D5:.5 G5:.25 D5:.5 G5:.25 D5:.5 | C5:1 F5 | E5:.25 G#5 B5 E6:.5 D6:.25 B5 C6 | A5:1 Bb5 | '
  + 'A5:.25 G#5 A5:1 C6:.5 | D6:.5 Bb4:.25 A4 Bb4 C5 D5:.5 | F5:.25 E5 F5:1 A5:.5 | Bb5:.5 G4:.25 F#4 G4 A4 Bb4 G5 | '
  + 'D5:.5 G5:.25 D5:.5 G5:.25 D5:.5 | C5:1 F5:.75 F5:.25 | A5:.25 C6:.5 G5 C5:.25 D5 E5 | F5:.5 B4:.25 C5 D5 E5 F5 G5';

/* ---------- Turkish March ---------- */
const TA = '.:1 B4:.25 A4 G#4 A4 | C5:1 D5:.25 C5 B4 C5 | E5:1 F5:.25 E5 Eb5 E5 | B5:.25 A5 G#5 A5 B5 A5 G#5 A5 | '
  + 'C6:1 A5:.5 C6 | B5:.5 A5 G5 A5 | B5:.5 A5 G5 A5 | B5:.5 A5 G5 F#5 | '
  + 'E5:1 E5:.5 F5 | G5:.5 G5 A5:.25 G5 F5 E5 | D5:.5 G4 E5 F5 | G5:.5 G5 A5:.25 G5 F5 E5 | '
  + 'D5:1 C5:.5 D5 | E5:.5 E5 F5:.25 E5 D5 C5 | B4:.5 E4 C5 D5 | E5:.5 E5 F5:.25 E5 D5 C5';
const TB = 'B4:1 B4:.25 A4 G#4 A4 | C5:1 D5:.25 C5 B4 C5 | E5:1 F5:.25 E5 Eb5 E5 | B5:.25 A5 G#5 A5 B5 A5 G#5 A5 | '
  + 'C6:1 A5:.5 B5 | C6:.5 B5 A5 G#5 | A5:.5 E5 F5 D5 | C5:1 B4';
const TC = 'A4:1 A5:.5 B5 | C#6:1 A5:.5 B5 | C#6:.5 B5 A5 G#5 | F#5:.5 G#5 A5 B5 | '
  + 'G#5:.5 E5 A5 B5 | C#6:1 A5:.5 B5 | C#6:.5 B5 A5 G#5 | F#5:.5 B5 G#5 E5';
const TD = 'A5:1 C#6:.25 D6 C#6 B5 | A5:.25 B5 A5 G#5 F#5 A5 G#5 F#5 | F5:.25 F#5 G#5 F5 C#5 Eb5 F5 C#5 | F#5:.25 F5 F#5 G#5 A5 G#5 A5 B5 | '
  + 'C#6:.25 C6 C#6 C6 C#6 D6 C#6 B5 | A5:.25 B5 A5 G#5 F#5 A5 G#5 F#5 | E5:.25 F#5 G#5 E5 C#5 Eb5 E5 C#5 | Eb5:.25 E5 F#5 Eb5 C5 C#5 Eb5 C5 | '
  + 'C#5:1 E5:.25 D5 C#5 B4 | A4:.25 B4 C#5 D5 E5 F#5 G#5 A5 | A5:.25 G#5 F#5 E5 E5 D5 C#5 B4 | A4:.25 B4 C#5 D5 E5 F#5 G#5 A5 | '
  + 'Bb5:.5 B5 E5:.25 D5 C#5 B4 | A4:.25 B4 C#5 D5 E5 F#5 G#5 A5 | A5:.25 G#5 F#5 E5 E5 D5 C#5 B4 | C#5:.25 E5 A4 C#5 B4 D5 G#4 B4';
const TE = 'A4:1 C#6:.25 D6 C#6 B5 | A5:.25 B5 A5 G#5 F#5 A5 G#5 F#5 | F5:.25 F#5 G#5 F5 C#5 Eb5 F5 C#5 | F#5:.25 F5 F#5 G#5 A5 G#5 A5 B5 | '
  + 'C#6:.25 C6 C#6 C6 C#6 C6 C#6 Bb5 | D6:.25 C#6 D6 C#6 D6 C#6 D6 C#6 | D6:.25 C#6 B5 A5 G#5 A5 B5 G#5 | A5:.25 B5 C#6 F#5 F5 F#5 G#5 F5';
const TF = 'A4:1 A4:.25 A5 B4 B5 | C#5:.25 C#6:.75 A4:.25 A5 B4 B5 | C#5:.25 C#6 B4 B5 A4 A5 G#4 G#5 | F#4:.25 F#5 G#4 G#5 A4 A5 B4 B5 | '
  + 'G#4:.25 G#5 E4 E5 A4 A5 B4 B5 | C#5:.25 C#6:.75 A4:.25 A5 B4 B5 | C#5:.25 C#6 B4 B5 A4 A5 G#4 G#5 | F#4:.25 F#5 B4 B5 G#4 G#5 E4 E5';
const TG = 'A5:1 A5 | C#6:.75 C#6:.25 C#6:1 | ~:1 C#6 | ~:1 D6:.25 C#6 B5 C#6 | '
  + 'D6:.25 C#6 B5 C#6 D6:1 | ~:1 C#6:.5 C#6 | C#6:.5 C#6 B5:1 | ~:.5 E6 C#6:1 | '
  + '~:1 C#6 | ~:1 D6:.25 C#6 B5 C#6 | D6:.25 C#6 B5 C#6 D6:1 | ~:1 C#6 | '
  + '~:1 B5:.5 B5 | B5:.5 B5 A5:1';

/* ---------- Caprice No. 24 ---------- */
const P0 = 'A4:.75 A4:.25 A4 C5 B4 A4 | E5:.75 E4:.25 E4 G#4 F#4 E4 | A4:.75 A4:.25 A4 C5 B4 A4 | E5:1 E4 | '
  + 'A4:.75 A4:.25 A4 C5 B4 A4 | E5:.75 E4:.25 E4 G#4 F#4 E4 | A4:.75 A4:.25 A4 C5 B4 A4 | E5:1 E4 | '
  + 'A5:.75 A5:.25 A5 Bb5 A5 G5 | F5:.75 D5:.25 D5 F5 E5 D5 | G5:.75 G5:.25 G5 A5 G5 F5 | E5:.75 C5:.25 C5 E5 D5 C5 | '
  + 'F5:.75 B4:.25 B4 D5 C5 B4 | E5:.75 A4:.25 A4 C5 B4 A4 | F4:.75 Eb5:.25 E4 E5 D5 B4 | A4:1 A3';
const P1 = 'E6:1/3 C6 A5 E5 C5 A4 | B5:1/3 G#5 E5 B4 G#4 E4 | E6:1/3 C6 A5 E5 C5 A4 | E5:1 E4 | '
  + 'E6:1/3 C6 A5 E5 C5 A4 | B5:1/3 G#5 E5 B4 G#4 E4 | E6:1/3 C6 A5 E5 C5 A4 | E5:1 E4 | '
  + 'A6:1/3 E6 C#6 A5 E5 C#5 | A4:1/3 D5 F5 A5 D6 F6 | G6:1/3 D6 B5 G5 D5 B4 | G4:1/3 C5 E5 G5 C6 E6 | '
  + 'B5:1/3 G#5 F5 D5 B4 G#4 | A5:1/3 E5 C5 A4 E4 C4 | B4:1/3 D5 F5 E4 E5 G#4 | A4:1 A3';
const P2 = 'A4:.25 G#4 A4 G#4 A4 B4 C5 D5 | E5:.25 Eb5 E5 Eb5 E5 D5 C5 B4 | A4:.25 G#4 A4 G#4 A4 B4 C5 D5 | E5:.25 Eb5 E5 Eb5 E5:.5 E4 | '
  + 'A4:.25 G#4 A4 G#4 A4 B4 C5 D5 | E5:.25 Eb5 E5 Eb5 E5 D5 C5 B4 | A4:.25 G#4 A4 G#4 A4 B4 C5 D5 | E5:.25 Eb5 E5 Eb5 E5:.5 E4 | '
  + 'A5:.25 G#5 A5 G#5 A5 G5 F5 E5 | D5:.25 C#5 D5 C#5 D5 E5 F5 D5 | G5:.25 F#5 G5 F#5 G5 F5 E5 D5 | C5:.25 B4 C5 B4 C5 D5 E5 C5 | '
  + 'F5:.25 E5 F5 E5 F5 D5 C5 B4 | E5:.25 Eb5 E5 Eb5 E5 C5 B4 A4 | B4:.25 Bb4 B4 Bb4 B4 F5 E5 G#4 | A4:.25 G#4 A4 G#4 A4:1';
const P3 = 'A4:1.5 A4:.5 | G#4:.5 B4 E5:1 | C5:1.5 A4:.5 | B4:.5 Eb5 F5 E5 | '
  + 'A4:1.5 A4:.5 | G#4:.5 B4 E5:1 | C5:1.5 A4:.5 | B4:.5 Eb5 F5 E5 | '
  + 'A5:1.5 C#5:.5 | D5:.5 E5 F5 F#5 | G5:1.5 B4:.5 | C5:.5 D5 Eb5 E5 | '
  + 'F5:1.5 B4:.5 | E5:1.5 A4:.5 | B4:.5 F5 E5 G#4 | B4:1 A4';
const P4 = 'A3:.25 A5 G#5 G5 F#5 F5 E5 Eb5 | F5:.25 E5 Eb5 F5 E5 B4 G#4 E4 | A4:.25 A5 G#5 G5 F#5 F5 E5 Eb5 | F5:.25 E5 Eb5 F5 E5:.5 E4 | '
  + 'A3:.25 A5 G#5 G5 F#5 F5 E5 Eb5 | F5:.25 E5 Eb5 F5 E5 B4 G#4 E4 | A4:.25 A5 G#5 G5 F#5 F5 E5 Eb5 | F5:.25 E5 Eb5 F5 E5:.5 E4 | '
  + 'A4:.25 A5 G#5 G5 F#5 F5 E5 D5 | C#5:.25 E5 A4 C#5 D5 A4 F4 D4 | G4:.25 G5 F#5 F5 E5 Eb5 D5 C5 | B4:.25 D5 G4 B4 C5 G4 E4 C4 | '
  + 'F4:.25 F5 E5 Eb5 D5 C#5 C5 B4 | E4:.25 E5 Eb5 D5 C#5 C5 B4 A4 | F4:.25 E4 Eb4 D4 C#4 C4 B3 G#3 | A3:.25 A5 E5 C5 A4 E4 C4 A3';
const P5 = 'A3:1 C6:.25 A5 E5 C5 | A4:.25 E5 C5 A4 B5 G#5 E5 D6 | B5:.25 E5 G#5 E5 C6 A5 E5 C5 | A4:.25 E5 C5 A4 B5 G#5 E5 E5 | '
  + 'B4:.25 G4 E4:.5 C6:.25 A5 E5 C5 | A4:.25 E5 C5 A4 B5 G#5 E5 D6 | B5:.25 E5 G#5 E5 C6 A5 E5 C5 | A4:.25 E5 C5 A4 B5 G#5 E5 E5 | '
  + 'B4:.25 G4 E4:.5 E6:.25 C#6 A5 E5 | C5:.25 A4 G4 E4 F4 D4 D6 A5 | F5:.25 D5 F4 D4 D6 B5 G5 F5 | D5:.25 B4 F4 D4 E4 C4 C6 G5 | '
  + 'E5:.25 C5 E4 C4 B5 A5 G#5 F5 | E5:.25 D5 C5 B4 A4 G4 F4 E4 | D4:.25 C4 B3 A3 F4 D4 A5 F5 | G#4:.25 E4 B5 G5 A5 E5 C5 A4';

const CC4 = 'D A | Bm F#m | G D | G A', CC8 = j(CC4, CC4);
const cEA = 'C C7 | F C | G G7 | C | C C7 | F C | D7 | G | C C7 | F C | G G7 | C | C C7 | F | C G7 | C';
const cEB = 'C | C | F | C | C | C | G D7 | G | C | C | F | C C7 | F F#dim | C | D7 G7 | C';
const cEC = 'F | Bb | Dm | Gm | Gm G7 | F Dm | E7 | Am C7 | F | Bb | Dm | Gm | Gm G7 | F A | F C7 | F';
const cTA = 'Am | Am | Am | Am | Am | Em | Em | Em B7 | E | C | G | C | G | Am | E | Am', cTB = 'E | Am | Am | Am | F | Am Dm | Am Dm | Am E';
const cTC = 'A | A | A | D B7 | E | A | A | D E', cTD = 'A | F#m | C# | F#m | C# | F#m | C#m | G# | C#m | A | E7 | A | E7 | A | E7 | A D';
const cP = 'Am | E | Am | E | Am | E | Am | E | A7 | Dm | G7 | C | Dm | Am | F E7 | Am', cP3 = 'Am | E | Am | B7 E | Am | E | Am | B7 E | A7 | Dm | G7 | C | Dm | Am | E7 | Am';
const cP5 = 'Am | Am E | E Am | Am E | E Am | Am E | E Am | Am E | E A | A Dm | Dm G | G C | C E | E Am | Dm | E Am';
/* ---------- Für Elise (each 3/8 bar is written as one 3/4 bar at double the speed) ---------- */
const FA = 'E5:.5 Eb5 E5 B4 D5 C5 | A4:1.5 C4:.5 E4 A4 | B4:1.5 E4:.5 G#4 B4 | C5:1.5 E4:.5 E5 Eb5 | E5:.5 Eb5 E5 B4 D5 C5 | A4:1.5 C4:.5 E4 A4 | B4:1.5 E4:.5 C5 B4';
const cFA = 'Am | Am | E | Am | Am | Am | E';
const FB = 'E5:1.5 G4:.5 F5 E5 | D5:1.5 F4:.5 E5 D5 | C5:1.5 E4:.5 D5 C5 | B4:1.5 E4:.5 E5:1 | .:.5 E5 E6:1.5 Eb5:.5 | E5:1.5 Eb5:.5 E5 Eb5';
const cFB = 'C | G | Am | E | E | E';
const FC = 'C5:2 F5:.75 E5:.25 | E5:1 D5 Bb5:.75 A5:.25 | A5:.5 G5 F5 E5 D5 C5 | Bb4:1 A4 A4:.25 G4 A4 Bb4 | C5:2 D5:.5 Eb5 | E5:1.5 E5:.5 F5 A4 | C5:2 D5:.75 B4:.25';
const FD = 'C5:.25 G5 G4 G5 A4 G5 B4 G5 C5 G5 D5 G5 | E5 G5 C6 B5 A5 G5 F5 E5 D5 G5 F5 D5 | C5 G5 G4 G5 A4 G5 B4 G5 C5 G5 D5 G5 | E5 G5 C6 B5 A5 G5 F5 E5 D5 G5 F5 D5 | '
  + 'E5 F5 E5 Eb5 E5 B4 E5 Eb5 E5 B4 E5 Eb5 | E5:1.5 B4:.5 E5 Eb5 | E5:1.5 B4:.5 E5 Eb5 | E5 Eb5 E5 Eb5 E5 Eb5';

/* ---------- Prelude to Carmen ---------- */
const BA = 'A4:.5 A4:.25 A4 A4 E4 D4 E4 | A4:.5 A4:.25 A4 A4 B4 C#5 B4 | A4:.5 A4:.25 A4 B4 A4 G#4 A4 | B4:2 | D5:.5 D5:.25 D5 D5 A4 G4 A4 | D5:.5 D5:.25 D5 D5 E5 F#5 E5 | D5:.5 D5:.25 C#5 B4:.5 B4:.25 A4 | G#4:2 | '
  + 'A4:.5 A4:.25 A4 A4 E4 D4 E4 | A4:.5 A4:.25 A4 A4 B4 C#5 B4 | A4:.5 A4:.25 A4 B4 A4 G#4 A4 | B4:2 | E5:.5 E5:.25 E5 E5 D5 C5 D5 | E5:.5 E5:.25 E5 E5 D5 C5 D5 | E5:.5 E4:.25 F#4 G#4:.5 E4:.25 C#5 | B4:1 A4';
const cBA = 'A E | A E | A | B7 E | D A | D A | D E | C# E | A E | A E | A | B7 E | C | C | E7 | E7 A';
const BB = 'C#5:.5 F#5 C#5 B4 | A4:.5 G#4:.25 F#4 G#4:.5 C#4 | F#4:.5 G#4 A4 C#5 | F4:.5 Eb4:.25 F4 C#4:.5 C#4';
const BB2 = 'C#5:.5 F#5 C#5 B4 | A4:.5 G#4:.25 F#4 G#4:.5 C#4 | F#4:.5 G#4 A4 C#5 | F4:.5 Eb4:.25 F4 C#4:1';
const BC = 'D5:.25 D5 D5:.5 E5:.25 E5 E5:.5 | F#5:.25 F#5 F#5:.5 D5:.25 D5 D5:.5 | .:.25 C#5:.5 G#4 C#5 D5:.25 | .:.25 C#5:.5 G#4:.25 C#5:1 | D5:.25 D5 D5:.5 E5:.25 E5 E5:.5 | F#5:.25 F#5 F#5:.5 D5:.25 D5 D5:.5 | (G#4:.25 G#5)x4 | (G#4:.25 G#5)x3 E5!:.5';
const cBC = 'D E | F# D | C# | C# | D E | F# D | G# A | E7';
const TO = 'C5:1 D5:.75 C5:.25 | A4:1 A4 | A4:.75 G4:.25 A4:.75 Bb4:.25 | A4:2 | Bb4:1 G4:.75 C5:.25 | A4:2 | F4:1 D4:.75 G4:.25 | C4:2 | G4:2 | G4:.5 D5 C5 Bb4 | A4:.5 G4 A4 Bb4 | A4:2 | '
  + 'E4:1 A4 | A4:1 G#4:.75 B4:.25 | E4:2 | E4:.5 D4:1/6 E4 D4 C4:.5 D4 | G3:.5 A3 Bb3:1 | Bb3:.5 A3:1/6 Bb3 A3 F3:.5 D4';
const cTO = 'F | F | F | F | Gm C7 | F | Dm G7 | C | Bb | Gm | Dm | Dm | Am | E | A | C7 | C7 | C7';
const TOe = 'C4:1.5 .:.5 | C4:.25 D4 E4 F4 G4 A4 Bb4 C5';
const BF = '(E5:.25 D5 C5 D5)x2 | (E5 D5 C5 D5)x2 | (E4:.25 E5)x4 | (E4 E5)x4 | A4!:1 E5! | A5!:2';

export const MORE_SONGS = [
  {
    id: 'canon', source: ['Michael Fischer v. Mollard', 'by/4.0'], title: 'Canon in D', by: 'Johann Pachelbel', level: 3, bpb: 4,
    blurb: 'Eight chords, over and over, with more to do each time round.',
    sections: [
      { name: 'Ground Bass', bpm: 112, lead: 'D4:2 A3 | B3:2 F#3 | G3:2 D4 | G3:2 A3', chords: CC4, drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'First Voice', bpm: 112, lead: CA, chords: CC8, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'Walking', bpm: 116, lead: CB, chords: CC8, drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Running', bpm: 120, lead: CC, chords: CC8, drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Open Sky', harm: true, bpm: 120, lead: CD, chords: CC8, drums: 'half', gtr: 'open', bass: 'root8', org: 'arp' },
      { name: 'All Voices', bpm: 120, lead: CE, chords: CC8, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Leaps', bpm: 124, lead: CF, chords: CC8, drums: 'rock', gtr: 'open8', bass: 'octave', org: 'hold' },
      { name: 'Home', bpm: [120, 96], lead: 'D5!:2 A4!:2 | D5!:4', chords: 'D A | D', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'elise', title: 'Für Elise', by: 'Ludwig van Beethoven', level: 4, bpb: 3,
    blurb: 'You know the first nine notes. The middle is another story.',
    sections: [
      { name: 'Letter', bpm: 138, lead: j('.:2 E5:.5 Eb5', FA, 'A4:2 E5:.5 Eb5'), chords: j('Am', cFA, 'Am'), drums: 'none', gtr: 'none', bass: 'hold', org: 'arp' },
      { name: 'Letter (Underlined)', bpm: 144, lead: j(FA, 'A4:1.5 B4:.5 C5 D5'), chords: j(cFA, 'Am'), drums: 'half', gtr: 'chug4', bass: 'root4', org: 'hold' },
      { name: 'Second Thoughts', bpm: 148, lead: j(FB, FA, 'A4:1.5 C5:.5 C5 C5'), chords: j(cFB, cFA, 'Am C7'), drums: 'rock', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Sunny Spell', bpm: 138, harm: true, lead: FC, chords: 'F | Bb | C7 | F | F | Am | Dm G', drums: 'sneak', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Spilled Ink', bpm: 138, lead: FD, chords: 'C | F G | C | F G | E | E | E | E', drums: 'rock', gtr: 'stab', bass: 'root8', org: 'stab' },
      { name: 'Letter (Shouted)', bpm: 156, tr: 12, lead: j(FA, 'A4:1.5 B4:.5 C5 D5'), chords: j(cFA, 'Am'), drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Unsent', bpm: 156, drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'hold', chords: 'Am | F | C | G | Am | F | Dm | E',
        lead: 'A4:.5 C5 E5 A5 G5 E5 | F5:1.5 E5:.5 D5 C5 | E5:.5 G5 C6 B5 G5 E5 | D5:1.5 B4:.5 C5 D5 | C5:.5 E5 A5 C6 B5 A5 | A5:.25 G5 F5 E5 F5:.5 C5 A4 C5 | D5:.5 F5 A5 G5 F5 D5 | E5:2 E5:.5 Eb5' },
      { name: 'Second Thoughts (Louder)', bpm: 158, lead: j(FA, 'A4:1.5 B4:.5 C5 D5', FB, FA, 'A4:1.5 E4:.5 G#4 B4'), chords: j(cFA, 'Am', cFB, cFA, 'Am E'), drums: 'drive', gtr: 'gallop', bass: 'gallop', org: 'hold' },
      { name: 'Signed', bpm: [140, 110], lead: 'A4!:1.5 E5!:1.5 | A5!:3', chords: 'Am | Am', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'entertainer', title: 'The Entertainer', by: 'Scott Joplin', level: 5, bpb: 2,
    blurb: 'Ragtime, so half the notes land where you least expect them.',
    sections: [
      { name: 'Curtain Up', bpm: 84, lead: EI, chords: 'C | C | C | G7', drums: 'hits', gtr: 'none', bass: 'follow', org: 'none' },
      { name: 'Main Act', bpm: 88, lead: EA, chords: cEA, drums: 'sneak', gtr: 'chug4', bass: 'root4', org: 'stab' },
      { name: 'Tap Solo', bpm: 92, lead: EB, chords: cEB, drums: 'rock', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Trio', bpm: 92, lead: EC, chords: cEC, drums: 'half', gtr: 'stab', bass: 'root4', org: 'stab' },
      { name: 'Encore', harm: true, bpm: [96, 104], lead: EA, chords: cEA, drums: 'drive', gtr: 'chug8', bass: 'octave', org: 'hold' },
      { name: 'Bow', bpm: 96, lead: 'C5!:.5 E5! G5! C6! | C5!:2', chords: 'C | C', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'carmen', source: ['Alex O’S', 'by-sa/4.0'], title: 'Carmen: Prelude', by: 'Georges Bizet', level: 6, bpb: 2,
    blurb: 'Bullring swagger, then the Toreador tune with the amps up.',
    sections: [
      { name: 'Parade', bpm: 124, lead: BA, chords: cBA, drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Side Gate', bpm: 126, lead: j(BB, BB2), chords: 'F#m | F#m C# | F#m | C# | F#m | F#m C# | F#m | C#', drums: 'sneak', gtr: 'chug4', bass: 'root4', org: 'hold' },
      { name: 'Crowd Push', bpm: [126, 132], lead: BC, chords: cBC, drums: 'toms', gtr: 'stab', bass: 'root8', org: 'stab' },
      { name: 'Parade (Louder)', bpm: 132, tr: 12, lead: BA, chords: cBA, drums: 'drive', gtr: 'chug8', bass: 'octave', org: 'hold' },
      { name: 'Toreador', bpm: 116, tr: 12, lead: j(TO, TOe), chords: j(cTO, 'F | C7'), drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Toreador (Stadium)', harm: true, bpm: 126, tr: 12, lead: j(TO, 'C4:1 E4'), chords: j(cTO, 'F E7'), drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Final Parade', bpm: [134, 144], tr: 12, lead: BA, chords: cBA, drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Roses', bpm: 140, lead: BF, chords: 'C | C | E7 | E7 | A | A', drums: 'hits', gtr: 'open', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'turkish', title: 'Turkish March', by: 'Wolfgang Amadeus Mozart', level: 7, bpb: 2,
    blurb: 'Tidy little turns at marching speed. Then it stops being tidy.',
    sections: [
      { name: 'March', bpm: 122, lead: TA, chords: cTA, drums: 'sneak', gtr: 'chug4', bass: 'root4', org: 'none' },
      { name: 'About Turn', bpm: 126, lead: TB, chords: cTB, drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Fanfare', harm: true, bpm: 128, lead: TC, chords: cTC, drums: 'rock', gtr: 'open8', bass: 'octave', org: 'hold' },
      { name: 'Quick Feet', bpm: 126, lead: TD, chords: cTD, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'Quicker Feet', bpm: 128, lead: TE, chords: 'F#m | F#m | C# | F#m | C# | Bm | G#dim | F#m C#', drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'March (Armoured)', harm: true, bpm: 130, lead: j(TA, TB), chords: j(cTA, cTB), drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Broken Octaves', bpm: 130, lead: TF, chords: cTC, drums: 'drive', gtr: 'chug8', bass: 'octave', org: 'hold' },
      { name: 'Coda', bpm: 134, lead: TG, chords: 'A | A | A | A | D | D A | A E | E A | A | A | D | D A | A E | E A', drums: 'rock', gtr: 'open8', bass: 'root8', org: 'hold' },
      { name: 'Halt', bpm: 134, lead: 'A4!:.5 C#5! E5! C#6! | A5!:2', chords: 'A | A', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'caprice', source: ['Samuel Rummel', 'by-sa/4.0'], title: 'Caprice No. 24', by: 'Niccolò Paganini', level: 9, bpb: 2, tag: 'Shred',
    blurb: 'One small tune and five ways to hurt yourself with it.',
    sections: [
      { name: 'Theme', bpm: 108, lead: P0, chords: cP, drums: 'sneak', gtr: 'chug4', bass: 'root4', org: 'stab' },
      { name: 'Variation: Triplets', bpm: 112, lead: P1, chords: cP, drums: 'rock', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Variation: Half Steps', bpm: 116, lead: P2, chords: cP, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Variation: Slow Burn', harm: true, bpm: 120, lead: P3, chords: cP3, drums: 'half', gtr: 'open', bass: 'hold', org: 'hold' },
      { name: 'Variation: Waterfall', bpm: 118, lead: P4, chords: cP, drums: 'drive', gtr: 'chug8', bass: 'octave', org: 'hold' },
      { name: 'Variation: Broken Chords', bpm: 120, lead: P5, chords: cP5, drums: 'rock', gtr: 'gallop', bass: 'gallop', org: 'hold' },
      { name: 'Theme (Again, Faster)', bpm: [126, 134], lead: P0, chords: cP, drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Last String', bpm: 120, lead: '(A4:.25 C5 E5 A5)x2 | A5!:1 E5! | A4!:2', chords: 'Am | Am E | Am', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
];
