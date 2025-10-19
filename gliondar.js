/*
        .__  .__                   .___             
   ____ |  | |__| ____   ____    __| _/____ _______ 
  / ___\|  | |  |/  _ \ /    \  / __ |\__  \\_  __ \
 / /_/  >  |_|  (  <_> )   |  \/ /_/ | / __ \|  | \/
 \___  /|____/__|\____/|___|  /\____ |(____  /__|   
/_____/                     \/      \/     \/       
*/
let cpm = 128/4;

// === DRUMS ===
let drums = stack(
  sound(`
    <bd>*4,
    <- sd>*4,
    <- cp:3>*4
  `).bank("RolandTR808"),
  sound("<sh>*8").bank("RolandTR808").gain(.25).pan(perlin.range(-.1, .1).slow(12))
);

// === ADDITIONAL PERCUSSION ===
let percussion = stack(
  sound("<conga>*16").bank("LinnDrum")
    .gain(perlin.range(.12, .18).slow(16))
    .room(.5).rsize(1.5)
    .pan(perlin.range(-.1, .1).slow(16)),
  sound("<ride>*8").bank("RolandTR808")
    .gain(perlin.range(.08, .12).slow(16))
    .room(.5).rsize(1.5)
    .pan(perlin.range(-.2, .2).slow(12))
);

// Low bass, foundation
let trance_bass = cat(
  "<c2>*4", "<g1>*4", "<eb1>*4", "<eb1!2 f1!2>*4",
  "<c2>*4", "<g1!2 bb1!2>*4", "<eb1>*4", "<f1>*4"
).note().sound("gm_synth_bass_2")
  .n(3)
  .lpf(600)
  .lpenv(5).lpa(.5).lps(.8).lpd(.1)
  .gain(.7)
  .pan(0);

// Higher bass texture
let trance_synth_bass = cat(
  "<c3 c4 - c3 c4 - c3 ->*8",
  "<g2 g3 - g2 g3 - g2 ->*8",
  "<eb2 eb3 - eb2 eb3 - eb2 ->*8",
  "<eb2 eb3 - eb2 eb3 - f2 ->*8",
  "<c3 c4 - c3 c4 - c3 ->*8",
  "<g2 g3 - g2 g3 - bb2 ->*8",
  "<eb2 eb3 - eb2 eb3 - eb2 ->*8",
  "<f2 f3 - f2 f3 - f2 ->*8"
).note().sound("gm_synth_bass_2")
  .n(0)
  .attack(.08).decay(.25).release(.25)
  .lpf(1500).hpf(300)
  .lpenv(1.5)
  .lpa(.02).lpr(.15).lpd(.25)
  .gain(.45)
  .pan(0);

// === LEAD ===
let trance_lead = cat(
  "<- - eb5 - - d5 - bb4>*8",
  "<- - bb4 - - a4 - g4>*8",
  "<- - g4 - - f4 - g4>*8",
  "<- - g4 - - f4 - g4>*8",
  "<- - eb5 - - d5 - bb4>*8",
  "<- - bb4 - bb4 c5 - g4>*8",
  "<- - g4 - - f4 - g4>*8",
  "<- - g4 - - a4 - a4>*8"
).note().sound("gm_pad_warm")
  .decay(.99)
  .attack(0.15)
  .sustain(.7)
  .delay(".35:.35:.35")
  .lpf(perlin.range(800, 3500).slow(32))
  .hpf(200)
  .room(.95).rsize(3.5).gain(.45)
  .pan(0);

// === EUPHORIC LEAD ===
let euphoric_lead = cat(
  "<eb5 d5 eb5 d5 - d5 bb4 c5>*8",
  "<bb4 a4 bb4 a4 - a4 g4 f4>*8",
  "<g4 f4 g4 f4 - f4 eb4 g4>*8",
  "<g4 ab4 g4 f4 - f4 eb4 g4>*8",
  "<eb5 d5 eb5 d5 - d5 bb4 d5>*8",
  "<bb4 c5 bb4 c5 c5 c5 - g4>*8",
  "<g4 f4 g4 f4 - f4 eb4 g4>*8",
  "<g4 a4 bb4 a4 - a4 bb4 c5>*8"
).note().sound("gm_pad_warm")
  .decay(.95)
  .attack(.12)
  .sustain(.65)
  .delay(".3:.3:.3")
  .delaytime(.2).delayfeedback(.4)
  .lpf(perlin.range(1500, 4500).slow(24))
  .hpf(250)
  .room(.9).rsize(3.5).gain(.5)
  .pan(0);

// === RISER ===
let riser = sound("<noise>*16")
  .lpf(perlin.range(5000, 200).slow(32))
  .hpf(800)
  .gain(cat("<0.0:0.05:0.1:0.15:0.2:0.25>*16"))
  .pan(0);

// === PIANO ===
let trance_piano = cat(
  "<c4 e4 g4>*4",
  "<d4 f4 a4>*4",
  "<eb4 g4 bb4>*4",
  "<f4 a4 c5>*4"
).note().sound("gm_acoustic_grand_piano")
  .attack(.05).decay(.2).release(.3)
  .lpf(perlin.range(3000, 8000).slow(16))
  .gain(.5)
  .pan(perlin.range(-.1, .1).slow(8));

