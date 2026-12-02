import { CARRIAGE_COUNT, CARRIAGE_WIDTH } from "./scene.js";

let hudElements;

export function initializeMenu(scene, onStart) {
  const mainMenu = document.querySelector("#main-menu");
  const settingsScreen = document.querySelector("#settings-screen");
  const status = document.querySelector("#game-status");
  const gameHud = document.querySelector("#game-hud");
  const playButton = document.querySelector("#play-button");
  const settingsButton = document.querySelector("#settings-button");
  const exitButton = document.querySelector("#exit-button");
  const backButton = document.querySelector("#settings-back-button");
  const fullscreenButton = document.querySelector("#fullscreen-button");
  hudElements = {
    status,
    prompt: document.querySelector("#interaction-prompt"),
    flashlightState: document.querySelector("#flashlight-state"),
    carriageIndicator: document.querySelector("#carriage-indicator"),
  };

  playButton.addEventListener("click", () => {
    mainMenu.hidden = true;
    gameHud.hidden = false;
    scene.playing = true;
    scene.notice = "The train is moving. Find your way through the carriages.";
    scene.noticeUntil = scene.elapsed + 3.5;
    onStart();
    playButton.blur();
  });

  settingsButton.addEventListener("click", () => {
    mainMenu.hidden = true;
    settingsScreen.hidden = false;
    backButton.focus();
  });

  backButton.addEventListener("click", () => {
    settingsScreen.hidden = true;
    mainMenu.hidden = false;
    settingsButton.focus();
  });

  fullscreenButton.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.querySelector(".game-shell").requestFullscreen();
      }
      fullscreenButton.textContent = document.fullscreenElement ? "EXIT FULLSCREEN" : "ENTER FULLSCREEN";
    } catch (error) {
      status.textContent = "Fullscreen is unavailable in this browser.";
    }
  });

  exitButton.addEventListener("click", () => {
    status.textContent = "Close this tab to leave the station.";
  });
}

export function updateGameHud(scene, player, interaction) {
  if (!scene.playing) return;

  hudElements.prompt.hidden = !interaction;
  hudElements.prompt.textContent = interaction ? `E  /  ${interaction.label}` : "";
  hudElements.flashlightState.textContent = `FLASHLIGHT: ${player.flashlightOn ? "ON" : "OFF"}  ·  F`;
  hudElements.carriageIndicator.textContent = `CARRIAGE ${Math.floor(player.x / CARRIAGE_WIDTH) + 1} / ${CARRIAGE_COUNT}`;
  hudElements.status.textContent = scene.elapsed < scene.noticeUntil ? scene.notice : "";
}
