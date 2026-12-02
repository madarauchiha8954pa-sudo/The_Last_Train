export function createScene() {
  return {
    elapsed: 0,
    fogOffset: 0,
    lampPulse: 0,
  };
}

export function updateScene(scene, deltaSeconds) {
  scene.elapsed += deltaSeconds;
  scene.fogOffset = (scene.fogOffset + deltaSeconds * 8) % 500;
  scene.lampPulse = Math.sin(scene.elapsed * 1.7) * 0.08 + Math.sin(scene.elapsed * 4.1) * 0.025;
}
