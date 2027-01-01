// The built-in setlist. Melodies are public-domain works; the band arrangements,
// intros, bridges, solos and endings are original to Fret Lab.
// See core/notation.js for the notation and songs/arranger.js for what the band styles do.

const rep = (s, n) => Array(n).fill(s).join(' | ');
const j = (...a) => a.join(' | ');

/* ---------- 1. Ode to Joy ---------- */
const OA = 'F#4:1 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | F#4:1.5 E4:.5 E4:2';
const OA2 = 'F#4:1 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | E4:1.5 D4:.5 D4:2';
const OB = 'E4:1 E4 F#4 D4 | E4 F#4:.5 G4 F#4:1 D4 | E4 F#4:.5 G4 F#4:1 E4 | D4 E4 A3:2';
const cOA = 'D | Bm A | Bm D | A', cOA2 = 'D | Bm A | Bm D | A D', cOB = 'A D | A D | A F#7 | Bm E A A';

/* ---------- 2. Sakura ---------- */
const S1 = 'A4:1 A4 B4:2 | A4:1 A4 B4:2';
const S2 = 'A4:1 B4 C5 B4 | A4:1 B4:.5 A4 F4:2';
const S3 = 'E4:1 C4 E4 F4 | E4:1 E4:.5 C4 B3:2';
const SAK = j(S1, S2, S3, S2, S3, S1, 'E4:1 F4 B4:.5 A4 F4:1 | E4:4');
const cSAK = 'Am | Am | Am | F | Am F | E5 | Am | F | Am F | E5 | Am | Am | F | E5';

/* ---------- 3. Korobeiniki (folk melody only; the bridge is ours) ---------- */
const K1 = 'E5:1 B4:.5 C5 D5:1 C5:.5 B4 | A4:1 A4:.5 C5 E5:1 D5:.5 C5 | B4:1.5 C5:.5 D5:1 E5 | C5:1 A4 A4:2';
const K2 = '.:.5 D5:1 F5:.5 A5:1 G5:.5 F5 | E5:1.5 C5:.5 E5:1 D5:.5 C5 | B4:1 B4:.5 C5 D5:1 E5 | C5:1 A4 A4:2';
const KV1 = 'E5:.5 E5 B4 C5 D5:.25 E5 D5 C5 B4:.5 C5 | A4 A4 A4 C5 E5 E5 D5 C5 | B4 B4 B4 C5 D5 D5 E5 E5 | C5 C5 A4 A4 A4:.25 B4 C5 D5 E5:1';
const KV2 = 'D5:.5 D5 D5 F5 A5 A5 G5 F5 | E5 E5 E5 C5 E5:.25 F5 E5 D5 C5:.5 D5 | B4 B4 B4 C5 D5 D5 E5 E5 | C5 C5 A4 A4 A4:2';
const cK1 = 'E7 | Am | E7 | Am', cK2 = 'Dm | C | E7 | Am';

/* ---------- 4. In the Hall of the Mountain King ---------- */
const M1 = 'B3:.5 C#4 D4 E4 F#4 D4 F#4:1 | F4:.5 C#4 F4:1 E4:.5 C4 E4:1 | B3:.5 C#4 D4 E4 F#4 D4 F#4 B4 | A4 F#4 D4 F#4 A4:2';
const M2 = 'F#4:.5 G#4 A#4 B4 C#5 A#4 C#5:1 | D5:.5 A#4 D5:1 C#5:.5 A#4 C#5:1 | F#4:.5 G#4 A#4 B4 C#5 A#4 C#5:1 | D5:.5 A#4 D5:1 C#5:2';
const cM1 = 'Bm | C# C | Bm | D', cM2 = 'F# | Daug F# | F# | Daug F#';

