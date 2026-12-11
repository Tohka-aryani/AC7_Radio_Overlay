// ===== Radio Portrait settings. Edit, save, then in OBS: right-click the source > Refresh. =====
window.RADIO_CONFIG = {
  name: "TOHKA",                 // big name under the portrait
  callsign: "CALLSIGN",          // line under the name
  rank: "CAPT",                  // rank, before the green unit
  unit: "1ST WING",              // green text after the rank
  portrait: "portrait.svg",      // your picture, put it in this folder (jpg/png/gif/webp)
  portraitPosition: "50% 50%",   // which part of the picture stays in frame (x y)

  // How it hears you:
  //  "obs" = reads your mic meter straight from OBS (recommended, no extra flags)
  //  "mic" = browser grabs the mic itself (needs OBS launched with --enable-media-stream)
  source: "obs",
  obsMicName: "Mic/Aux",         // EXACT name of your mic source in OBS's Audio Mixer
  obsPort: 4455,
  obsPassword: "",               // Tools > WebSocket Server Settings > Show Connect Info

  thresholdDb: -38,              // louder than this = talking. Raise (e.g. -30) if it triggers on noise
  holdMs: 450,                   // keep lit this long after you stop

  idle: "hide",                  // "hide" = panel vanishes when quiet, "dim" = stays, dark
  color: "#8ff0b0",              // frame / dot colour (mint)
  label: "",                     // blinking tag while talking, e.g. "TRANSMITTING" ("" = none)
  showMeter: false,               // little signal bars beside the name
  test: false                    // true = fake talking every few seconds (to preview layout)
};
