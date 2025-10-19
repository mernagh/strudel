/*
==============================================
90s CHICAGO HOUSE & ACID STYLE BANK
Each style is RADICALLY different
==============================================
*/

let cpm = 128/4;

// ============================================
// 1. FRANKIE KNUCKLES - Disco-influenced, vocals, lush
// Signature: Disco samples, soulful vocals, warm & uplifting
// ============================================
let knuckles = stack(
  // Disco-style kick
  sound("<bd>*4").bank("RolandTR909").gain(.9).lpf(8000),
  // Disco hi-hat pattern
  sound("<hh - hh hh - hh hh hh>*2").bank("RolandTR909").gain(.4),
  // Snare on 2 and 4 (disco style)
  sound("- <sd> - <sd>").bank("RolandTR909").gain(.7),
  // Lush disco strings (major key, uplifting)
  note("<[c4 e4 g4 c5] [d4 f4 a4 d5] [g3 b3 d4 g4] [c4 e4 g4 c5]>*1")
    .sound("gm_string_ensemble_1")
    .attack(.8).decay(2).release(2)
    .lpf(5000).gain(.5).room(.7),
  // Funky bass (melodic, not monotone)
  note("<c2 d2 e2 d2 c2 g1 c2 g1>*2")
    .sound("gm_synth_bass_1")
    .n(0)
    .attack(.01).decay(.3)
    .lpf(1200).gain(.6),
  // Piano chords
  note("<[c3 e3 g3] [d3 f3 a3] [g2 b2 d3] [c3 e3 g3]>*4")
    .sound("gm_acoustic_grand_piano")
    .velocity(.8)
    .gain(.4).room(.5)
);

// ============================================
// 2. RON HARDY - WILD, distorted, aggressive mixing
// Signature: Rough edits, clashing sounds, HIGH energy
// ============================================
let hardy = stack(
  // HARD kick, distorted
  sound("<bd>*4").bank("RolandTR909").gain(1.2).distort(.3),
  // Aggressive snare
  sound("- <sd> - <sd>").bank("RolandTR909").gain(.9).distort(.2),
  // Chaotic hi-hats
  sound("<[hh hh hh] [hh hh hh hh hh] [hh hh] [hh hh hh hh]>*2")
    .bank("RolandTR909")
    .gain(perlin.range(.3, .7).slow(4)),
  // Clashing brass stabs (dissonant!)
  note("<[c4 e4 g4] [db4 f4 ab4] [d4 gb4 a4] [c4 e4 g4]>*8")
    .sound("gm_synth_brass_1")
    .attack(.01).decay(.08).release(.05)
    .lpf(6000).gain(.6),
  // Raw, simple bass
  note("<c2!7 f2>*8")
    .sound("gm_synth_bass_1")
    .attack(.01).decay(.1)
    .lpf(800).gain(.7).distort(.1)
);

// ============================================
// 3. STEVE HURLEY - Minimalist, vocal samples, SLOW builds
// Signature: Stripped down, vocal chops, patient
// ============================================
let hurley = stack(
  // Clean, minimal kick
  sound("<bd - - - bd - - ->").fast(2).bank("RolandTR909").gain(.85),
  // Sparse snare
  sound("- - - <sd>").bank("RolandTR909").gain(.6),
  // Minimal hats
  sound("- <hh> - -").bank("RolandTR909").gain(.3),
  // Deep, simple bass (almost nothing)
  note("<c2 - - - c2 - eb2 ->*2")
    .sound("gm_synth_bass_2")
    .attack(.02).decay(.5)
    .lpf(500).gain(.65),
  // Vocal-style pad (emulating vocal samples)
  note("<c3 - eb3 - f3 - g3 ->*2")
    .sound("gm_pad_warm")
    .attack(.5).decay(1).release(1.5)
    .lpf(2000).gain(.35).room(.6)
);