/* ---------- 5. Romanian Folk Dances ---------- */
const R1 = 'B4:.25 C5 D5:1 C5:.5 | D5:.25 E5 E5:1 F#5:.5 | F#5:.25 G5 G5:1 F5:.25 E5 | E5 D5 C5:.5 C5:1';
const R1a = 'B4:.25 C5 D5:1 B4:.25 D5 | C5:.75 A4:.25 B4:.5 G4 | A4:2 | A4:1.5 .:.5';
const R1b = 'B4:.25 C5 D5:.5 D5 B4 | C5 A4 B4 G4 | A4:2 | A3:1.5 .:.5';
const BRAUL = 'D4:.5 E4 F4 G4 | A4 G4 D4 G4 | A4:1 A4:.75 B4:.25 | A4:2 | G4:.5 A4 B4 G4 | C5:1 C5:.2 B4 A4 G4 F4 | G4:1 G4:.75 A4:.25 | G4:2 | '
  + 'G4:.5 A4 B4 G4 | C5:1 C5:.25 B4 A4 G4 | F4:.5 E4 F4 G4 | F4 E4 D4:1 | D4:.5 E4 F4 A4 | G4 F4 E4 F4 | D4:1 D4:.75 A3:.25 | D4:2';
const cBRAUL = 'Dm | G | Dm | Dm | G | Am | G | G | G | C | F A | Bb | Dm | A7 | Dm | Dm';
const MA = 'A5:.5 F#5:.25 A5 G#5:.5 G#5:.25 F#5 | A5:.5 A5:.25 G#5 F#5 D5 F#5 G#5 | A5:.5 F#5:.25 A5 G#5:.5 G#5:.25 F#5 | E5:.5 E5:.25 D5 E5:1 | '
  + 'D5:.5 B4:.25 D5 C#5:.5 C#5:.25 B4 | D5:.5 D5:.25 C#5 B4 G4 B4 C#5 | D5:.5 B4:.25 D5 C#5:.5 C#5:.25 B4 | A4:.5 A4:.25 G4 A4:1';
const cMA = 'D E | D | D E | A | G A | G | G A | A';
const MB = 'E5:.25 F#5 G5:.5 F#5:1/6 G5 F#5 E5:.5 | E5 F#5:.25 G5 A5:1 | E5:.25 F#5 G5:.5 F#5:1/6 G5 F#5 E5:.5 | D5:1/6 E5 D5 C5:.5 C5:1';
const cMB = 'Em | Am | Em | C';
const MC = 'C5:.5 C5 C5 C5 | C5 C5 C5:.25 Bb4 A4 Bb4 | C5:.5 C5 C5 C5:.25 D5 | E5:.5 C5:.25 B4 C5:1';
const MD = 'A4:.5 A4:.25 G4 A4:.5 A4:.25 G4 | A4:.5 A4:.25 G4 A4:1 | B4:2 | E5:.25 F#5 G5:.5 A5:1';

/* ---------- 6. Hungarian Dance No. 5 ---------- */
const H1 = 'D4:1.5 G4:.5 | Bb4:1.5 G4:.5 | F#4:1.5 G4:.25 A4 | G4:2 | Eb4:1.5 F4:.25 G4 | D4:2 | C4:.25 Bb3 Bb3 A3 A3:.75 D4:.25 | G3:2';
const H2 = 'D4:1.5 G4:.25 Bb4 | D5:1.5 Bb4:.5 | A4:1.5 Bb4:.25 C5 | Bb4:2 | Eb5:.25 F5 G5 Eb5 D5 Eb5 F5 D5 | C5 D5 Eb5 C5 Bb4 C5 D5 Bb4 | C5 Bb4 Bb4 A4 A4:.75 D5:.25 | G4:1.5 .:.5';
const cH1 = 'Gm | Gm | D | Gm | Cm | Gm | D7 | Gm', cH2 = 'Gm | Gm | D7 | Gm | Eb Bb | Cm Gm | D7 | Gm';
const H3a = 'F5/D5:1 F5/D5 | G5/Eb5:1.5 F5/D5:.5 | .:.5 Eb5/C5:1 B4:.25 C5 | D5 C5 B4 D5 C5:.5 .:.5 | Eb5/C5:1 Eb5/C5 | F5/D5:1.5 Eb5/C5:.5 | .:.5 D5/Bb4:1 A4:.25 Bb4 | C5 Bb4 A4 C5 Bb4:.5 .:.5 | '
  + 'A4:1 A4 | C5:.5 Bb4:1 A4:.5 | .:.5 G4:1 F#4:.25 G4 | A4 G4 F#4 A4 G4:.5 .:.5';
