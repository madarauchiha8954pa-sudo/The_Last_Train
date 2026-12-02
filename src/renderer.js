import { CARRIAGE_COUNT, CARRIAGE_WIDTH } from "./scene.js";

const WIDTH = 1280;
const HEIGHT = 720;
const LIGHTING_CANVAS = document.createElement("canvas");
LIGHTING_CANVAS.width = WIDTH;
LIGHTING_CANVAS.height = HEIGHT;

function rect(ctx, x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
}

function drawSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 500);
  sky.addColorStop(0, "#090d18");
  sky.addColorStop(0.55, "#171923");
  sky.addColorStop(1, "#292326");
  rect(ctx, 0, 0, WIDTH, 500, sky);

  for (let i = 0; i < 76; i += 1) {
    const x = (i * 193 + 37) % WIDTH;
    const y = (i * 71 + 29) % 275;
    const alpha = 0.12 + ((i * 17) % 50) / 100;
    rect(ctx, x, y, i % 9 === 0 ? 2 : 1, i % 9 === 0 ? 2 : 1, `rgba(218, 210, 192, ${alpha})`);
  }

  rect(ctx, 1000, 105, 50, 50, "#aaa89e");
  rect(ctx, 1008, 97, 34, 8, "#aaa89e");
  rect(ctx, 1008, 155, 34, 8, "#aaa89e");
  rect(ctx, 992, 113, 8, 34, "#aaa89e");
  rect(ctx, 1050, 113, 8, 34, "#aaa89e");
  rect(ctx, 1010, 115, 30, 30, "#20212b");

  rect(ctx, 0, 367, WIDTH, 132, "#171920");
  for (let i = 0; i < 16; i += 1) {
    const x = i * 91 - 20;
    const height = 35 + (i * 37) % 86;
    rect(ctx, x, 367 - height, 45, height, "#11141b");
    rect(ctx, x + 7, 375 - height, 3, 5, "#3e3434");
    rect(ctx, x + 25, 389 - height, 3, 5, "#4a3c36");
  }

  rect(ctx, 0, 376, WIDTH, 8, "#222027");
  rect(ctx, 0, 384, WIDTH, 4, "#463d3a");
}

function drawStation(ctx, scene) {
  rect(ctx, 0, 388, WIDTH, 332, "#17191d");
  rect(ctx, 0, 388, WIDTH, 13, "#58504a");
  rect(ctx, 0, 401, WIDTH, 13, "#303035");

  for (let x = -24; x < WIDTH; x += 54) {
    rect(ctx, x, 399, 28, 4, "#a59a80");
    rect(ctx, x, 414, 2, 306, "#23252a");
  }

  rect(ctx, 0, 549, WIDTH, 171, "#111419");
  rect(ctx, 0, 563, WIDTH, 13, "#35353a");
  rect(ctx, 0, 577, WIDTH, 4, "#a89372");
  rect(ctx, 0, 581, WIDTH, 5, "#27282c");
  for (let x = -80; x < WIDTH; x += 120) {
    rect(ctx, x, 587, 72, 4, "#202228");
    rect(ctx, x + 15, 594, 7, 126, "#302d2d");
    rect(ctx, x + 84, 594, 7, 126, "#302d2d");
  }

  rect(ctx, 56, 184, 12, 208, "#28272a");
  rect(ctx, 45, 181, 35, 10, "#514640");
  rect(ctx, 49, 194, 27, 4, "#9d7657");
  rect(ctx, 51, 198, 23, 41, `rgba(238, 164, 103, ${0.08 + scene.lampPulse})`);
  rect(ctx, 61, 190, 3, 11, "#efb572");
  rect(ctx, 60, 393, 5, 154, "#24252a");

  rect(ctx, 105, 304, 194, 77, "#26272a");
  rect(ctx, 112, 311, 180, 62, "#343234");
  rect(ctx, 122, 319, 160, 5, "#857663");
  rect(ctx, 122, 330, 160, 2, "#655a4d");
  rect(ctx, 135, 344, 134, 5, "#c2a379");
  rect(ctx, 122, 360, 28, 4, "#9e403a");
  rect(ctx, 158, 360, 28, 4, "#9e403a");
  rect(ctx, 194, 360, 28, 4, "#9e403a");
  rect(ctx, 230, 360, 28, 4, "#9e403a");

  rect(ctx, 1085, 270, 7, 148, "#393234");
  rect(ctx, 1038, 255, 103, 53, "#2a2527");
  rect(ctx, 1045, 262, 89, 39, "#a7453e");
  rect(ctx, 1050, 269, 79, 24, "#e1c9a7");
  rect(ctx, 1054, 273, 8, 15, "#342b2a");
  rect(ctx, 1066, 273, 8, 15, "#342b2a");
  rect(ctx, 1078, 273, 8, 15, "#342b2a");
  rect(ctx, 1090, 273, 8, 15, "#342b2a");
  rect(ctx, 1102, 273, 8, 15, "#342b2a");
  rect(ctx, 1114, 273, 8, 15, "#342b2a");
}

