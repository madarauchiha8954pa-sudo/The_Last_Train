export const CARRIAGE_WIDTH = 1080;
export const CARRIAGE_COUNT = 3;
export const WORLD_WIDTH = CARRIAGE_WIDTH * CARRIAGE_COUNT;

function createCarriageGeometry() {
  const colliders = [];

  for (let carriage = 0; carriage < CARRIAGE_COUNT; carriage += 1) {
    const start = carriage * CARRIAGE_WIDTH;

    for (const seatX of [150, 365, 580, 795]) {
      colliders.push({ x: start + seatX, y: 390, width: 124, height: 98 });
    }

    colliders.push({ x: start + 650, y: 397, width: 66, height: 82 });

    const bathroomX = start + 860;
    colliders.push({ x: bathroomX, y: 324, width: 150, height: 16 });
    colliders.push({ x: bathroomX, y: 324, width: 16, height: 137 });
    colliders.push({ x: bathroomX + 134, y: 324, width: 16, height: 137 });
  }

  for (let carriage = 1; carriage < CARRIAGE_COUNT; carriage += 1) {
    const x = carriage * CARRIAGE_WIDTH;
    colliders.push({ x: x - 12, y: 130, width: 24, height: 302 });
    colliders.push({ x: x - 12, y: 575, width: 24, height: 45 });
  }

  return colliders;
}

export function createScene() {
  return {
    elapsed: 0,
    fogOffset: 0,
    lampPulse: 0,
    landscapeOffset: 0,
    playing: false,
    camera: { x: 0, y: 0 },
    staticColliders: createCarriageGeometry(),
    doors: Array.from({ length: CARRIAGE_COUNT - 1 }, (_, index) => ({
      x: (index + 1) * CARRIAGE_WIDTH,
      open: false,
    })),
    bathrooms: Array.from({ length: CARRIAGE_COUNT }, (_, index) => ({
      x: index * CARRIAGE_WIDTH + 930,
      open: false,
    })),
    notice: "",
    noticeUntil: 0,
  };
}

export function getColliders(scene) {
  const colliders = [...scene.staticColliders];

  for (const door of scene.doors) {
    if (!door.open) {
      colliders.push({ x: door.x - 12, y: 432, width: 24, height: 143 });
    }
  }

  for (const bathroom of scene.bathrooms) {
    if (!bathroom.open) {
      colliders.push({ x: bathroom.x - 62, y: 445, width: 124, height: 16 });
    }
  }

  return colliders;
}

export function getInteractionTarget(scene, player) {
  let nearest = null;
  let nearestDistance = Infinity;

  for (const door of scene.doors) {
    const distance = Math.hypot(player.x - door.x, player.y - 505);
    if (distance < 84 && distance < nearestDistance) {
      nearest = {
        type: "carriage",
        entity: door,
        label: `${door.open ? "Close" : "Open"} the connecting door`,
      };
      nearestDistance = distance;
    }
  }

  for (const bathroom of scene.bathrooms) {
    const distance = Math.hypot(player.x - bathroom.x, player.y - 456);
    if (distance < 76 && distance < nearestDistance) {
      nearest = {
        type: "bathroom",
        entity: bathroom,
        label: `${bathroom.open ? "Close" : "Open"} the restroom door`,
      };
      nearestDistance = distance;
    }
  }

  return nearest;
}

export function updateScene(scene, deltaSeconds, player) {
  scene.elapsed += deltaSeconds;
  scene.fogOffset = (scene.fogOffset + deltaSeconds * 8) % 500;
  scene.landscapeOffset = (scene.landscapeOffset + deltaSeconds * 32) % 1400;
  scene.lampPulse = Math.sin(scene.elapsed * 1.7) * 0.08 + Math.sin(scene.elapsed * 4.1) * 0.025;

  if (scene.playing && player) {
    const maxCameraX = Math.max(0, WORLD_WIDTH - 1280);
    const targetX = Math.max(0, Math.min(maxCameraX, player.x - 470));
    const targetY = Math.max(0, Math.min(92, player.y - 475));
    const easing = 1 - Math.exp(-deltaSeconds * 5);
    scene.camera.x += (targetX - scene.camera.x) * easing;
    scene.camera.y += (targetY - scene.camera.y) * easing;
  }
}
