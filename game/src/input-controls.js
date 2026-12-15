// Pointer and keyboard input, translated into stage coordinates.
// The stage is always 1280 x 800 internally, whatever the window size.

export const STAGE_W = 1280;
export const STAGE_H = 800;

export function stagePointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * STAGE_W,
    y: ((event.clientY - rect.top) / rect.height) * STAGE_H,
  };
}

export function attachInput(canvas, handlers) {
  canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    handlers.onPointer(stagePointFromEvent(canvas, event));
  });
  canvas.addEventListener("pointermove", (event) => {
    handlers.onHover(stagePointFromEvent(canvas, event));
  });
  window.addEventListener("keydown", (event) => {
    const handled = handlers.onKey(event.key, event);
    if (handled) event.preventDefault();
  });
}

export const FINDER_KEYS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  a: [-1, 0],
  d: [1, 0],
  w: [0, -1],
  s: [0, 1],
};

export function moveFinder(finder, key, panelW, panelH) {
  const step = FINDER_KEYS[key];
  if (!step) return false;
  const speed = 26;
  finder.x = Math.max(12, Math.min(panelW - 12, finder.x + step[0] * speed));
  finder.y = Math.max(12, Math.min(panelH - 12, finder.y + step[1] * speed));
  finder.visible = true;
  return true;
}
