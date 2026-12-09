// js/animations/kaplay-flashcards.js
export function initFlashcardKaplay({ boxEl, canvasEl, cardEl }) {
  function fallbackFlip() {
    if (cardEl) cardEl.classList.toggle("is-flipped");
  }

  if (typeof kaplay !== "function" || !boxEl || !canvasEl) {
    return { triggerFlipAnimation: fallbackFlip };
  }

  const k = kaplay({
    canvas: canvasEl,
    width: Math.max(300, boxEl.clientWidth || 640),
    height: 310,
    background: [0, 0, 0],
    backgroundColor: [0, 0, 0],
    global: false,
    crisp: true,
  });

  k.onUpdate(() => {
    if (k.rand() < 0.24) {
      const x = k.rand(20, k.width() - 20);
      const y = k.rand(20, k.height() - 20);
      k.add([
        k.rect(4, 4),
        k.pos(x, y),
        k.anchor("center"),
        k.color(201, 164, 92),
        k.opacity(0.75),
        k.move(k.UP, k.rand(18, 42)),
        k.lifespan(0.75, { fade: 0.4 }),
      ]);
    }
  });

  function triggerFlipAnimation(tint = [245, 196, 98], toggleFlip = true) {
    if (toggleFlip && cardEl) {
      cardEl.classList.toggle("is-flipped");
    }
    const cx = k.width() / 2;
    const cy = k.height() / 2;
    const ring = k.add([
      k.circle(18),
      k.pos(cx, cy),
      k.anchor("center"),
      k.outline(3, k.color(tint[0], tint[1], tint[2])),
      k.opacity(0.85),
      k.lifespan(0.45, { fade: 0.35 }),
    ]);
    ring.onUpdate(() => { ring.radius += 260 * k.dt(); });

    for (let i = 0; i < 20; i++) {
      const angle = (Math.PI * 2 * i) / 20;
      const speed = k.rand(90, 220);
      k.add([
        k.circle(k.rand(3, 6)),
        k.pos(cx, cy),
        k.anchor("center"),
        k.color(tint[0], tint[1], tint[2]),
        k.opacity(1),
        k.move(k.vec2(Math.cos(angle) * speed, Math.sin(angle) * speed)),
        k.lifespan(0.55, { fade: 0.35 }),
      ]);
    }
  }

  return { triggerFlipAnimation };
}