function drawTrain(ctx, scene) {
  const carY = 288;
  const carW = 294;

  for (let i = 0; i < 4; i += 1) {
    const x = 340 + i * (carW + 7);
    rect(ctx, x + 8, 262, carW - 8, 22, "#28262a");
    rect(ctx, x + 17, 254, carW - 26, 10, "#3c3534");
    rect(ctx, x, carY, carW, 158, "#29292d");
    rect(ctx, x + 5, carY + 9, carW - 10, 4, "#66584e");
    rect(ctx, x + 9, carY + 16, carW - 18, 106, "#403b3b");
    rect(ctx, x + 13, carY + 20, carW - 26, 82, "#292b32");

    for (let window = 0; window < 3; window += 1) {
      const wx = x + 31 + window * 83;
      const glow = window === 1 && i === 1 ? 0.42 + scene.lampPulse : 0.17;
      rect(ctx, wx, carY + 31, 48, 57, `rgba(225, 160, 107, ${glow})`);
      rect(ctx, wx + 5, carY + 36, 38, 45, "#1c2028");
      if (window === 1 && i === 1) {
        rect(ctx, wx + 27, carY + 48, 4, 17, "#494047");
        rect(ctx, wx + 23, carY + 54, 12, 4, "#494047");
      }
      rect(ctx, wx - 3, carY + 27, 54, 4, "#716057");
      rect(ctx, wx - 3, carY + 90, 54, 5, "#6c5548");
    }

    rect(ctx, x + 4, carY + 122, carW - 7, 13, "#682f30");
    rect(ctx, x + 4, carY + 135, carW - 7, 4, "#b76752");
    rect(ctx, x + 24, carY + 145, 71, 23, "#181a1f");
    rect(ctx, x + 187, carY + 145, 71, 23, "#181a1f");
    rect(ctx, x + 37, carY + 151, 34, 9, "#505056");
    rect(ctx, x + 199, carY + 151, 34, 9, "#505056");
    rect(ctx, x + carW - 4, carY + 53, 8, 51, "#9b684c");
  }

  rect(ctx, 0, carY + 119, 1280, 5, "#b0473e");
  rect(ctx, 0, carY + 124, 1280, 3, "#e18562");
}

function drawStationPlayer(ctx) {
  const x = 822;
  const y = 466;
  rect(ctx, x - 13, y + 42, 42, 7, "#090b10");
  rect(ctx, x - 2, y + 4, 21, 33, "#292b31");
  rect(ctx, x + 2, y + 4, 14, 14, "#b98c72");
  rect(ctx, x, y, 18, 9, "#15171e");
  rect(ctx, x - 3, y + 9, 23, 4, "#15171e");
  rect(ctx, x - 7, y + 20, 7, 19, "#25272e");
  rect(ctx, x + 18, y + 20, 7, 18, "#25272e");
  rect(ctx, x, y + 36, 8, 12, "#1b1d23");
  rect(ctx, x + 12, y + 36, 8, 12, "#1b1d23");
  rect(ctx, x - 2, y + 46, 12, 4, "#090a0e");
  rect(ctx, x + 10, y + 46, 12, 4, "#090a0e");
}

