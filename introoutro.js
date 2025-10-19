setDefaultVoicings('legacy')

// --- Stack ---
stack(
  // --- Bassline: soft triangle wave with gentle filter and gain ramp ---
  note("<c2 e2 g2 a2>*16")
    .sound("triangle")
    .decay(0.3)
    .lpf("200 400 600 800")      // moving low-pass filter for warm tone
    .room(0.3)
    .gain(ply("0 0.1 0.3 0.5 0.6")),


  // --- Arpeggiated Synth: smooth sawtooth with gentle decay and filter ---
  note("<c4 e4 g4> <e4 g4 c5> <g4 c5 e5> <c5 e5 g5>*4")
    .sound("sawtooth")
    .decay(0.3)
    .lpf(1000)
    .delay(4)
    .room(0.4)
    .gain(ply("0 0.1 0.3 0.5")),

  // --- Soft Percussion: subtle hats and claps ---
  stack(
    s("hh*16").gain(0.05),
    s("[~ cp]*4").gain(0.1)
  ).bank("RolandTR909").room(0.2)
)
.cpm(130/4)  // tempo: 130 BPM, classic Italo Disco
