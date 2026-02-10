// input.js

// Objet partagé avec l'état des touches
export const keys = { up: false, down: false, left: false, right: false };


// Fonction pour initialiser les listeners
export function initInput() {
  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" || event.key === "w") keys.up = true;
    if (event.key === "ArrowDown" || event.key === "s") keys.down = true;
    if (event.key === "ArrowLeft" || event.key === "a") keys.left = true;
    if (event.key === "ArrowRight" || event.key === "d") keys.right = true;
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowUp" || event.key === "w") keys.up = false;
    if (event.key === "ArrowDown" || event.key === "s") keys.down = false;
    if (event.key === "ArrowLeft" || event.key === "a") keys.left = false;
    if (event.key === "ArrowRight" || event.key === "d") keys.right = false;
  });
}
