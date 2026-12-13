// Régie de la page d'accueil : un clic sur une source la met à l'antenne avec la transition choisie.
const shots = [...document.querySelectorAll(".shot")];
const sourceButtons = [...document.querySelectorAll(".source")];
const pageLinks = [...document.querySelectorAll(".goto")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const transitions = {
  fade: { frames: [{ opacity: 0 }, { opacity: 1 }], duration: 600 },
  wipe: { frames: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], duration: 550 }
};

let onAir = shots[0];
let running = null;

function take(name) {
  const next = shots.find((shot) => shot.dataset.source === name);
  if (next === onAir) return;
  if (running) running.finish();

  const previous = onAir;
  onAir = next;
  sourceButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.source === name)));
  pageLinks.forEach((link) => { link.hidden = link.dataset.source !== name; });

  previous.classList.replace("on", "out");
  next.classList.add("on");
  const release = () => previous.classList.remove("out");

  const transition = transitions[document.querySelector("[name=transition]:checked").value];
  if (!transition || reducedMotion.matches) {
    release();
    return;
  }
  const animation = next.animate(transition.frames, { duration: transition.duration, easing: "cubic-bezier(.6, 0, .2, 1)" });
  running = animation;
  animation.onfinish = () => {
    if (running === animation) running = null;
    release();
  };
}

sourceButtons.forEach((button) => button.addEventListener("click", () => take(button.dataset.source)));