function drawFog(ctx, scene) {
  for (let i = 0; i < 5; i += 1) {
    const x = ((i * 331 - scene.fogOffset * (i % 2 === 0 ? 1 : -0.5)) % (WIDTH + 500)) - 250;
    const y = 366 + i * 42;
    const gradient = ctx.createLinearGradient(x, y, x + 430, y + 12);
    gradient.addColorStop(0, "rgba(151, 157, 165, 0)");
    gradient.addColorStop(0.5, `rgba(151, 157, 165, ${0.045 + i * 0.009})`);
    gradient.addColorStop(1, "rgba(151, 157, 165, 0)");
    rect(ctx, x, y, 430, 29 + i * 4, gradient);
  }
}

function drawLighting(ctx, scene) {
  const glow = ctx.createRadialGradient(64, 198, 8, 64, 310, 260);
  glow.addColorStop(0, `rgba(255, 171, 107, ${0.2 + scene.lampPulse})`);
  glow.addColorStop(1, "rgba(255, 171, 107, 0)");
  rect(ctx, 0, 0, WIDTH, HEIGHT, glow);

  const vignette = ctx.createRadialGradient(640, 350, 130, 640, 350, 710);
  vignette.addColorStop(0, "rgba(3, 4, 9, 0)");
  vignette.addColorStop(1, "rgba(3, 4, 9, 0.78)");
  rect(ctx, 0, 0, WIDTH, HEIGHT, vignette);
}

function drawLandscape(ctx, scene, windowX, windowY, windowWidth, windowHeight, index) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(windowX, windowY, windowWidth, windowHeight);
  ctx.clip();

  const sky = ctx.createLinearGradient(0, windowY, 0, windowY + windowHeight);
  sky.addColorStop(0, "#111723");
  sky.addColorStop(1, "#25232a");
  rect(ctx, windowX, windowY, windowWidth, windowHeight, sky);

  for (let star = 0; star < 9; star += 1) {
    const starX = windowX + ((star * 47 + index * 29) % windowWidth);
    const starY = windowY + 9 + ((star * 23 + index * 13) % 42);
    rect(ctx, starX, starY, 2, 2, "#88868a");
  }

  for (let layer = 0; layer < 2; layer += 1) {
    const drift = scene.landscapeOffset * (layer === 0 ? 1 : 0.55);
    const baseY = windowY + windowHeight * (layer === 0 ? 0.68 : 0.82);
    const color = layer === 0 ? "#1b2028" : "#12171f";
    rect(ctx, windowX, baseY, windowWidth, windowHeight - (baseY - windowY), color);
    for (let shape = -2; shape < 7; shape += 1) {
      const shapeX = windowX + shape * 83 - (drift % 83);
      const shapeHeight = 17 + ((shape * 19 + index * 11 + 180) % 34);
      rect(ctx, shapeX, baseY - shapeHeight, 34, shapeHeight, color);
      rect(ctx, shapeX + 6, baseY - shapeHeight + 8, 3, 5, "#4e493e");
      rect(ctx, shapeX + 21, baseY - shapeHeight + 17, 3, 5, "#403e3d");
    }
  }

  ctx.restore();
}

