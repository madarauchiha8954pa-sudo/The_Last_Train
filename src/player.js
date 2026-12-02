import { WORLD_WIDTH, getColliders, getInteractionTarget } from "./scene.js";

const PLAYER_RADIUS = 11;
const PLAYER_SPEED = 176;
const PLAYER_ACCELERATION = 1050;
const PLAYER_FRICTION = 1250;

const MOVEMENT_KEYS = new Set([
  "w", "a", "s", "d",
  "arrowup", "arrowleft", "arrowdown", "arrowright",
]);

export function createPlayer() {
  return {
    x: 160,
    y: 535,
    velocityX: 0,
    velocityY: 0,
    facingX: 1,
    facingY: 0,
    walkTime: 0,
    stepTimer: 0,
    flashlightOn: true,
  };
}

export function createInput() {
  const held = new Set();
  const pressed = new Set();

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (MOVEMENT_KEYS.has(key) || key === "e" || key === "f") {
      event.preventDefault();
    }
    if (!event.repeat) pressed.add(key);
    held.add(key);
  });

  window.addEventListener("keyup", (event) => {
    held.delete(event.key.toLowerCase());
  });

  window.addEventListener("blur", () => {
    held.clear();
    pressed.clear();
  });

  return {
    isDown: (...keys) => keys.some((key) => held.has(key)),
    consumePress(key) {
      const wasPressed = pressed.has(key);
      pressed.delete(key);
      return wasPressed;
    },
    clearPressed() {
      pressed.clear();
    },
  };
}

function overlapsPlayer(x, y, collider) {
  return x + PLAYER_RADIUS > collider.x
    && x - PLAYER_RADIUS < collider.x + collider.width
    && y + PLAYER_RADIUS > collider.y
    && y - PLAYER_RADIUS < collider.y + collider.height;
}

function canOccupy(scene, x, y) {
  if (x < PLAYER_RADIUS || x > WORLD_WIDTH - PLAYER_RADIUS || y < 362 || y > 566) {
    return false;
  }

  return !getColliders(scene).some((collider) => overlapsPlayer(x, y, collider));
}

function approach(current, target, amount) {
  if (current < target) return Math.min(current + amount, target);
  if (current > target) return Math.max(current - amount, target);
  return target;
}

function showNotice(scene, message) {
  scene.notice = message;
  scene.noticeUntil = scene.elapsed + 2.8;
}

function interact(scene, player) {
  const target = getInteractionTarget(scene, player);
  if (!target) {
    showNotice(scene, "There is nothing close enough to interact with.");
    return;
  }

  target.entity.open = !target.entity.open;
  if (target.type === "carriage") {
    showNotice(scene, `The connecting door slides ${target.entity.open ? "open" : "shut"}.`);
  } else {
    showNotice(scene, `The restroom door creaks ${target.entity.open ? "open" : "closed"}.`);
  }
}

function attemptMove(scene, player, axis, distance) {
  if (distance === 0) return;

  const nextX = axis === "x" ? player.x + distance : player.x;
  const nextY = axis === "y" ? player.y + distance : player.y;
  if (canOccupy(scene, nextX, nextY)) {
    player[axis] = nextX;
  } else {
    player[axis === "x" ? "velocityX" : "velocityY"] = 0;
  }
}

export function updatePlayer(scene, player, input, deltaSeconds, playFootstep) {
  if (!scene.playing) {
    input.clearPressed();
    return null;
  }

  if (input.consumePress("f")) {
    player.flashlightOn = !player.flashlightOn;
    showNotice(scene, `Flashlight ${player.flashlightOn ? "on" : "off"}.`);
  }
  if (input.consumePress("e")) interact(scene, player);

  let directionX = 0;
  let directionY = 0;
  if (input.isDown("a", "arrowleft")) directionX -= 1;
  if (input.isDown("d", "arrowright")) directionX += 1;
  if (input.isDown("w", "arrowup")) directionY -= 1;
  if (input.isDown("s", "arrowdown")) directionY += 1;

  const magnitude = Math.hypot(directionX, directionY) || 1;
  directionX /= magnitude;
  directionY /= magnitude;
  const moving = directionX !== 0 || directionY !== 0;
  const acceleration = moving ? PLAYER_ACCELERATION : PLAYER_FRICTION;
  player.velocityX = approach(player.velocityX, directionX * PLAYER_SPEED, acceleration * deltaSeconds);
  player.velocityY = approach(player.velocityY, directionY * PLAYER_SPEED, acceleration * deltaSeconds);

  if (moving) {
    player.facingX = Math.abs(directionX) > Math.abs(directionY) ? Math.sign(directionX) : 0;
    player.facingY = Math.abs(directionY) >= Math.abs(directionX) ? Math.sign(directionY) : 0;
  }

  attemptMove(scene, player, "x", player.velocityX * deltaSeconds);
  attemptMove(scene, player, "y", player.velocityY * deltaSeconds);

  const speed = Math.hypot(player.velocityX, player.velocityY);
  player.walkTime += deltaSeconds * (speed > 12 ? 10 : 0);
  player.stepTimer -= deltaSeconds;

  if (speed > 36 && player.stepTimer <= 0) {
    playFootstep();
    player.stepTimer = 0.4;
  }

  return getInteractionTarget(scene, player);
}
