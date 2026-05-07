// Balance Detector — code excerpts from working iterations
//
// A pair project by Zahra Waezzada and Elliot Krawczyk (UW),
// built during the Allen Scholars Summer Bridge Physical Computing
// Hackathon, Aug–Sep 2025.
//
// Full live project on Code.org App Lab:
// https://studio.code.org/projects/applab/W5aSA3avvvjGlKxL-UoGZe5kXpYLh-tx1lkd48aM7Oc
//
// Code.org App Lab provides a sandboxed JS environment with helpers like
// setText, setScreen, setProperty, onEvent, and timedLoop, plus Circuit
// Playground APIs (buzzer.frequency, colorLeds[i].color, etc.).
//
// The snippets below show how the project evolved across iterations.

// ===============================================================
// Iteration 1 — core lean classification
//
// Read pitch/roll from the accelerometer; classify into one of five
// states (leaning F/B/L/R or balanced) using ±10° thresholds; drive
// the screen text and background color.
// ===============================================================

function showMeasure(pitch, roll) {
  var leanR = false;
  var leanL = false;
  var leanF = false;
  var leanB = false;
  var balancedRoll = true;
  var balancedPitch = true;

  if (roll > 10) {
    leanR = true;
    balancedRoll = false;
  } else if (roll < -10) {
    leanL = true;
    balancedRoll = false;
  } else {
    balancedRoll = true;
    leanL = false;
    leanR = false;
  }

  if (pitch < -10) {
    leanF = true;
    balancedPitch = false;
  } else if (pitch > 10) {
    leanB = true;
    balancedPitch = false;
  } else if (pitch < 10 && pitch > -10) {
    leanF = false;
    leanB = false;
    balancedPitch = true;
  }

  if (leanF) {
    setText("pitchText", "Leaning Forward");
    setProperty("measureScreen", "background-color", "red");
  } else if (leanB) {
    setText("pitchText", "Leaning Backward");
    setProperty("measureScreen", "background-color", "red");
  } else if (balancedPitch) {
    setText("pitchText", "");
  }

  if (!balancedPitch) {
    if (leanR) {
      setText("rollText", "and leaning right");
      setProperty("measureScreen", "background-color", "red");
    } else if (leanL) {
      setText("rollText", "and leaning left");
      setProperty("measureScreen", "background-color", "red");
    }
  } else {
    if (leanR) {
      setText("rollText", "Leaning Right");
      setProperty("measureScreen", "background-color", "red");
    } else if (leanL) {
      setText("rollText", "Leaning Left");
      setProperty("measureScreen", "background-color", "red");
    } else {
      setText("rollText", "");
    }
  }

  if (balancedPitch && balancedRoll) {
    setText("pitchText", "Perfect Balance!");
    setProperty("measureScreen", "background-color", "green");
  }
}

// ===============================================================
// Iteration 2 — physical feedback (LEDs + buzzer)
//
// Layered on top of the classification above: LEDs on the side of
// the lean light up red, buzzer fires while out of balance, screen
// turns green when balance is achieved. Excerpt of the extended
// branches (full version in App Lab):
//
//   if (leanF) {
//     setText("pitchText", "Leaning Forward");
//     buzzer.frequency(500, 1000);
//     colorLeds[0].on();
//     colorLeds[1].on();
//     colorLeds[9].on();
//     colorLeds[8].on();
//     setProperty("measureScreen", "background-color", "red");
//   } else if (leanB) {
//     setText("pitchText", "Leaning Backward");
//     buzzer.frequency(500, 1000);
//     colorLeds[3].on();
//     colorLeds[4].on();
//     colorLeds[5].on();
//     colorLeds[6].on();
//     setProperty("measureScreen", "background-color", "red");
//   }
//   // ... and similar branches for leanR / leanL
// ===============================================================

// ===============================================================
// Iteration 3 — refactored LED loops + RGB colors
//
// Cleaned up the per-LED .on() calls with for-loops over strip
// indices, and switched to colorLeds[i].color(r, g, b) so the
// LEDs are explicitly red rather than default-on. Excerpt:
//
//   if (leanR) {
//     buzzer.frequency(500, 10);
//     for (var i = 8; i > 5; i--) {
//       colorLeds[i].color("red");
//     }
//     setText("rollText", "and leaning right");
//     setProperty("measureScreen", "background-color", "red");
//   }
// ===============================================================

// ===============================================================
// Screen navigation
//
// Home → Start → Countdown → Measurement, with a way back.
// ===============================================================

onEvent("startButton", "click", function() {
  setScreen("countdownScreen");
  timedLoop(1000, countdown);
});

onEvent("goHome", "click", function() {
  setScreen("homeScreen");
});

onEvent("restart", "click", function() {
  setScreen("countdownScreen");
  timedLoop(1000, countdown);
});
