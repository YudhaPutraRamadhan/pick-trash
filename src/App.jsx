import { useEffect, useState } from 'react';
import { TRASH_BY_ID } from './data/trashItems.js';
import { DAY_SCENARIOS, PROLOGUE_SCENES } from './data/scenarios.js';
import {
  advanceToNextDay,
  buildEvaluationReport,
  continueAfterReport,
  createNewGameState,
  enterWeek2,
  recordItemSort,
  triggerBadEnding,
  triggerWinEnding,
} from './utils/gameEngine.js';
import { AUTO_SAVE_SLOT, saveGameToSlot } from './utils/storage.js';
import MainMenu from './components/MainMenu.jsx';
import LoadSaveModal from './components/LoadSaveModal.jsx';
import DialogueBox from './components/DialogueBox.jsx';
import RoomExplorer from './components/RoomExplorer.jsx';
import BinModal from './components/BinModal.jsx';
import ReportScene from './components/ReportScene.jsx';
import Week2Workshop from './components/Week2Workshop.jsx';
import EndingScreen from './components/EndingScreen.jsx';
import DebugPanel from './components/DebugPanel.jsx';

export default function App() {
  const [screen, setScreen] = useState('menu'); // 'menu' | 'playing'
  const [gameState, setGameState] = useState(null);
  const [selectedSpawn, setSelectedSpawn] = useState(null);
  const [saveModalMode, setSaveModalMode] = useState(null); // null | 'load' | 'save'
  const [debugOpen, setDebugOpen] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('debug') === 'true';
  });

  // Toggle Debug Panel dengan tombol F9
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'F9') {
        e.preventDefault();
        setDebugOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-save setiap kali gameState berubah selama sesi bermain
  useEffect(() => {
    if (screen === 'playing' && gameState) {
      saveGameToSlot(AUTO_SAVE_SLOT, gameState);
    }
  }, [screen, gameState]);

  const handleNewGame = () => {
    setSelectedSpawn(null);
    setGameState(createNewGameState());
    setScreen('playing');
  };

  const handleLoadOrContinue = (loadedState) => {
    setSelectedSpawn(null);
    setSaveModalMode(null);
    setGameState(loadedState);
    setScreen('playing');
  };

  const handleNextPrologue = () => {
    setGameState((prev) => {
      const nextIdx = prev.prologueIndex + 1;
      if (nextIdx < PROLOGUE_SCENES.length) {
        return { ...prev, prologueIndex: nextIdx };
      }
      return {
        ...prev,
        phase: 'morning_dialogue',
        morningDialogs: DAY_SCENARIOS[1].morningDialogs,
        morningDialogIndex: 0,
      };
    });
  };

  const handleNextMorningDialogue = () => {
    setGameState((prev) => {
      const nextIdx = prev.morningDialogIndex + 1;
      if (nextIdx < (prev.morningDialogs?.length || 0)) {
        return { ...prev, morningDialogIndex: nextIdx };
      }
      return {
        ...prev,
        phase: 'exploring',
      };
    });
  };

  const handleChooseBin = (chosenCategory) => {
    if (!selectedSpawn) return;
    const spawnId = selectedSpawn.spawnId;
    setSelectedSpawn(null);
    setGameState((prev) => recordItemSort(prev, spawnId, chosenCategory));
  };

  const handleUpdateWeek2 = (patch) => {
    setGameState((prev) => ({
      ...prev,
      week2: {
        ...prev.week2,
        ...patch,
      },
    }));
  };

  // Debug handlers
  const ensurePlayingState = () => gameState || createNewGameState({ skipPrologue: true });

  const handleDebugSkipDay = () => {
    setSelectedSpawn(null);
    setScreen('playing');
    setGameState((prev) => {
      const base = prev || createNewGameState({ skipPrologue: true });
      const cleared = { ...base, spawns: [] };
      return advanceToNextDay(cleared);
    });
  };

  const handleDebugTriggerReport = () => {
    setSelectedSpawn(null);
    setScreen('playing');
    setGameState((prev) => {
      const base = prev || createNewGameState({ skipPrologue: true });
      const targetDay = base.currentDay >= 3 ? base.currentDay - 2 : 1;
      const report = buildEvaluationReport(base.dailyHistory, targetDay);
      return {
        ...base,
        phase: 'morning_report',
        pendingReport: report,
      };
    });
  };

  const handleDebugJumpWeek2 = () => {
    setSelectedSpawn(null);
    setScreen('playing');
    setGameState(enterWeek2(ensurePlayingState()));
  };

  const handleDebugForceBadEnding = () => {
    setSelectedSpawn(null);
    setScreen('playing');
    setGameState(triggerBadEnding(ensurePlayingState(), 'DEBUG_FORCED'));
  };

  const renderStageContent = () => {
    if (screen === 'menu' || !gameState) {
      return (
        <MainMenu
          onContinue={handleLoadOrContinue}
          onNewGame={handleNewGame}
          onOpenLoad={() => setSaveModalMode('load')}
        />
      );
    }

    switch (gameState.phase) {
      case 'prologue': {
        const scene =
          PROLOGUE_SCENES[gameState.prologueIndex] || PROLOGUE_SCENES[0];
        return (
          <DialogueBox
            bgKey={scene.bg}
            speaker={scene.speaker}
            text={scene.text}
            stepLabel={`${gameState.prologueIndex + 1} / ${PROLOGUE_SCENES.length}`}
            badgeText="Prolog • Perumahan Harmoni"
            onNext={handleNextPrologue}
          />
        );
      }

      case 'morning_report':
        return (
          <ReportScene
            report={gameState.pendingReport}
            currentDay={gameState.currentDay}
            onContinue={() => setGameState((prev) => continueAfterReport(prev))}
          />
        );

      case 'morning_dialogue': {
        const dialog =
          gameState.morningDialogs?.[gameState.morningDialogIndex] || null;
        if (!dialog) {
          return null;
        }
        return (
          <DialogueBox
            bgKey={dialog.bg}
            speaker={dialog.speaker}
            text={dialog.text}
            stepLabel={`${gameState.morningDialogIndex + 1} / ${gameState.morningDialogs.length}`}
            badgeText={`Minggu ${gameState.currentWeek} • Hari ${gameState.currentDay}`}
            onNext={handleNextMorningDialogue}
          />
        );
      }

      case 'exploring': {
        const selectedItem = selectedSpawn
          ? TRASH_BY_ID[selectedSpawn.itemId]
          : null;
        return (
          <>
            <RoomExplorer
              currentWeek={gameState.currentWeek}
              currentDay={gameState.currentDay}
              currentRoomId={gameState.currentRoom}
              spawns={gameState.spawns}
              disableKeyboard={Boolean(selectedSpawn) || Boolean(saveModalMode)}
              onChangeRoom={(roomId) =>
                setGameState((prev) => ({ ...prev, currentRoom: roomId }))
              }
              onSelectSpawn={(spawn) => setSelectedSpawn(spawn)}
              onFinishDay={() => setGameState((prev) => advanceToNextDay(prev))}
              onOpenSave={() => setSaveModalMode('save')}
              onReturnMenu={() => setScreen('menu')}
            />
            {selectedItem && (
              <BinModal
                item={selectedItem}
                onChooseBin={handleChooseBin}
                onCancel={() => setSelectedSpawn(null)}
              />
            )}
          </>
        );
      }

      case 'week2_workshop':
        return (
          <Week2Workshop
            gameState={gameState}
            onUpdateWeek2={handleUpdateWeek2}
            onCompleteWeek2={() =>
              setGameState((prev) => triggerWinEnding(prev))
            }
            onOpenSave={() => setSaveModalMode('save')}
            onReturnMenu={() => setScreen('menu')}
          />
        );

      case 'bad_ending':
      case 'win_ending':
        return (
          <EndingScreen
            gameState={gameState}
            onRestart={handleNewGame}
            onReturnMenu={() => setScreen('menu')}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="viewport-wrapper">
      <main className="game-stage">
        {renderStageContent()}

        {saveModalMode && (
          <LoadSaveModal
            mode={saveModalMode}
            currentGameState={gameState}
            onLoadState={handleLoadOrContinue}
            onClose={() => setSaveModalMode(null)}
          />
        )}

        <DebugPanel
          isOpen={debugOpen}
          gameState={gameState || createNewGameState()}
          onClose={() => setDebugOpen(false)}
          onSkipNextDay={handleDebugSkipDay}
          onTriggerReport={handleDebugTriggerReport}
          onJumpWeek2={handleDebugJumpWeek2}
          onForceBadEnding={handleDebugForceBadEnding}
        />
      </main>
    </div>
  );
}
