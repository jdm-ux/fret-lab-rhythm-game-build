# Fret Lab

A five-lane rhythm game for desktop and phone browsers. Plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Run it

    python3 serve.py

Then open http://localhost:8420. (No Python? `node serve.js` does the same.)

Opening `index.html` directly will not work: browsers block JavaScript modules and YouTube embeds on `file://` pages.

## Before you play

1. **Settings > Calibration.** Do both tests. Do them again whenever you change speakers or headphones, especially Bluetooth.
2. **Settings > Keyboard > Key test.** Many keyboards drop a key when three or more are held.
3. **Settings > Guitar setup**, if you have one. Press any button first; browsers hide controllers until you do.

## Controls (all can be changed)

| | Frets | Strum | Star power | Whammy |
|---|---|---|---|---|
| Frets + strum | 1 2 3 4 5 | Enter | Right Shift | ' |
| No strum | A S D F G | not needed | Space | ' |
| Guitar | set by the wizard | | tilt | whammy bar |
| Drums | D K rim, F J center | not needed | Space | |
| Two players, left | A S D F G | not needed | W | |
| Two players, right | H J K L ; | not needed | O | |

**Star power starts by itself.** A clean streak fills the star (15 notes on Easy, 20 on Medium, 30 on Hard, 40 on Expert; glowing star notes count twice), then everything scores double for 8 seconds. A miss empties the gauge, or halves it on Easy. To trigger it yourself with the keys above, turn off **Settings > Automatic star power**.

Esc pauses. Notes with a white centre are hammer-ons: after a hit, press the fret without strumming.

## Adaptive difficulty

Choose **Adaptive** beside Easy, Medium, Hard and Expert, and the song follows you. A clean streak (12 notes on Easy, 18 on Medium, 30 on Hard) moves you up a level; 5 misses within 12 notes move you down. Changes arrive at a bar line beyond the end of the highway, so notes you can already see never change. You can't fail. After a step down it takes a longer streak to go back up, and the next song starts one level below where you finished. It works with guitar, drums, your own audio, YouTube charts and two players, and keeps its own high scores.

## Phones and note designs

On a touch screen the lanes become pads: tap as a note lands, hold for long notes, slide that finger up or down to bend, and watch the star fill up. The **Notes** tab has four note designs: Blocks, Knobs, Shapes and Neon.

## Drum mode

Choose **Drums** under any song. Notes run along one lane into a ring: gold pads are the **center** of the drum, violet hoops are the **rim**. Hit big notes with both hands for a bonus, and keep hitting through a roll. On a phone the drum fills the bottom of the screen, so tap the head or the rim. On a guitar controller the first two frets are the center and the rest are the rim.

Drum charts are made from each song's own notes, so they work on the setlist, your audio files and YouTube charts. Drums have their own high scores. They are not in two-player mode yet.

## Three ways to play

- **Setlist.** 69 public-domain tunes, arranged for this game and synthesized live. Search by name or composer, or filter by kind. The same notes drive the sound and the chart.
- **My Audio.** Drop in an MP3, WAV or OGG. It is analysed in your browser and never uploaded. Automatic charts are a starting point: fix the BPM, the offset or the notes in the editor, and save the chart as JSON.
- **YouTube.** Paste a link and choose how to make the chart. The video stays in YouTube's own player next to the highway.
  - *Automatic, from the beat:* tap along for half a minute and Fret Lab writes riffs on that beat for the whole video. It cannot hear the video, because YouTube does not allow extracting the audio, so the notes fit the rhythm and not the exact melody.
  - *Automatic, from my audio file:* if you also have the song as a file, it is analysed like in My Audio, then lined up with the video by tapping.
  - *Record it myself* (desktop): play along, tap the beat, then snap and save.

## Two players

Pick a setlist or audio song and choose **Two players**. On a computer you share one keyboard; on a phone or tablet each player gets half the screen, face to face or side by side. Each player picks a difficulty, and whoever gets closer to their chart's top score wins. You can also play against the computer.

Online play is not included: it needs a server, and this game has none. Guitars are not used in two-player mode yet.

Songs, charts, scores and settings are stored in this browser only. Save charts you care about as JSON.

## Publish it, install it, play offline

Everything is static files with relative paths, so any static host works. On GitHub: push this folder to a repository, then **Settings > Pages > Deploy from a branch > main, / (root)**.

Once it is on an `https://` address (or `localhost`):

- **Offline:** after the first visit it opens without a connection. Only YouTube needs one.
- **iPhone, iPad:** Safari > Share > Add to Home Screen.
- **Android, Chrome or Edge on a computer:** use the **Install** button at the top, or the browser's own install option. **Settings > Install** shows the steps.

If you add a file to `css/`, `js/`, `fonts/` or `icons/`, add it to the list in `sw.js` too; `tests/offline.browser.test.js` checks this.

## Tests

These need Node and Playwright; the MP3 and OGG tests also need ffmpeg.

    node tests/run-all.js          # about six minutes
    node tests/run-all.js --full   # also plays all 276 charts in real time

## Music and fonts

The compositions are in the public domain in the United States, and these arrangements were written for Fret Lab. The Toccata, Summer, Mountain King, Ode to Joy and the Romanian dances were checked against public-domain scores from the Mutopia Project, and Hungarian Dance No. 5 against a public transcription. Sakura Sakura and Korobeiniki are the traditional folk melodies, written down from memory.

Six melodies were taken from these [Mutopia Project](https://www.mutopiaproject.org) scores, then shortened, transposed or simplified and given new backing parts:

| Tune | Score typeset by | Licence of that score |
|---|---|---|
| Canon in D | Michael Fischer v. Mollard | CC BY 4.0 |
| Carmen: Prelude | Alex O'S | CC BY-SA 4.0 |
| Caprice No. 24 | Samuel Rummel | CC BY-SA 4.0 |
| Für Elise | Stelios Samelis | CC0 1.0 |
| The Entertainer | Chris Sawer | CC0 1.0 |
| Turkish March | Rune Zedeler and Chris Sawer | CC0 1.0 |

The 55 tunes in `js/songs/folk.js`, `js/songs/jazz.js` and `js/songs/classics.js` were converted from melody and chord transcriptions in [OpenBook](https://github.com/veltzer/openbook) by Mark Veltzer and contributors, checked note for note against LilyPond's own reading of those files, and given new arrangements. One wrong note in the Hava Nagila source was corrected, and the chords of Habanera, the Bourrée, God Rest Ye Merry and William Tell (plus a few bars of three others) were written for Fret Lab because the source had none or had them out of line.

**Public domain depends on the country.** In the US, works published in 1931 or earlier are free as of 1 January 2027. *All of Me*, *As Time Goes By*, *Dream a Little Dream of Me*, *Lazy River*, *Minnie the Moocher* and *Mood Indigo* are from 1931. Many other countries count 70 years or more from the death of the last writer instead, so these six, and others such as *Puttin' On the Ritz*, *Singin' in the Rain*, *I Got Rhythm*, *Sweet Georgia Brown*, *St. Louis Blues* and *Cielito Lindo*, may still be protected there. Only the melodies and chords are used: no lyrics and no recordings.

Barlow and Barlow Condensed are under the SIL Open Font License; Permanent Marker is under the Apache License 2.0. Both licences are in `fonts/`.
