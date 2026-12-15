export default function DebugPanel({
  isOpen,
  gameState,
  onClose,
  onSkipNextDay,
  onTriggerReport,
  onJumpWeek2,
  onForceBadEnding,
}) {
  if (!isOpen) return null;

  return (
    <aside className="debug-panel" aria-label="Debug Panel">
      <div className="debug-header">
        <strong>DEV / DEBUG PANEL (F9)</strong>
        <button type="button" className="btn-icon" onClick={onClose} aria-label="Tutup Debug">
          ✕
        </button>
      </div>

      <div className="debug-state-info">
        <div>Phase: <code>{gameState.phase}</code></div>
        <div>
          Week {gameState.currentWeek} • Day {gameState.currentDay} • Room:{' '}
          <code>{gameState.currentRoom}</code>
        </div>
        <div>
          Mistakes: {gameState.totalMistakes}/{gameState.maxMistakes} (Reported:{' '}
          {gameState.reportedMistakesCount})
        </div>
        <div>Spawns left: {gameState.spawns.length}</div>
      </div>

      <div className="debug-actions">
        <button type="button" onClick={onSkipNextDay}>
          Skip to Next Day
        </button>
        <button type="button" onClick={onTriggerReport}>
          Trigger Report (N-2)
        </button>
        <button type="button" onClick={onJumpWeek2}>
          Jump to Week 2
        </button>
        <button type="button" className="danger" onClick={onForceBadEnding}>
          Force Bad Ending
        </button>
      </div>
    </aside>
  );
}
