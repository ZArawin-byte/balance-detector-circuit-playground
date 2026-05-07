# Balance Detector — Circuit Playground

A real-time balance and posture detector built on the [Adafruit Circuit Playground](https://www.adafruit.com/product/3000) microcontroller, with a companion app built in [Code.org App Lab](https://code.org/educate/applab).

The device reads tilt (pitch and roll) from the on-board accelerometer and gives the user three layers of feedback simultaneously — visual (LEDs and screen color), text ("Leaning forward and leaning right"), and audio (buzzer tone) — so they can self-correct toward a balanced posture in real time. When the user is balanced on both axes, the screen turns green and the app reads "Perfect Balance!"

> **Live project on Code.org App Lab:**
> [studio.code.org/projects/applab/W5aSA3avvvjGlKxL-UoGZe5kXpYLh-tx1lkd48aM7Oc](https://studio.code.org/projects/applab/W5aSA3avvvjGlKxL-UoGZe5kXpYLh-tx1lkd48aM7Oc)

## Context

Built during the **University of Washington Allen Scholars Summer Bridge Physical Computing Hackathon** (Aug–Sep 2025). Pair project with [Elliot Krawczyk](mailto:ekraw@uw.edu) (UW). Both authors contributed to design, code, and testing across the hackathon's iteration cycles.

## What it does

- **Pitch / roll detection** — reads the Circuit Playground accelerometer; thresholds at ±10° classify the user as leaning forward, backward, left, right, or balanced on each axis.
- **Directional LED feedback** — the LEDs on the side of the lean light up red, giving a spatial cue toward where the user needs to correct.
- **Audio cue** — a 500 Hz buzzer tone fires whenever the user is out of balance.
- **Screen feedback** — descriptive text ("Leaning Right", "Leaning Forward and leaning left", "Perfect Balance!") with the background turning red when off-balance and green when balanced.
- **App flow** — home screen → start button → countdown screen → live measurement screen, with restart and home navigation.

## Tech

- **JavaScript** — event-driven logic in App Lab
- **Code.org App Lab** — UI screens, buttons, text, screen routing
- **Circuit Playground** — accelerometer (pitch/roll), color LEDs, on-board buzzer

## Repo contents

- [`src/balance-logic.js`](src/balance-logic.js) — annotated excerpts from our working iterations of the lean-classification logic, the LED + buzzer feedback layer, and the screen-navigation handlers. The complete project lives at the App Lab link above.

## What I learned

- Working with sensor data — thresholding noisy accelerometer signals and deciding what counts as "balanced enough."
- Layering feedback channels — getting LEDs, buzzer, screen text, and background color to all fire consistently from one classification step.
- Event-driven UI design across multiple screens.
- Pair programming under a deadline — splitting work, code-sharing across two laptops when we couldn't share an editor, and merging iterations quickly.

## Author

**Zahra Waezzada** · [GitHub](https://github.com/ZArawin-byte) · [LinkedIn](https://www.linkedin.com/in/zahra-waezzada-a4a86a288)
