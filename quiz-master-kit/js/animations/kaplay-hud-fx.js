// js/animations/kaplay-hud-fx.js
export function initPendingBeaconKaplay({ badgeEl, canvasEl }) {
  if (typeof kaplay !== "function" || !badgeEl || !canvasEl) return;

  const k = kaplay({
    canvas: canvasEl,
    width: Math.max(140, badgeEl.offsetWidth + 24),
    height: Math.max(40, badgeEl.offsetHeight + 16),
    background: [0, 0, 0],
    backgroundColor: [0, 0, 0],
    global: false,
    crisp: true,
  });

  k.loop(1.6, () => {
    const cx = k.width() / 2;
    const cy = k.height() / 2;
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8;
      k.add([
        k.rect(3, 3),
        k.pos(cx + Math.cos(angle) * 28, cy + Math.sin(angle) * 10),
        k.anchor("center"),
        k.color(253, 224, 71),
        k.opacity(0.9),
        k.move(k.vec2(Math.cos(angle) * 24, Math.sin(angle) * 14)),
        k.lifespan(0.55, { fade: 0.35 }),
      ]);
    }
  });
}

export function computeAttackDamage({ relation = "neutral", streak = 0 }) {
  // Regla: 8 (ventaja +2), 6 (neutral), 4 (desventaja -2) + Power-Up a los 10 aciertos (+3)
  const baseByRelation = { advantage: 8, neutral: 6, disadvantage: 4 };
  const base = baseByRelation[relation] ?? 6;
  const powerUpActive = streak >= 10;
  const bonus = powerUpActive ? 3 : 0;
  return { base, bonus, total: base + bonus, powerUpActive };
}