// === EUPHORIC ARPEGGIOS ===
let euphoric_arps = cat(
  "<[c4 e4 g4 c5 e5 g5]>*16",
  "<[d4 f4 a4 d5 f5 a5]>*16",
  "<[eb4 g4 bb4 eb5 g5 bb5]>*16",
  "<[f4 a4 c5 f5 a5 c6]>*16"
).note().sound("gm_synth_lead_5")
  .attack(.02).decay(.2).release(.15)
  .lpf(perlin.range(3000, 7000).slow(16))
  .hpf(400)
  .gain(.3)
  .delay(".25:.25:.25")
  .delaytime(.125).delayfeedback(.25)
  .pan(perlin.range(-.2, .2).slow(8));

// === EUPHORIC PAD ===
let euphoric_pad = cat(
  "<[c3 e3 g3 c4]>*2",
  "<[d3 f3 a3 d4]>*2",
  "<[eb3 g3 bb3 eb4]>*2",
  "<[f3 a3 c4 f4]>*2"
).note().sound("gm_pad_warm")
  .attack(1).decay(2).release(2)
  .lpf(4000)
  .gain(.35)
  .room(.9).rsize(4)
  .pan(0);

// === KICK LAYER ===
let euphoric_kick = sound("<bd>*4").bank("RolandTR808")
  .gain(.8);

// ====== SECTIONS WITH EXTENDED CROSSFADES ======

// INTRO (12 bars pure) + (4 bars transition)
let intro = stack(
  percussion.gain(perlin.range(.8, 1).slow(64)),
  trance_bass.fast(1.25),
  trance_synth_bass.fast(1.25),
  trance_lead.fast(1.3),
  riser.gain(perlin.range(.3, .6).slow(64)),
  trance_piano.fast(1.25)
).pan(0);

// BUILDUP (16 bars)
let buildup = stack(
  drums.fast(perlin.range(1.25, 1.45).slow(64)).gain(perlin.range(.5, 1).slow(64)),
  percussion.gain(perlin.range(.9, 1.1).slow(64)),
  trance_bass.fast(perlin.range(1.25, 1.45).slow(64)),
  trance_synth_bass.fast(perlin.range(1.25, 1.45).slow(64)),
  trance_lead.fast(perlin.range(1.3, 1.4).slow(64)).gain(perlin.range(.6, .3).slow(64)),
  euphoric_lead.fast(perlin.range(1.3, 1.45).slow(64)).gain(perlin.range(0, .6).slow(64)),
  riser.gain(perlin.range(.6, 1.2).slow(64)),
  trance_piano.fast(perlin.range(1.25, 1.45).slow(64)),
  euphoric_pad.fast(perlin.range(1.25, 1.45).slow(64)).gain(perlin.range(0, .35).slow(64))
).pan(0);

// PEAK (32 bars)
let peak = stack(
  drums.fast(1.5).gain(perlin.range(.9, 1).slow(128)),
  euphoric_kick.fast(1.5),
  percussion.gain(perlin.range(1, 1.15).slow(128)),
  trance_bass.fast(1.5).gain(perlin.range(.7, .8).slow(128)),
  trance_synth_bass.fast(1.5).gain(perlin.range(.55, .65).slow(128)),
  euphoric_lead.fast(1.5).gain(perlin.range(.65, .75).slow(128)),
  euphoric_arps.fast(1.5),
  euphoric_pad.fast(1.5),
  trance_piano.fast(1.5).gain(perlin.range(.55, .65).slow(128)),
  riser.gain(perlin.range(0, .4).slow(128)) // Subtle riser throughout
).pan(0);

// BREAKDOWN (16 bars)
let breakdown = stack(
  drums.fast(1.5).gain(perlin.range(1, .2).slow(64)), // Gradual fade
  percussion.gain(perlin.range(1.1, .8).slow(64)),
  trance_bass.fast(1.5).gain(perlin.range(.8, .5).slow(64)),
  trance_synth_bass.fast(1.5).gain(perlin.range(.65, .4).slow(64)),
  euphoric_lead.fast(1.5).gain(perlin.range(.75, .3).slow(64)),
  trance_lead.fast(1.5).gain(perlin.range(.2, .5).slow(64)), // Fade in
  euphoric_pad.fast(1.5).gain(perlin.range(.35, .25).slow(64)),
  trance_piano.fast(1.5).gain(perlin.range(.5, .6).slow(64)),
  euphoric_arps.fast(1.5).gain(perlin.range(.4, .2).slow(64)) // Fade out arps
).pan(0);

// OUTRO (16 bars)
let outro = stack(
  percussion.gain(perlin.range(.8, .2).slow(64)),
  trance_bass.fast(1.5).gain(perlin.range(.5, .2).slow(64)),
  trance_synth_bass.fast(1.5).gain(perlin.range(.4, .1).slow(64)),
  trance_lead.fast(1.5).gain(perlin.range(.5, .1).slow(64)),
  trance_piano.fast(1.5).gain(perlin.range(.6, .2).slow(64)),
  euphoric_pad.fast(1.5).gain(perlin.range(.25, .1).slow(64))
).pan(0);

// === TRANSITION ELEMENTS ===
// Crash for transitions
let crash = sound("jazz:8")
  .gain(.6)
  .room(.9).rsize(4)
  .hpf(3000);

// Reverse cymbal for builds
let reverse_cymbal = sound("jazz:8")
  .gain(.4)
  .room(.8).rsize(3)
  .speed(-1);

// === ARRANGE ===
arrange(
  //[32, intro],
  [16, buildup],
  [28, peak],
  [4, stack(peak, breakdown).gain(perlin.range(1, 1).slow(16))], // 4-bar crossfade
  [12, breakdown],
  [4, stack(breakdown, outro).gain(perlin.range(1, 1).slow(16))], // 4-bar crossfade
  [16, outro]
).cpm(cpm).scope();
