const STORAGE_PREFIX = 'pick_trash_save_';
export const AUTO_SAVE_SLOT = 'auto';
export const MANUAL_SLOTS = ['slot1', 'slot2', 'slot3'];

export function getSaveKey(slotId) {
  return `${STORAGE_PREFIX}${slotId}`;
}

export function saveGameToSlot(slotId, gameState) {
  try {
    const payload = {
      slotId,
      savedAt: new Date().toISOString(),
      meta: {
        currentWeek: gameState.currentWeek,
        currentDay: gameState.currentDay,
        phase: gameState.phase,
        reportedMistakesCount: gameState.reportedMistakesCount || 0,
        maxMistakes: gameState.maxMistakes,
      },
      gameState,
    };
    localStorage.setItem(getSaveKey(slotId), JSON.stringify(payload));
    return { ok: true, payload };
  } catch (err) {
    return { ok: false, error: err?.message || 'Gagal menyimpan ke localStorage' };
  }
}

export function loadGameFromSlot(slotId) {
  try {
    const raw = localStorage.getItem(getSaveKey(slotId));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.gameState) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function listAllSaves() {
  const slots = [AUTO_SAVE_SLOT, ...MANUAL_SLOTS];
  return slots.map((slotId) => ({
    slotId,
    label: slotId === AUTO_SAVE_SLOT ? 'Auto-Save' : `Slot ${slotId.replace('slot', '')}`,
    data: loadGameFromSlot(slotId),
  }));
}

export function hasAutoSave() {
  return loadGameFromSlot(AUTO_SAVE_SLOT) !== null;
}

export function deleteSaveSlot(slotId) {
  try {
    localStorage.removeItem(getSaveKey(slotId));
  } catch {
    // ignore storage errors
  }
}

export function buildAnalyticsPayload(gameState) {
  const finishedAt = gameState.analytics?.finishedAt || new Date().toISOString();
  const startedAt = gameState.analytics?.startedAt || finishedAt;
  const durationSeconds = Math.max(
    0,
    Math.round((new Date(finishedAt).getTime() - new Date(startedAt).getTime()) / 1000)
  );

  return {
    game: 'Pick-trash',
    startedAt,
    finishedAt,
    durationSeconds,
    outcome: gameState.analytics?.outcome || (gameState.phase === 'win_ending' ? 'WIN' : 'LOSE'),
    reachedWeek: gameState.currentWeek,
    reachedDay: gameState.currentDay,
    totalMistakes: gameState.totalMistakes,
    maxMistakes: gameState.maxMistakes,
    cleanRecyclables: gameState.cleanRecyclables,
    week2Completed: gameState.week2?.completedSteps || [],
    dailyHistory: gameState.dailyHistory,
    sessionLogs: gameState.sessionLogs,
  };
}

export function downloadJsonLog(gameState) {
  const payload = buildAnalyticsPayload(gameState);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
  anchor.href = url;
  anchor.download = `pick-trash-log-${stamp}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
  return json;
}