const H3b = 'D5!:.5 .:1.25 D4:.25 | E4!:.5 .:.5 F#4!:.5 .:.5';
const H3c = 'G4:.5 G4:1 F#4:.25 G4 | A4 G4 F#4 A4 G4:.5 .:.5 | E5!:.5 .:.5 D5!:.5 .:.5 | G5!:.5 .:1.5';
const cH3a = 'G7 | Cm | Cm | G7 Cm | F7 | Bb | Bb | F7 Bb | D7 | D7 | Gm | D7 Gm';
const H4 = 'G5:.5 D5 D5 D5 | D5 C5 B4 C5 | . D5 . D5 | G5 D5 D5 D5 | D5 C5 B4 A4 | . G4 . G4';
const H4v = 'G5:.25 F#5 G5 D5 D5:.5 D5 | D5:.25 E5 D5 C5 B4:.5 C5 | . D5 D5 D5 | G5:.25 F#5 G5 D5 D5:.5 D5 | D5:.25 E5 D5 C5 B4:.5 A4 | G4 G4 G4:1';
const cH4 = 'G | G D | G | G | D | G';

/* ---------- 7. Summer, 3rd movement ---------- */
const V1 = 'G4:.25 (G3)x11 | F4 (G3)x11 | Eb4 (G3)x11 | D4 (G3)x7 G3:.5 .:.5';
const V2 = 'D5:.25 (D4)x11 | C5 (D4)x11 | Bb4 (D4)x11 | A4 (D4)x7 D4:.5 .:.5';
const V3 = '.:.25 D5 C5 Bb4 A4 G4 F#4 E4 D4 C4 Bb3 A3 | (G3)x12 | G3 G5 F5 Eb5 D5 C5 Bb4 A4 G4 F4 Eb4 D4 | (C4)x12 | '
  + 'C4 Bb5 A5 G5 F5 Eb5 D5 C5 Bb4 A4 G4 F4 | (Eb4)x12 | Eb4 D6 C6 Bb5 A5 G5 F#5 E5 D5 C5 Bb4 A4 | (G4)x12';
const cV3 = 'D | Gm | Gm | Cm | F | Eb | D | Gm';
const V4 = '(D5:.25 G4 G4 G4)x3 | D4 A4 Bb4 C5 D5 E5 F#5 G5 A5:.5 .:.5 | .:.25 A4 Bb4 C5 D5 E5 F#5 G5 A5:.5 .:.5 | .:.25 Bb4 C5 D5 Eb5 F#5 G5 A5 Bb5:.5 .:.5 | .:.25 D5 E5 F#5 G5 A5 Bb5 C6 D6:.5 .:.5 | '
  + '(Bb5:.25 G5 D5 Bb4)x3 | (D5 Bb4 G4 D4)x3 | (G4 D4 Bb3 G3)x3';
const V5 = 'A5:.25 A4 D4 A4 G5 A4 D4 A4 F5 A4 D4 A4 | E5 A4 D4 A4 F5 A4 D4 A4 G5 A4 D4 A4 | A5 A4 D4 A4 G5 A4 D4 A4 F5 A4 D4 A4 | Eb5!:1 .:.25 D5 D5 F5 F5 A5 A5 D6 | '
  + 'D6 D5 D4 D5 C6 D5 D4 D5 Bb5 D5 D4 D5 | A5 D5 D4 D5 Bb5 D5 D4 D5 C#6 D5 D4 D5 | D6 D5 D4 D5 C6 D5 D4 D5 Bb5 D5 D4 D5 | A5!:1 .:.25 A5 A5 G5 G5 F5 F5 Eb5';
