export function initializeMenu() {
  const mainMenu = document.querySelector("#main-menu");
  const settingsScreen = document.querySelector("#settings-screen");
  const status = document.querySelector("#game-status");
  const playButton = document.querySelector("#play-button");
  const settingsButton = document.querySelector("#settings-button");
  const exitButton = document.querySelector("#exit-button");
  const backButton = document.querySelector("#settings-back-button");
  const fullscreenButton = document.querySelector("#fullscreen-button");

  playButton.addEventListener("click", () => {
    mainMenu.hidden = true;
    status.textContent = "The train is here. The night is only beginning.";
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
