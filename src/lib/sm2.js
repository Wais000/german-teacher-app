// Simplified SM-2. grade: 0=again, 1=hard, 2=good, 3=easy
export function applyReview({ ease_factor, interval_days, repetitions }, grade) {
  let ef = ease_factor;
  let interval = interval_days;
  let reps = repetitions;

  if (grade === 0) {
    reps = 0;
    interval = 0; // due again today
    ef = Math.max(1.3, ef - 0.2);
  } else {
    reps += 1;
    const qualityBump = { 1: -0.15, 2: 0, 3: 0.1 }[grade] ?? 0;
    ef = Math.max(1.3, ef + qualityBump);

    if (reps === 1) interval = 1;
    else if (reps === 2) interval = grade === 3 ? 4 : 3;
    else interval = Math.round(interval * ef);
  }

  const due = new Date();
  due.setDate(due.getDate() + Math.max(interval, grade === 0 ? 0 : 1));

  return {
    ease_factor: Number(ef.toFixed(2)),
    interval_days: interval,
    repetitions: reps,
    due_at: due.toISOString(),
  };
}
