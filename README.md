# AC7 Radio Overlay (OBS, voice-activated)

Talk → green HUD portrait flickers in, lights up, "TRANSMITTING" blinks, signal bars move.
Stop → it fades out (or stays dark, if you pick `idle: "dim"`). Same look as the DaVinci dialogue overlay.
No plugin install: it's an OBS Browser Source (index.html) that reads your mic level from OBS itself.

![Idle (left) and talking (right)](preview.png)

*Left: idle (`idle: "dim"`). Right: talking. Shown with the placeholder portrait and the Aces07 font.*

## Setup (Windows, OBS 28+)
1. Download this repo (Code > Download ZIP), unzip, and copy the folder somewhere permanent (e.g. Documents\OBS\radio-portrait). Keep all files together.
   Then install the font (see **Font** below).
2. Put your picture in the folder (e.g. `me.png`). Open `config.js` in Notepad and set:
   - `name`, `unit`
   - `portrait: "me.png"`
   - `obsMicName`: the EXACT name of your mic in OBS's Audio Mixer (e.g. "Mic/Aux" or "Shure MV7")
3. OBS > Tools > WebSocket Server Settings: tick **Enable WebSocket server**.
   Click **Show Connect Info**, copy the password into `obsPassword` in config.js. Save.
4. OBS > Sources > + > **Browser**. Tick **Local file**, browse to `index.html`.
   Width **300**, Height **380**. OK.
5. Drag it to the top-right corner. Scale it with the red handles if you want it smaller.
6. Talk. Done.

Changed config.js? Right-click the source > **Refresh**.

## Tuning
- Lights up from background noise / keyboard: raise `thresholdDb` (-38 → -30).
- Misses quiet talking: lower it (-38 → -45).
- Flickers off between words: raise `holdMs` (450 → 700).
- It follows the mic meter AFTER your OBS filters, so a Noise Gate / Noise Suppression filter on the mic helps a lot.
- Muting the mic in OBS also keeps the portrait off.
- Want to see the layout without talking? `test: true`, refresh.

## Red text under the panel = something's wrong
- `CAN'T REACH OBS WEBSOCKET` → step 3, Enable box.
- `WRONG PASSWORD` / `NEEDS PASSWORD` → copy password again (Show Connect Info).
- `NO SOURCE "..." OBS HAS: ...` → copy one of the listed names into `obsMicName`.

## Font
The font is not included in this repo. Get **Aces07** here: https://www.dafont.com/aces07.font

Either way works:
- Install it: unzip, right-click the font file > **Install**. Restart OBS.
- Or put it in this folder, named `ACES07_Regular.otf`.

Without it, the overlay falls back to Arial Narrow.

## Optional: mic mode
`source: "mic"` makes the page open the mic itself instead of asking OBS. OBS blocks that unless launched with a flag:
right-click your OBS shortcut > Properties > Target, add ` --enable-media-stream` after the closing quote. The "obs" mode above is easier.

## Files
- `index.html` the overlay. `profile.js` name / callsign / rank / unit. `config.js` mic, password, tuning. `portrait.svg` placeholder portrait (swap in your own, cropped to head + shoulders). `preview.png` idle vs talking.
