import { renderScene } from "./renderer.js";
import { createScene, updateScene } from "./scene.js";
import { initializeMenu } from "./ui.js";

const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d", { alpha: false });

if (!context) {
  throw new Error("Unable to initialize the game canvas.");
}

context.imageSmoothingEnabled = false;
const scene = createScene();
let previousTime = 0;

function frame(timestamp) {
  const deltaSeconds = previousTime === 0 ? 0 : Math.min((timestamp - previousTime) / 1000, 0.05);
  previousTime = timestamp;

  updateScene(scene, deltaSeconds);
  renderScene(context, scene);
  window.requestAnimationFrame(frame);
}

initializeMenu();
window.requestAnimationFrame(frame);