// ============================================
// 4. LARRY HEARD - Deep, jazz chords, EMOTIONAL
// Signature: Complex jazz harmony, rhodes, underwater feel
// ============================================
let heard = stack(
  // Soft, deep kick
  sound("<bd>*4").bank("RolandTR909").gain(.7).lpf(6000),
  // Brushed hats
  sound("<hh>*8").bank("RolandTR909").gain(.2),
  // Jazz chord progression (9ths, 7ths)
  note("<[c3 e3 g3 bb3 d4] [f3 a3 c4 e4 g4] [bb2 d3 f3 ab3 c4] [eb3 g3 bb3 db4 f4]>*1")
    .sound("gm_electric_piano_1")
    .attack(.1).decay(.8).release(1.2)
    .lpf(3000).gain(.45).room(.8),
  // Walking bass (jazzy)
  note("<c2 d2 eb2 f2 g2 ab2 bb2 ab2>*2")
    .sound("gm_synth_bass_2")
    .n(2)
    .attack(.05).decay(.6).sustain(.4)
    .lpf(700).gain(.6),
  // Atmospheric pad
  note("<c2 f2 bb1 eb2>*1")
    .sound("gm_pad_warm")
    .attack(2).decay(3).release(3)
    .lpf(1800).gain(.3).room(.9)
);

// ============================================
// 5. A GUY CALLED GERALD - ACID, squelchy, 303
// Signature: TB-303 acid bass, hypnotic, psychedelic
// ============================================
let gerald = stack(
  // Tight 909 drums
  sound("<bd>*4").bank("RolandTR909").gain(.85),
  sound("- <sd> - <sd>").bank("RolandTR808").gain(.65),
  sound("<ch>*16").bank("RolandTR808").gain(.18),
  sound("<oh - - - oh - - oh>*2").bank("RolandTR909").gain(.3),
  // CLASSIC 303 acid line (the key!)
  note("<c2 c3 c2 eb2 c2 c3 g2 c2 c2 c3 c2 f2 c2 c3 bb1 c2>*2")
    .sound("gm_synth_bass_1")
    .n(1)
    .attack(.01).decay(.08).sustain(.02).release(.05)
    .lpf(perlin.range(200, 4000).slow(4))
    .lpenv(12)
    .lpa(.02).lps(.1).lpd(.1)
    .resonance(18)
    .gain(.65)
    .distort(.05)
);

// ============================================
// 6. MARSHALL JEFFERSON - PIANO as lead instrument
// Signature: Piano is the STAR, gospel-influenced
// ============================================
let jefferson = stack(
  // Solid house drums
  sound("<bd>*4").bank("RolandTR909").gain(.8),
  sound("- <sd> - <sd>").bank("RolandTR909").gain(.7),
  sound("<[hh hh] [hh hh hh] [hh hh] [hh hh hh hh]>*2").bank("RolandTR909").gain(.35),
  // DOMINANT piano (gospel-style runs)
  note("<[c4 e4 g4] [e4 g4 c5] [d4 f4 a4] [f4 a4 d5] [g3 b3 d4] [b3 d4 g4] [c4 e4 g4] [g4 c5 e5]>*2")
    .sound("gm_acoustic_grand_piano")
    .velocity(perlin.range(.7, 1).slow(8))
    .attack(.01).decay(.4).release(.5)
    .gain(.65).room(.4),
  // Simple supportive bass
  note("<c2 - d2 - g1 - c2 ->*2")
    .sound("gm_synth_bass_1")
    .attack(.01).decay(.3)
    .lpf(800).gain(.55)
);

// ============================================
// 7. DERRICK MAY - Detroit techno, STRINGS, futuristic
// Signature: Orchestral strings, melodic, emotional techno
// ============================================
let may = stack(
  // Crisp 909 drums
  sound("<bd>*4").bank("RolandTR909").gain(.85),
  sound("- <sd> - <sd>").bank("RolandTR909").gain(.7),
  sound("<hh>*16").bank("RolandTR909").gain(.28),
  // SOARING string melody (the signature!)
  note("<c5 e5 g5 c6 b5 a5 g5 e5 d5 f5 a5 d6 c6 bb5 a5 f5>*1")
    .sound("gm_string_ensemble_2")
    .attack(.2).decay(.6).release(.8)
    .lpf(perlin.range(3000, 6000).slow(16))
    .gain(.55).room(.7),
  // String pads underneath
  note("<[c3 e3 g3] [d3 f3 a3] [bb2 d3 f3] [g2 b2 d3]>*2")
    .sound("gm_string_ensemble_1")
    .attack(1).decay(2).release(2)
    .lpf(4000).gain(.3).room(.8),
  // Synth bass
  note("<c2 d2 bb1 g1>*4")
    .sound("gm_synth_bass_1")
    .n(2)
    .attack(.01).decay(.3)
    .lpf(900).gain(.65)
);