function drawCarriage(ctx, scene, index) {
  const start = index * CARRIAGE_WIDTH;
  const wall = ctx.createLinearGradient(0, 120, 0, 590);
  wall.addColorStop(0, "#343238");
  wall.addColorStop(0.35, "#292930");
  wall.addColorStop(1, "#25262c");
  rect(ctx, start, 125, CARRIAGE_WIDTH, 463, wall);
  rect(ctx, start, 126, CARRIAGE_WIDTH, 14, "#50474a");
  rect(ctx, start, 146, CARRIAGE_WIDTH, 5, "#171a21");

  for (let panel = 0; panel < 9; panel += 1) {
    const x = start + panel * 135;
    rect(ctx, x, 151, 3, 198, "#3d3a40");
    rect(ctx, x + 5, 151, 1, 198, "#1c2028");
  }

  rect(ctx, start, 348, CARRIAGE_WIDTH, 8, "#17191f");
  rect(ctx, start, 356, CARRIAGE_WIDTH, 7, "#61534c");

  const windowPositions = [110, 340, 570, 800];
  windowPositions.forEach((offset, windowIndex) => {
    const x = start + offset;
    rect(ctx, x - 8, 198, 180, 151, "#171a20");
    rect(ctx, x, 206, 164, 135, "#71645b");
    drawLandscape(ctx, scene, x + 8, 214, 148, 119, index * 4 + windowIndex);
    rect(ctx, x + 4, 204, 4, 137, "#c0aa8d");
    rect(ctx, x + 156, 204, 4, 137, "#c0aa8d");
    rect(ctx, x + 78, 214, 3, 119, "#544b49");
    rect(ctx, x + 1, 340, 162, 5, "#c0aa8d");
    rect(ctx, x + 1, 198, 162, 5, "#c0aa8d");
  });

  for (let light = 0; light < 4; light += 1) {
    const x = start + 130 + light * 270;
    rect(ctx, x, 162, 98, 9, "#746b62");
    rect(ctx, x + 8, 171, 82, 4, "#e5bd87");
    rect(ctx, x + 2, 175, 94, 31, `rgba(226, 178, 117, ${0.025 + scene.lampPulse * 0.14})`);
  }

  rect(ctx, start + 58, 181, 855, 11, "#5a5350");
  rect(ctx, start + 69, 192, 831, 5, "#292a30");
  for (let bag = 0; bag < 6; bag += 1) {
    const x = start + 118 + bag * 132;
    rect(ctx, x, 169, 57, 14, bag % 2 === 0 ? "#474046" : "#3c4148");
    rect(ctx, x + 5, 165, 18, 5, "#65584d");
  }

  for (const seatX of [150, 365, 580, 795]) {
    const x = start + seatX;
    rect(ctx, x - 7, 485, 138, 8, "#211e22");
    rect(ctx, x + 3, 397, 12, 90, "#785d50");
    rect(ctx, x + 15, 390, 91, 83, "#734a43");
    rect(ctx, x + 22, 399, 76, 65, "#986457");
    rect(ctx, x + 26, 405, 68, 51, "#614440");
    rect(ctx, x + 18, 470, 96, 17, "#9a6b55");
    rect(ctx, x + 22, 476, 89, 11, "#715046");
    rect(ctx, x - 1, 465, 12, 26, "#bb936c");
    rect(ctx, x + 113, 465, 12, 26, "#bb936c");
    rect(ctx, x + 10, 487, 7, 13, "#3a3536");
    rect(ctx, x + 108, 487, 7, 13, "#3a3536");
  }

  rect(ctx, start + 650, 404, 66, 75, "#34363d");
  rect(ctx, start + 655, 409, 56, 65, "#55505a");
  rect(ctx, start + 660, 414, 46, 9, "#89745e");
  rect(ctx, start + 660, 430, 46, 5, "#24272e");

  rect(ctx, start, 509, CARRIAGE_WIDTH, 14, "#474044");
  rect(ctx, start, 523, CARRIAGE_WIDTH, 9, "#76604f");
  rect(ctx, start, 532, CARRIAGE_WIDTH, 5, "#2a292e");
  rect(ctx, start, 537, CARRIAGE_WIDTH, 48, "#343239");
  rect(ctx, start, 585, CARRIAGE_WIDTH, 11, "#a17c5e");
  rect(ctx, start, 596, CARRIAGE_WIDTH, 9, "#494044");
  for (let tile = 0; tile < 9; tile += 1) {
    rect(ctx, start + tile * 135 + 2, 542, 2, 42, "#454148");
  }

  const bathroomX = start + 860;
  rect(ctx, bathroomX, 324, 150, 16, "#4b4547");
  rect(ctx, bathroomX, 324, 16, 137, "#63534e");
  rect(ctx, bathroomX + 134, 324, 16, 137, "#63534e");
  rect(ctx, bathroomX + 16, 340, 118, 100, "#1c2028");
  rect(ctx, bathroomX + 25, 350, 100, 79, "#252b32");
  rect(ctx, bathroomX + 37, 363, 43, 26, "#aba496");
  rect(ctx, bathroomX + 43, 368, 31, 16, "#31343a");
  rect(ctx, bathroomX + 84, 363, 26, 44, "#aaa59b");
  rect(ctx, bathroomX + 89, 368, 16, 29, "#30343a");
  const restroomOpen = scene.bathrooms[index].open;
  const bathroomDoorX = bathroomX + 8;
  if (!restroomOpen) {
    rect(ctx, bathroomDoorX, 445, 124, 16, "#5c4d48");
    rect(ctx, bathroomDoorX + 6, 449, 112, 7, "#8d715e");
    rect(ctx, bathroomDoorX + 106, 451, 4, 3, "#e0b477");
  } else {
    rect(ctx, bathroomDoorX, 445, 12, 16, "#5c4d48");
    rect(ctx, bathroomDoorX + 112, 445, 12, 16, "#5c4d48");
  }

  rect(ctx, start, 119, CARRIAGE_WIDTH, 8, "#17191f");
  rect(ctx, start, 607, CARRIAGE_WIDTH, 15, "#1a1b21");
}

