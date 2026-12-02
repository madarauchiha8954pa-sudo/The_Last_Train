import { renderScene } from "./renderer.js";
import { createScene, updateScene } from "./scene.js";
import { createFootstepAudio } from "./audio.js";
import { createInput, createPlayer, updatePlayer } from "./player.js";
import { initializeMenu, updateGameHud } from "./ui.js";

const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d", { alpha: false });

if (!context) {
  throw new Error("Unable to initialize the game canvas.");
}

context.imageSmoothingEnabled = false;
const scene = createScene();
const player = createPlayer();
const input = createInput();
const footsteps = createFootstepAudio();
let previousTime = 0;

function frame(timestamp) {
  const deltaSeconds = previousTime === 0 ? 0 : Math.min((timestamp - previousTime) / 1000, 0.05);
  previousTime = timestamp;

  const interaction = updatePlayer(scene, player, input, deltaSeconds, footsteps.play);
  updateScene(scene, deltaSeconds, player);
  updateGameHud(scene, player, interaction);
  renderScene(context, scene, player);
  window.requestAnimationFrame(frame);
}

initializeMenu(scene, () => {
  if (!footsteps.start()) {
    scene.notice = "Footsteps are unavailable in this browser.";
    scene.noticeUntil = scene.elapsed + 4;
  }
});
window.requestAnimationFrame(frame);