const V6 = 'A5:.5 D4 D4 D5 F5 A5 | Bb5 D4 D4 D5 G5 Bb5 | Bb5 E4 E4 E5 G5 Bb5 | A5 F4 F4 C5 F5 A5 | A5 D4 D4 D5 F5 A5 | G5 Eb4 Eb4 Bb4 Eb5 G5 | G5 C4 C4 C5 Eb5 G5 | G5 D4 D4 B4 D5 G5';
const V7 = '(D4:.25)x4 F#4 (D4)x3 A4 (D4)x3 | Bb4 (D4)x3 C5 (D4)x3 D5 (D4)x3 | Eb5 (D4)x3 F#5 (D4)x3 G5 (D4)x3 | A5 (D4)x3 Bb5 (D4)x3 C6 (D4)x3';
const V8 = '(G5:.25 D5 Bb4 G4)x3 | (G5)x12 | (F#5)x12 | (G5 D5 Bb4 G4)x3 | (G5)x12 | (F#5)x12 | (G5)x4 (Bb5)x4 (D6)x4 | (D6)x4 (Bb5)x4 (G5)x4 | (D5)x4 (Bb4)x4 (G4)x4 | G4!:3';

/* ---------- 8. Toccata and Fugue in D minor ---------- */
const T1 = 'A5:.25 G5 A5:1.5 G5:.125 F5 E5 D5 C#5:.5 D5:1 | A4:.25 G4 A4:1.5 E4:.25 F4 C#4:.5 D4:1 | A3:.25 G3 A3:1.5 G3:.125 F3 E3 D3 C#3:.5 D3:1 | C#4:.5 E4 G4 Bb4 C#5!:2 | D5!:4';
const T2 = '(D5:1/6 E5 C#5)x3 D5:.25 E5 (F5:1/6 G5 E5)x3 F5:.25 G5 | (A5:1/6 Bb5 G5)x3 A5:.5 .:1.75 C#5:.25 | (D5:1/6 E5 C#5)x3 D5:.25 E5 (F5:1/6 G5 E5)x3 F5:.25 G5 | (A5:1/6 Bb5 G5)x3 A5:.5 .:2';
const T3 = '(G5:1/6 Bb5 E5)x2 (F5 A5 D5)x2 (E5 G5 C5)x2 (D5 F5 Bb4)x2 | (C5 E5 A4)x2 (Bb4 D5 G4)x2 (A4 C5 F4)x2 (G4 Bb4 E4)x2 | (F4 A4 D4)x2 (E4 G4 C#4)x2 G4/E4/C#4:2 | D4!:4';
const T4 = 'D5:.25 E5 F5 D5 E5 F5 G5 E5 F5 G5 A5 F5 G5 A5 Bb5 G5 | A5 F5 G5 E5 F5 D5 E5 C#5 D5 A4 Bb4 G4 A4 F4 G4 E4 | F4 D4 G4 E4 F4 D4 E4 C#4 D4!:2';
const FUG = '.:.25 A4 G4 A4 F4 A4 E4 A4 D4 A4 C#4 A4 D4 A4 E4 A4 | F4 A4 A3 A4 B3 A4 C#4 A4 D4 A4 C#4 A4 D4 A4 E4 A4 | F4 A4 E4 A4 D4 A4 C4 A4 Bb3 A4 C4 A4 D4 G4 Bb3 G4 | '
  + 'E4 G4 D4 G4 C4 G4 Bb3 G4 A3 G4 Bb3 G4 C4 F4 A3 F4 | D4 F4 C4 F4 Bb3 F4 A3 F4 G3 F4 A3 F4 Bb3 E4 G3 E4 | C#4 E4 Bb3 E4 A3 E4 G3 E4 F3 E4 G3 E4 A3 D4 F3 D4';