function drawConnector(ctx, door) {
  const x = door.x;
  rect(ctx, x - 27, 128, 54, 305, "#17191f");
  rect(ctx, x - 21, 132, 42, 291, "#494246");
  rect(ctx, x - 15, 138, 30, 277, "#292a30");
  rect(ctx, x - 28, 575, 56, 35, "#332f34");
  rect(ctx, x - 20, 578, 40, 25, "#181a20");

  if (door.open) {
    rect(ctx, x - 24, 431, 14, 144, "#665248");
    rect(ctx, x + 10, 431, 14, 144, "#665248");
    rect(ctx, x - 20, 439, 6, 126, "#a07b5c");
    rect(ctx, x + 14, 439, 6, 126, "#a07b5c");
    rect(ctx, x - 10, 438, 20, 3, "#c2a27d");
  } else {
    rect(ctx, x - 25, 431, 50, 144, "#625047");
    rect(ctx, x - 19, 437, 38, 132, "#8d7058");
    rect(ctx, x - 14, 443, 28, 120, "#463c3d");
    rect(ctx, x - 9, 449, 18, 108, "#594543");
    rect(ctx, x + 11, 497, 4, 5, "#e0b477");
  }

  rect(ctx, x - 31, 423, 62, 8, "#a0886d");
  rect(ctx, x - 32, 571, 64, 7, "#9b795e");
}

function drawPlayer(ctx, player) {
  const x = player.x;
  const y = player.y;
  const walking = Math.hypot(player.velocityX, player.velocityY) > 12;
  const stride = walking ? Math.sin(player.walkTime) * 5 : 0;
  const facing = player.facingX < 0 ? -1 : 1;
  rect(ctx, x - 15, y + 13, 30, 5, "#17181d");
  rect(ctx, x - 10, y - 28, 20, 30, "#303039");
  rect(ctx, x - 8, y - 39, 16, 15, "#c19a7e");
  rect(ctx, x - 10, y - 42, 20, 6, "#201f25");
  rect(ctx, x - 13, y - 37, 6, 6, "#201f25");
  rect(ctx, x - 8, y - 22, 16, 4, "#211f25");
  rect(ctx, x - 14, y - 24 + stride * 0.3, 6, 24, "#37333a");
  rect(ctx, x + 8, y - 24 - stride * 0.3, 6, 24, "#37333a");
  rect(ctx, x - 10 + stride, y, 8, 17, "#24232a");
  rect(ctx, x + 2 - stride, y, 8, 17, "#24232a");
  rect(ctx, x - 11 + stride, y + 14, 11, 4, "#17171c");
  rect(ctx, x + 1 - stride, y + 14, 11, 4, "#17171c");
  rect(ctx, x + facing * 7, y - 31, 3, 3, "#342c2a");
}