// ============================================
// 8. JUAN ATKINS - Minimal techno, FUTURISTIC bleeps
// Signature: Space sounds, minimal, robotic
// ============================================
let atkins = stack(
  // Tight, mechanical drums
  sound("<bd>*4").bank("RolandTR808").gain(.8),
  sound("- - - <sd>").bank("RolandTR808").gain(.6),
  sound("<hh - hh - hh - hh hh>*2").bank("RolandTR808").gain(.25),
  // Robotic synth lead (sci-fi)
  note("<c5 - e5 - g5 - c6 - bb5 - g5 - e5 - c5 ->")
    .sound("gm_synth_lead_1")
    .attack(.01).decay(.15).release(.1)
    .lpf(8000).gain(.45),
  // Futuristic pad
  note("<c2 f2 bb1 g1>*2")
    .sound("gm_pad_polysynth")
    .attack(.5).decay(1).release(1)
    .lpf(2500).gain(.35).room(.7),
  // Minimal bass
  note("<c2 - - - f2 - - - bb1 - - - g1 - - ->")
    .sound("gm_synth_bass_1")
    .attack(.01).decay(.2)
    .lpf(600).gain(.7)
);

// ============================================
// 9. CHIP E - JACK tracks, repetitive vocal stabs
// Signature: "Jack your body", repetitive, hypnotic
// ============================================
let chip = stack(
  // Driving 808 drums
  sound("<bd>*4").bank("RolandTR808").gain(.85),
  sound("- <sd> - <sd>").bank("RolandTR808").gain(.75),
  sound("<hh!7 oh>*4").bank("RolandTR808").gain(.35),
  sound("- - <cp> -").bank("RolandTR808").gain(.65),
  // Repetitive bass stab
  note("<c2 c2 c2 - c2 c2 c2 c2 c2 c2 - c2 eb2 eb2 eb2 ->*2")
    .sound("gm_synth_bass_2")
    .attack(.01).decay(.1).release(.05)
    .lpf(perlin.range(600, 1400).slow(8))
    .gain(.7),
  // Stab chord (repetitive)
  note("<[c3 e3 g3]!7 [eb3 g3 bb3]>*4")
    .sound("gm_synth_brass_2")
    .attack(.01).decay(.1).release(.05)
    .lpf(3000).gain(.4)
);

// ============================================
// 10. 808 STATE - Breakbeats, samples, UK rave
// Signature: Breakbeat (not 4/4!), pacific sounds
// ============================================
let state808 = stack(
  // Breakbeat pattern (NOT straight 4/4!)
  sound("<bd - bd - bd - - bd>").fast(2).bank("RolandTR808").gain(.85),
  sound("- <sd> - - - <sd> - <sd>").fast(2).bank("RolandTR808").gain(.7),
  sound("<hh - hh hh - hh - hh>").fast(4).bank("RolandTR808").gain(.3),
  // Melodic lead (Pacific State style)
  note("<e5 g5 a5 b5 a5 g5 e5 d5 c5 e5 g5 a5 g5 e5 d5 c5>*1")
    .sound("gm_synth_lead_5")
    .attack(.05).decay(.3).release(.4)
    .lpf(perlin.range(4000, 8000).slow(12))
    .gain(.5).delay(.25).delayfeedback(.3),
  // Ambient pad
  note("<[c3 e3 g3] [d3 f3 a3] [e3 g3 b3] [c3 e3 g3]>*1")
    .sound("gm_pad_warm")
    .attack(1.5).decay(2).release(2)
    .lpf(3000).gain(.35).room(.85),
  // Deep bass
  note("<c2 d2 e2 c2>*2")
    .sound("gm_synth_bass_2")
    .attack(.02).decay(.4)
    .lpf(700).gain(.6)
);

// ============================================
// UNCOMMENT ONE TO PLAY
// ============================================

//knuckles.cpm(cpm);     // Disco-house, uplifting
//hardy.cpm(cpm);        // Raw, aggressive, wild
// hurley.cpm(cpm);       // Minimal, vocal-focused
//heard.cpm(cpm);        // Jazz, deep, emotional
// gerald.cpm(cpm);       // ACID 303 squelch
// jefferson.cpm(cpm);    // Piano as lead
// may.cpm(cpm);          // Orchestral strings, Detroit
//atkins.cpm(cpm);       // Minimal, futuristic
chip.cpm(cpm);         // Jack, repetitive
// state808.cpm(cpm);     // Breakbeat, UK rave
