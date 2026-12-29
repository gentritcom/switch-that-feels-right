// This draws the dashes and runs the two buttons.
// The switches work without it: all of their movement is in switch.css.

const FRAME = 1000 / 60;
const switches = [...document.querySelectorAll(".switch")];

// Where the knob is at every frame, from 0 (start) to 1 (rest).
// Read from the switch's own values, so the drawing always matches the movement.
function positions(input) {
  const style = getComputedStyle(input);
  const way = input.checked ? "on" : "off";
  const duration = parseFloat(style.getPropertyValue(`--switch-${way}-time`));
  const easing = style.getPropertyValue(`--switch-${way}`).trim();

  const animation = new Animation(new KeyframeEffect(null, null, { duration, easing, fill: "both" }));
  animation.pause();

  const at = [];
  for (let time = 0; time < duration; time += FRAME) {
    animation.currentTime = time;
    at.push(animation.effect.getComputedTiming().progress);
  }
  animation.cancel();
  return [...at, 1];
}

function draw(input, run) {
  const path = input.parentElement.querySelector(".path");
  const on = input.checked;
  let at;
  try {
    at = positions(input);
  } catch {
    return; // An older browser. The switch still works, there is just no drawing.
  }

  path.replaceChildren(
    ...at.map((progress, row) => {
      const dash = document.createElement("i");
      dash.style.setProperty("--at", on ? progress : 1 - progress);
      dash.style.setProperty("--row", row);
      dash.classList.toggle("past", progress > 1.0005);
      return dash;
    }),
  );
  path.style.setProperty("--rows", at.length);
  path.style.setProperty("--end", on ? 1 : 0);
  path.classList.toggle("back", !on);
  path.classList.toggle("run", run);
}

const moving = (input) => input.parentElement.getAnimations({ subtree: true });

// Both switches start from the same side and go to the other, at full speed or slower.
function pressBoth(slower) {
  const on = !switches[0].checked;
  for (const input of switches) {
    input.checked = !on;
    moving(input).forEach((animation) => animation.finish());
    input.checked = on;
    draw(input, true);
    moving(input).forEach((animation) => (animation.playbackRate = 1 / slower));
  }
}

for (const input of switches) {
  draw(input, false);
  input.addEventListener("change", () => draw(input, true));
}

for (const button of document.querySelectorAll("[data-speed]")) {
  button.addEventListener("click", () => pressBoth(Number(button.dataset.speed)));
}
document.querySelector(".both").hidden = false;