function drawFlashlight(ctx, player, scene) {
  const light = LIGHTING_CANVAS.getContext("2d");
  if (!light) return;

  light.clearRect(0, 0, WIDTH, HEIGHT);
  light.globalCompositeOperation = "source-over";
  light.fillStyle = `rgba(3, 4, 9, ${player.flashlightOn ? 0.79 : 0.91})`;
  light.fillRect(0, 0, WIDTH, HEIGHT);
  light.globalCompositeOperation = "destination-out";

  const x = player.x - scene.camera.x;
  const y = player.y - scene.camera.y - 20;
  const direction = Math.atan2(player.facingY, player.facingX);

  if (player.flashlightOn) {
    const glow = light.createRadialGradient(x, y, 0, x, y, 102);
    glow.addColorStop(0, "rgba(0, 0, 0, 0.98)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    light.fillStyle = glow;
    light.fillRect(x - 104, y - 104, 208, 208);

    const beam = light.createRadialGradient(x, y, 12, x, y, 370);
    beam.addColorStop(0, "rgba(0, 0, 0, 0.9)");
    beam.addColorStop(0.6, "rgba(0, 0, 0, 0.58)");
    beam.addColorStop(1, "rgba(0, 0, 0, 0)");
    light.beginPath();
    light.moveTo(x, y);
    light.arc(x, y, 370, direction - 0.48, direction + 0.48);
    light.closePath();
    light.fillStyle = beam;
    light.fill();
  }

  light.globalCompositeOperation = "source-over";

  ctx.drawImage(LIGHTING_CANVAS, 0, 0);
  if (!player.flashlightOn) return;

  const beamTint = ctx.createRadialGradient(x, y, 4, x, y, 265);
  beamTint.addColorStop(0, "rgba(255, 218, 164, 0.13)");
  beamTint.addColorStop(0.55, "rgba(255, 218, 164, 0.045)");
  beamTint.addColorStop(1, "rgba(255, 218, 164, 0)");
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.arc(x, y, 265, direction - 0.48, direction + 0.48);
  ctx.closePath();
  ctx.fillStyle = beamTint;
  ctx.fill();
  ctx.restore();
}

function renderInterior(ctx, scene, player) {
  ctx.fillStyle = "#12151c";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.save();
  ctx.translate(-scene.camera.x, -scene.camera.y);

  const firstCarriage = Math.max(0, Math.floor(scene.camera.x / CARRIAGE_WIDTH) - 1);
  const lastCarriage = Math.min(CARRIAGE_COUNT - 1, Math.ceil((scene.camera.x + WIDTH) / CARRIAGE_WIDTH));
  for (let index = firstCarriage; index <= lastCarriage; index += 1) {
    drawCarriage(ctx, scene, index);
  }
  for (const door of scene.doors) drawConnector(ctx, door);

  ctx.restore();
  drawFlashlight(ctx, player, scene);
  ctx.save();
  ctx.translate(-scene.camera.x, -scene.camera.y);
  drawPlayer(ctx, player);
  ctx.restore();
}

export function renderScene(ctx, scene, player) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  if (scene.playing && player) {
    renderInterior(ctx, scene, player);
    return;
  }

  drawSky(ctx);
  drawStation(ctx, scene);
  drawTrain(ctx, scene);
  drawFog(ctx, scene);
  drawStationPlayer(ctx);
  drawLighting(ctx, scene);
}
