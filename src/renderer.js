const WIDTH = 1280;
const HEIGHT = 720;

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

function drawPlayer(ctx) {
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

export function renderScene(ctx, scene) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  drawSky(ctx);
  drawStation(ctx, scene);
  drawTrain(ctx, scene);
  drawFog(ctx, scene);
  drawPlayer(ctx);
  drawLighting(ctx, scene);
}
