import { useCallback, useEffect, useState } from 'react';
import { TRASH_BY_ID } from './data/trashItems.js';
import { DAY_SCENARIOS, buildReportCutsceneSteps } from './data/scenarios.js';
import {
  advanceToNextDay,
  buildEvaluationReport,
  completeWeek2Route,
  continueAfterReport,
  createNewGameState,
  enterWeek2,
  finishBadEndingCutscene,
  finishEveningDialogue,
  finishGoodEndingCutscene,
  recordItemSort,
  restartWeek2Workshop,
  startWeek2Route,
  triggerBadEndingCutscene,
} from './utils/gameEngine.js';
import { AUTO_SAVE_SLOT, saveGameToSlot } from './utils/storage.js';
import MainMenu from './components/MainMenu.jsx';
import LoadSaveModal from './components/LoadSaveModal.jsx';
import DialogueBox from './components/DialogueBox.jsx';
import DayTransitionScreen from './components/DayTransitionScreen.jsx';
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
  const [autoPlay, setAutoPlay] = useState(false);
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
    setAutoPlay(false);
    setGameState(createNewGameState());
    setScreen('playing');
  };

  const handleLoadOrContinue = (loadedState) => {
    setSelectedSpawn(null);
    setSaveModalMode(null);
    setAutoPlay(false);
    setGameState(loadedState);
    setScreen('playing');
  };

  const handleAdvanceDialogue = useCallback(() => {
    setGameState((prev) => {
      if (!prev) return prev;
      const steps = prev.dialogueSteps || [];
      const currentStep = steps[prev.dialogueIndex];

      // Catat baris saat ini ke Log Percakapan
      const formattedText = currentStep?.text
        ? currentStep.text.replaceAll(
            '{lastChosenBinLabel}',
            prev.lastChosenBinLabel || 'pilihanmu'
          )
        : '';

      const updatedLog = currentStep
        ? [
            ...(prev.conversationLog || []),
            {
              speaker: currentStep.speaker,
              text: currentStep.isSilentBeat ? '... (Hening sejenak)' : formattedText,
            },
          ]
        : prev.conversationLog || [];

      if (currentStep?.checkLoseAfterStep) {
        return continueAfterReport({
          ...prev,
          conversationLog: updatedLog,
        });
      }

      const nextIdx = prev.dialogueIndex + 1;
      if (nextIdx < steps.length) {
        return {
          ...prev,
          dialogueIndex: nextIdx,
          conversationLog: updatedLog,
        };
      }

      // Selesai urutan dialog untuk phase saat ini
      if (prev.phase === 'prologue') {
        return {
          ...prev,
          phase: 'morning_dialogue',
          dialogueSteps: DAY_SCENARIOS[1].morningSteps,
          dialogueIndex: 0,
          conversationLog: updatedLog,
        };
      }

      if (prev.phase === 'morning_dialogue') {
        return {
          ...prev,
          phase: 'exploring',
          dialogueSteps: [],
          dialogueIndex: 0,
          conversationLog: updatedLog,
        };
      }

      if (prev.phase === 'evening_dialogue') {
        return finishEveningDialogue({
          ...prev,
          conversationLog: updatedLog,
        });
      }

      if (prev.phase === 'week2_intro') {
        return {
          ...prev,
          phase: 'week2_workshop',
          dialogueSteps: [],
          dialogueIndex: 0,
          conversationLog: updatedLog,
        };
      }

      if (prev.phase === 'week2_cutscene') {
        return completeWeek2Route({
          ...prev,
          conversationLog: updatedLog,
        });
      }

      if (prev.phase === 'good_ending_cutscene') {
        return finishGoodEndingCutscene({
          ...prev,
          conversationLog: updatedLog,
        });
      }

      if (prev.phase === 'bad_ending_cutscene') {
        return finishBadEndingCutscene({
          ...prev,
          conversationLog: updatedLog,
        });
      }

      return { ...prev, conversationLog: updatedLog };
    });
  }, []);

  const handleChooseBin = (chosenCategory) => {
    if (!selectedSpawn) return;
    const spawnId = selectedSpawn.spawnId;
    setSelectedSpawn(null);

    setGameState((prev) => {
      if (!prev) return prev;
      const isTutorialCutscene = prev.phase === 'morning_dialogue';
      const updated = recordItemSort(prev, spawnId, chosenCategory, {
        advanceEveningIfDone: !isTutorialCutscene,
      });

      if (isTutorialCutscene) {
        // Setelah memilih wadah untuk item tutorial, lanjut ke dialog reaktif berikutnya
        const steps = updated.dialogueSteps || [];
        const currentStep = steps[updated.dialogueIndex];
        const updatedLog = currentStep
          ? [
              ...(updated.conversationLog || []),
              { speaker: currentStep.speaker, text: currentStep.text },
            ]
          : updated.conversationLog || [];
        const nextIdx = updated.dialogueIndex + 1;
        return {
          ...updated,
          dialogueIndex: nextIdx < steps.length ? nextIdx : updated.dialogueIndex,
          conversationLog: updatedLog,
        };
      }

      return updated;
    });
  };

  // Debug handlers
  const ensurePlayingState = () =>
    gameState || createNewGameState({ skipPrologue: true });

  const handleDebugSkipDay = () => {
    setSelectedSpawn(null);
    setAutoPlay(false);
    setScreen('playing');
    setGameState((prev) => {
      const base = prev || createNewGameState({ skipPrologue: true });
      const cleared = { ...base, spawns: [] };
      return advanceToNextDay(cleared);
    });
  };

  const handleDebugTriggerReport = () => {
    setSelectedSpawn(null);
    setAutoPlay(false);
    setScreen('playing');
    setGameState((prev) => {
      const base = prev || createNewGameState({ skipPrologue: true });
      const targetDay = base.currentDay >= 3 ? base.currentDay - 2 : 1;
      const report = buildEvaluationReport(base.dailyHistory, targetDay);
      const reportSteps = buildReportCutsceneSteps(report, {
        mode: base.currentDay <= 3 ? 'day3' : 'short',
      });
      return {
        ...base,
        phase: 'morning_dialogue',
        pendingReport: report,
        dialogueSteps: reportSteps,
        dialogueIndex: 0,
      };
    });
  };

  const handleDebugJumpWeek2 = () => {
    setSelectedSpawn(null);
    setAutoPlay(false);
    setScreen('playing');
    setGameState(enterWeek2(ensurePlayingState(), { skipIntro: true }));
  };

  const handleDebugForceBadEnding = () => {
    setSelectedSpawn(null);
    setAutoPlay(false);
    setScreen('playing');
    setGameState(triggerBadEndingCutscene(ensurePlayingState(), 'DEBUG_FORCED'));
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

    if (
      gameState.phase === 'prologue' ||
      gameState.phase === 'morning_dialogue' ||
      gameState.phase === 'evening_dialogue' ||
      gameState.phase === 'week2_intro' ||
      gameState.phase === 'week2_cutscene' ||
      gameState.phase === 'good_ending_cutscene' ||
      gameState.phase === 'bad_ending_cutscene'
    ) {
      const step = gameState.dialogueSteps?.[gameState.dialogueIndex];
      const isFinalRecap =
        gameState.currentDay === 7 &&
        gameState.spawns.length === 0 &&
        Boolean(gameState.pendingReport);
      const badgeMap = {
        prologue: 'Prolog • Perumahan Harmoni',
        morning_dialogue: isFinalRecap
          ? 'Minggu 1 • Evaluasi Akhir Minggu 1'
          : `Minggu ${gameState.currentWeek} • Pagi Hari ke-${gameState.currentDay}`,
        evening_dialogue: `Minggu ${gameState.currentWeek} • Selesai Hari ke-${gameState.currentDay}`,
        week2_intro: 'Minggu ke-2 • Fase Pengolahan Sampah Bersih',
        week2_cutscene: 'Minggu ke-2 • Workshop Pengolahan',
        good_ending_cutscene:
          step?.bg === 'good_ending'
            ? 'Epilog • Lingkungan Terjaga'
            : 'Minggu ke-2 • Halaman Depan',
        bad_ending_cutscene:
          step?.bg === 'bad_ending'
            ? 'Berita Lokal • Krisis Lingkungan'
            : `Minggu ${gameState.currentWeek} • Pagi Hari ke-${gameState.currentDay}`,
      };
      const tutorialSpawn = step?.showTutorialItem
        ? gameState.spawns.find((s) => s.itemId === step.showTutorialItem) || null
        : null;
      const selectedItem = selectedSpawn
        ? TRASH_BY_ID[selectedSpawn.itemId]
        : null;

      return (
        <>
          <DialogueBox
            step={step}
            stepKey={`${gameState.phase}-${gameState.currentDay}-${gameState.dialogueIndex}`}
            badgeText={badgeMap[gameState.phase]}
            lastChosenBinLabel={gameState.lastChosenBinLabel}
            pendingReport={gameState.pendingReport}
            tutorialSpawn={tutorialSpawn}
            conversationLog={gameState.conversationLog || []}
            isModalBlocked={Boolean(selectedSpawn) || Boolean(saveModalMode)}
            autoPlay={autoPlay}
            onPauseAutoPlay={() => setAutoPlay(false)}
            onToggleAutoPlay={() => setAutoPlay((a) => !a)}
            onAdvance={handleAdvanceDialogue}
            onClickTutorialItem={(spawn) => {
              setAutoPlay(false);
              setSelectedSpawn(spawn);
            }}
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

    if (gameState.phase === 'day_end_choice') {
      const sortedToday =
        gameState.dailyHistory?.[String(gameState.currentDay)]?.itemsSorted
          ?.length || 0;
      return (
        <DayTransitionScreen
          currentDay={gameState.currentDay}
          sortedCount={sortedToday}
          onContinueNextDay={() =>
            setGameState((prev) => advanceToNextDay(prev))
          }
          onReturnMenu={() => setScreen('menu')}
        />
      );
    }

    if (gameState.phase === 'morning_report') {
      return (
        <ReportScene
          report={gameState.pendingReport}
          currentDay={gameState.currentDay}
          onContinue={() => setGameState((prev) => continueAfterReport(prev))}
        />
      );
    }

    if (gameState.phase === 'exploring') {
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
            onFinishDay={() => setGameState((prev) => finishEveningDialogue(prev))}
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

    if (gameState.phase === 'week2_workshop') {
      return (
        <Week2Workshop
          gameState={gameState}
          onStartRoute={(routeId) =>
            setGameState((prev) => startWeek2Route(prev, routeId))
          }
          onOpenSave={() => setSaveModalMode('save')}
          onReturnMenu={() => setScreen('menu')}
        />
      );
    }

    if (gameState.phase === 'bad_ending' || gameState.phase === 'win_ending') {
      return (
        <EndingScreen
          gameState={gameState}
          onRestart={handleNewGame}
          onReplayWeek2={() =>
            setGameState((prev) => restartWeek2Workshop(prev))
          }
          onReturnMenu={() => setScreen('menu')}
        />
      );
    }

    return null;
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