const cFUG = 'Dm A7 | Dm A7 Dm A7 | F Dm Gm Gm | C C F F | Bb Bb Gm Edim | A7 A7 A7 Dm';
const T6 = '(C#5:1/6 E5 C#5 Bb4 C#5 Bb4)x4 | (G4 Bb4 G4 E4 G4 E4)x2 (C#5 E5 C#5 Bb4 C#5 Bb4)x2 | (C#5 E5 C#5 E5 G5 E5)x2 (G5 Bb5 G5 Bb5 G5 Bb5)x2 | C#5/G4/E4:2 D5/A4/F4:2';

export const SONG_DATA = [
  {
    id: 'ode', title: 'Ode to Joy', by: 'Ludwig van Beethoven', tag: 'Tutorial', level: 1, bpb: 4, gaps: { easy: 0.52 },
    blurb: 'Big, friendly quarter notes. Start here.',
    sections: [
      { name: 'Soundcheck', bpm: 108, lead: 'D4!:2 A3!:2 | D4!:4', chords: 'D A | D', drums: 'sneak', gtr: 'open', bass: 'hold', org: 'hold' },
      { name: 'Theme', bpm: 108, lead: j(OA, OA2), chords: j(cOA, cOA2), drums: 'half', gtr: 'none', bass: 'root4', org: 'hold' },
      { name: 'Chorus', bpm: 108, lead: j(OB, OA2), chords: j(cOB, cOA2), drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Minor Detour', bpm: 108, chords: 'Bm A | D | G D | A | Bm | D | G D | A', drums: 'half', gtr: 'open', bass: 'hold', org: 'arp',
        lead: 'B4:2 A4:2 | F#4:3 E4:1 | G4:2 F#4:2 | E4:4 | B4:2 C#5:2 | D5:3 A4:1 | G4:1 F#4 E4 D4 | E4:4' },
      { name: 'Turned Up', harm: true, bpm: 116, tr: 12, chords: j(cOA, cOA2), drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold',
        lead: 'F#4:.5 F#4 F#4 F#4 G4 G4 A4 A4 | A4 A4 G4 G4 F#4 F#4 E4 E4 | D4 D4 D4 D4 E4 E4 F#4 F#4 | F#4:1 F#4:.5 E4 E4:2 | F#4:.5 G4 F#4 E4 G4 A4 G4 F#4 | A4 B4 A4 G4 F#4 G4 F#4 E4 | D4 E4 D4 C#4 E4 F#4 E4 D4 | E4:1.5 D4:.5 D4:2' },
      { name: 'Key Lift', harm: true, bpm: 116, tr: 14, ctr: 2, lead: j(OB, OA2), chords: j(cOB, cOA2), drums: 'rock', gtr: 'open8', bass: 'root8', org: 'hold' },
      { name: 'Last Chord', bpm: 116, tr: 14, ctr: 2, lead: 'D4!:1 F#4!:1 A4!:2 | D4!:4', chords: 'D | D', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'sakura', title: 'Sakura Sakura', by: 'Traditional Japanese', level: 2, bpb: 4,
    blurb: 'Quiet petals first, then the amps wake up.',
    sections: [
      { name: 'First Petals', bpm: 92, lead: 'E4:.5 A4 B4 C5 E5:2 | F5:.5 E5 C5 B4 A4:2 | E4:.5 F4 A4 B4 C5:2 | B4:4', chords: 'Am | F | Dm | E5', drums: 'none', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Blossom', bpm: 92, lead: SAK, chords: cSAK, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'arp' },
      { name: 'Wind Solo', bpm: 104, drums: 'half', gtr: 'open', bass: 'root8', org: 'hold', chords: 'Am | F | Am Dm | E5 | F | Am | F Dm | E5',
        lead: 'E5:.5 F5 A5 B5 C6:1 B5 | A5:.5 B5 A5 F5 E5:2 | C5:.25 E5 F5 E5 C5:.5 B4 A4:.25 B4 C5 E5 F5:1 | E5:4 | A5:.5 A5 B5 A5 F5 E5 F5 E5 | C5 C5 E5 C5 B4 A4 B4 C5 | E5:.25 F5 E5 C5 B4:.5 C5 E5:.25 F5 A5 B5 C6:1 | B5!:4' },
      { name: 'Full Bloom', harm: true, bpm: 108, tr: 12, lead: SAK, chords: cSAK, drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Falling', bpm: [108, 72], lead: 'E5:.5 C5 B4 A4 F4:2 | E4:4', chords: 'F | E5', drums: 'none', gtr: 'open', bass: 'hold', org: 'hold' },
    ],
  },
  {
    id: 'korobeiniki', title: 'Korobeiniki', by: 'Russian folk song', level: 3, bpb: 4,
    blurb: 'A peddler on a deadline. Keeps getting quicker.',
    sections: [
      { name: 'Loading the Cart', bpm: 126, lead: 'A3:.5 A3 C4 A3 E4 A3 D4 C4 | B3 B3 D4 B3 E4:2 | A3:.5 A3 C4 A3 E4 A3 G4 F4 | E4!:2 E4!:2', chords: 'Am | E | Am | E', drums: 'toms', gtr: 'none', bass: 'follow', org: 'none' },
      { name: 'Market Day', bpm: 126, lead: j(K1, K2), chords: j(cK1, cK2), drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Haggling', bpm: 136, lead: j(KV1, KV2), chords: j(cK1, cK2), drums: 'drive', gtr: 'chug8', bass: 'octave', org: 'none' },
      { name: 'Open Road', harm: true, bpm: 136, drums: 'half', gtr: 'open', bass: 'hold', org: 'hold', chords: 'C | G | F Dm | E | C | Am | Dm F | E7',
        lead: 'C5:1.5 D5:.5 E5:2 | G5:1.5 E5:.5 D5:2 | F5:1.5 E5:.5 D5:1 C5 | B4:4 | C5:1.5 D5:.5 E5:2 | A5:1.5 G5:.5 E5:2 | F5:1 E5 D5 C5 | B4:2 E5!:2' },
      { name: 'Trotting', harm: true, bpm: [140, 152], lead: j(K1, K2), chords: j(cK1, cK2), drums: 'drive', gtr: 'gallop', bass: 'gallop', org: 'hold' },
      { name: 'Full Gallop', bpm: [152, 170], lead: j(KV1, KV2), chords: j(cK1, cK2), drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Sold Out', bpm: 170, lead: 'A4!:1 E5!:1 A5!:2 | A4!:4', chords: 'Am | Am', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'mountain', title: 'In the Hall of the Mountain King', by: 'Edvard Grieg', level: 4, bpb: 4, tag: 'Speeds up',
    blurb: 'Starts on tiptoe at 100 BPM. Ends at a sprint near 190.',
    sections: [
      { name: 'Tiptoe', bpm: [100, 106], lead: j(M1, M1), chords: j(cM1, cM1), drums: 'none', gtr: 'none', bass: 'root4', org: 'none' },
      { name: 'Something Moved', bpm: [106, 118], lead: j(M2, M2), chords: j(cM2, cM2), drums: 'sneak', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'Seen', bpm: [118, 134], tr: 12, lead: j(M1, M1), chords: j(cM1, cM1), drums: 'toms', gtr: 'chug4', bass: 'root8', org: 'stab' },
      { name: 'Run', bpm: [138, 150], tr: 12, lead: j(M1, M1), chords: j(cM1, cM1), drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Faster', bpm: [150, 168], lead: j(M2, M2), chords: j(cM2, cM2), drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Cave-In', bpm: [168, 192], tr: 12, lead: j(M1, M1), chords: j(cM1, cM1), drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'The King Falls', bpm: 184, drums: 'hits', gtr: 'follow', bass: 'follow', org: 'stab', chords: 'Bm | Bm | Bm F# | Bm | Bm',
        lead: 'B4!:.5 .:1.5 B4!:.5 .:1.5 | B4:.25 C#5 D5 E5 F#5:1 B4!:.5 .:1.5 | B4!:.5 . B4! . F#4! . F#4! . | B4:.25 C#5 D5 E5 F#5 G5 F#5 E5 D5 C#5 B4 A#4 B4!:1 | B4!:4' },
    ],
  },
  {
    id: 'romanian', title: 'Romanian Folk Dances', by: 'Béla Bartók', level: 5, bpb: 2,
    blurb: 'Stick Dance, Brâul and Mărunțel, stitched into one medley.',
    sections: [
      { name: 'Stick Dance', bpm: 96, lead: j(R1, R1a), chords: 'G | Am | C | F | G | Am Em | Am | Am', drums: 'sneak', gtr: 'chug4', bass: 'root4', org: 'none' },
      { name: 'Stick Dance (Loud)', harm: true, bpm: 102, lead: j(R1, R1b), chords: 'G | Am | C | F | G | Am Em | Am | Am', drums: 'rock', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Brâul', bpm: 138, lead: BRAUL, chords: cBRAUL, drums: 'sneak', gtr: 'chug4', bass: 'root4', org: 'stab' },
      { name: 'Brâul (Loud)', bpm: 144, tr: 12, lead: BRAUL, chords: cBRAUL, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Mărunțel', bpm: 138, lead: j(MA, MA), chords: j(cMA, cMA), drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'none' },
      { name: 'Quick Steps', bpm: [140, 150], lead: j(MB, MB, MC, MC, MD), chords: j(cMB, cMB, 'C | C | C | C | C | C | C | C', 'F | F | Em | Am'), drums: 'drive', gtr: 'chug8', bass: 'octave', org: 'stab' },
      { name: 'Last Dance', bpm: [150, 164], lead: j(MA, MB, MB), chords: j(cMA, cMB, cMB), drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Bow', bpm: 150, lead: 'A4!:1 E5!:1 | A5!:2 | A4!:2', chords: 'A | A | A', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'hungarian', title: 'Hungarian Dance No. 5', by: 'Johannes Brahms', level: 6, bpb: 2,
    blurb: 'Swagger, a dead stop, then a stampede. Watch the tempo.',
    sections: [
      { name: 'Swagger', bpm: [100, 112], lead: j(H1, H2), chords: j(cH1, cH2), drums: 'half', gtr: 'open', bass: 'root4', org: 'hold' },
      { name: 'Stomp', harm: true, bpm: 128, tr: 12, lead: j(H1, H2), chords: j(cH1, cH2), drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Call Out', bpm: 126, lead: H3a, chords: cH3a, drums: 'rock', gtr: 'open8', bass: 'root8', org: 'stab' },
      { name: 'Hold It...', bpm: [104, 66], lead: H3b, chords: 'D7 | C D', drums: 'none', gtr: 'follow', bass: 'follow', org: 'none' },
      { name: '...Go!', bpm: 138, lead: H3c, chords: 'Gm | D7 Gm | C D | Gm', drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Vivace', bpm: [140, 150], lead: j(H4, H4v, H4v), chords: j(cH4, cH4, cH4), drums: 'punk', gtr: 'chug8', bass: 'octave', org: 'stab' },
      { name: 'Stampede', bpm: [140, 152], tr: 12, lead: j(H1, H2), chords: j(cH1, cH2), drums: 'drive', gtr: 'gallop', bass: 'gallop', org: 'hold' },
      { name: 'Call Out II', bpm: 144, lead: j(H3a, H3c), chords: j(cH3a, 'Gm | D7 Gm | C D | Gm'), drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Curtain', bpm: 120, lead: 'G4!:1 D5!:1 | G5!:2 | G4!:2', chords: 'Gm | Gm | Gm', drums: 'hits', gtr: 'follow', bass: 'follow', org: 'hold' },
    ],
  },
  {
    id: 'summer', title: 'Summer, 3rd Movement', by: 'Antonio Vivaldi', level: 8, bpb: 3,
    blurb: 'The hailstorm. Fast runs, hammer-ons and very little shelter.',
    sections: [
      { name: 'Thunderhead', bpm: 124, lead: j(V1, '.:3', V2), chords: 'Gm | Gm7 | Eb | Gm | - | D | D7 | Gm | D', drums: 'storm', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Downpour', bpm: 124, lead: V3, chords: cV3, drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Lightning', bpm: 124, lead: V4, chords: 'Gm | D | D | Gm | D | Gm | Gm | Gm', drums: 'drive', gtr: 'stab', bass: 'root8', org: 'stab' },
      { name: 'Eye of the Storm', bpm: 116, lead: V5, chords: 'Dm | Dm | Dm | D | Gm | Gm | Gm | D', drums: 'sneak', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'Hail', bpm: 124, lead: V6, chords: 'Dm | Gm | E7 | F | Dm | Eb | Cm | G', drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'stab' },
      { name: 'Rising Water', bpm: [120, 128], lead: V7, chords: 'D | Gm D | Cm D Gm | D', drums: 'toms', gtr: 'open', bass: 'root8', org: 'hold' },
      { name: 'Downpour II', bpm: 128, lead: V3, chords: cV3, drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Flood', bpm: [128, 134], lead: V8, chords: 'Gm | Cm | D | Gm | Cm | D | Gm | Gm | Gm | Gm', drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
    ],
  },
  {
    id: 'toccata', title: 'Toccata and Fugue in D minor', by: 'attributed to J. S. Bach', level: 10, bpb: 4, tag: 'Boss',
    blurb: 'Everything you have learned, in a cathedral full of amplifiers.',
    sections: [
      { name: 'The Doors Open', bpm: 74, lead: T1, chords: 'D5 | D5 | D5 | A7 | D', drums: 'hits', gtr: 'pedal', bass: 'pedal', org: 'double' },
      { name: 'Spiral Stairs', bpm: 84, lead: T2, chords: 'Dm | A7 | Dm | A7', drums: 'sneak', gtr: 'none', bass: 'hold', org: 'hold' },
      { name: 'The Fall', bpm: 84, lead: T3, chords: 'C Dm C Bb | Am Gm F C | Dm A7 A7 A7 | Dm', drums: 'half', gtr: 'open', bass: 'root8', org: 'double' },
      { name: 'Sixteen Pipes', bpm: 96, lead: j(T4, T4), chords: 'Dm A7 Dm Gm | Dm A7 Dm A7 | Dm A7 Dm Dm | Dm A7 Dm Gm | Dm A7 Dm A7 | Dm A7 Dm Dm', drums: 'rock', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Fugue', bpm: 104, lead: FUG, chords: cFUG, drums: 'sneak', gtr: 'none', bass: 'root4', org: 'stab' },
      { name: 'Fugue: Answer', bpm: 108, tr: 5, ctr: 5, lead: FUG, chords: cFUG, drums: 'drive', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Broken Glass', bpm: 92, lead: T6, chords: 'A7 | A7 | A7 | A7 Dm', drums: 'toms', gtr: 'open', bass: 'hold', org: 'double' },
      { name: 'Fugue: Overdrive', bpm: [118, 130], tr: 12, lead: FUG, chords: cFUG, drums: 'punk', gtr: 'chug8', bass: 'root8', org: 'hold' },
      { name: 'Judgement', bpm: [84, 66], chords: 'D5 | D5 | Gm A7 | Dm', drums: 'hits', gtr: 'pedal', bass: 'pedal', org: 'double',
        lead: 'A5:.25 G5 A5:1.5 G5:.125 F5 E5 D5 C#5:.5 D5:1 | A4:.25 G4 A4:1.5 E4:.25 F4 C#4:.5 D4:1 | Bb4/G4/D4:2 A4/E4/C#4:2 | A4/F4/D4:4' },
    ],
  },
];
