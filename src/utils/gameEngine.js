import {
  TRASH_BY_ID,
  TRASH_CATEGORIES,
  getContaminationImpact,
} from '../data/trashItems.js';
import {
  BAD_ENDING_STEPS,
  DAY_SCENARIOS,
  GOOD_ENDING_STEPS,
  MAX_MISTAKES,
  PROLOGUE_SCENES,
  TOTAL_WEEK1_DAYS,
  WEEK2_GOALS,
  WEEK2_INTRO_STEPS,
  WEEK2_ROUTE_STEPS,
  buildReportCutsceneSteps,
  generateDailySpawns,
} from '../data/scenarios.js';

export function createNewGameState({ skipPrologue = false } = {}) {
  const now = new Date().toISOString();
  const day1Spawns = generateDailySpawns(1);

  return {
    // Field wajib sesuai spesifikasi PROJECT.md & AGENTS.md
    currentWeek: 1,
    currentDay: 1,
    currentRoom: 'living_room',
    totalMistakes: 0,
    maxMistakes: MAX_MISTAKES,
    dailyHistory: {
      1: { itemsSorted: [], mistakes: [] },
    },
    cleanRecyclables: { organic: 0, plasticBottle: 0 },
    sessionLogs: [
      {
        timestamp: now,
        type: 'SESSION_START',
        detail: 'Memulai sesi permainan baru',
      },
    ],

    // State VN Cutscene Sequencer, rolling delay, Minggu 2, & Log Percakapan
    phase: skipPrologue ? 'morning_dialogue' : 'prologue',
    dialogueSteps: skipPrologue ? DAY_SCENARIOS[1].morningSteps : PROLOGUE_SCENES,
    dialogueIndex: 0,
    lastChosenBinLabel: '',
    conversationLog: [],
    pendingReport: null,
    unreportedDaysQueue: [],
    reportedMistakesCount: 0,
    badEndingMaxEvaluatedDay: null,
    spawns: day1Spawns,
    week2: {
      organicDone: false,
      plasticDone: false,
      organicMethod: null,
      plasticMethod: null,
      activeRoute: null,
      completedSteps: [],
    },
    analytics: {
      startedAt: now,
      finishedAt: null,
      outcome: null,
    },
  };
}

/**
 * Mencatat pemilahan 1 item sampah ke dalam dailyHistory[currentDay].
 * Safe Failure Space: tidak memberikan penolakan atau feedback benar/salah di sini.
 */
export function recordItemSort(state, spawnId, chosenCategory, { advanceEveningIfDone = true } = {}) {
  const spawn = state.spawns.find((s) => s.spawnId === spawnId);
  if (!spawn) return state;

  const item = TRASH_BY_ID[spawn.itemId];
  if (!item) return state;

  const dayKey = String(state.currentDay);
  const existingDay = state.dailyHistory[dayKey] || {
    itemsSorted: [],
    mistakes: [],
  };

  const isCorrect = item.category === chosenCategory;
  const chosenLabel = TRASH_CATEGORIES[chosenCategory]?.label || chosenCategory;
  const now = new Date().toISOString();

  const sortEntry = {
    itemId: item.id,
    itemName: item.name,
    expectedCategory: item.category,
    chosenCategory,
    isCorrect,
    roomId: spawn.roomId,
    timestamp: now,
  };

  const updatedMistakes = isCorrect
    ? existingDay.mistakes
    : [
        ...existingDay.mistakes,
        {
          itemId: item.id,
          itemName: item.name,
          expectedCategory: item.category,
          expectedLabel: TRASH_CATEGORIES[item.category]?.label || item.category,
          chosenCategory,
          chosenLabel,
          impact: getContaminationImpact(item, chosenCategory),
        },
      ];

  const updatedClean = { ...state.cleanRecyclables };
  if (isCorrect && item.category === 'organik') {
    updatedClean.organic += 1;
  }
  if (isCorrect && item.category === 'non-organik' && item.isPlasticBottle) {
    updatedClean.plasticBottle += 1;
  }

  const remainingSpawns = state.spawns.filter((s) => s.spawnId !== spawnId);

  let nextPhase = state.phase;
  let nextDialogueSteps = state.dialogueSteps;
  let nextDialogueIndex = state.dialogueIndex;

  if (
    advanceEveningIfDone &&
    state.phase === 'exploring' &&
    remainingSpawns.length === 0
  ) {
    const eveningSteps = DAY_SCENARIOS[state.currentDay]?.eveningSteps || [];
    if (eveningSteps.length > 0) {
      nextPhase = 'evening_dialogue';
      nextDialogueSteps = eveningSteps;
      nextDialogueIndex = 0;
    }
  }

  return {
    ...state,
    phase: nextPhase,
    dialogueSteps: nextDialogueSteps,
    dialogueIndex: nextDialogueIndex,
    lastChosenBinLabel: chosenLabel,
    totalMistakes: state.totalMistakes + (isCorrect ? 0 : 1),
    dailyHistory: {
      ...state.dailyHistory,
      [dayKey]: {
        itemsSorted: [...existingDay.itemsSorted, sortEntry],
        mistakes: updatedMistakes,
      },
    },
    cleanRecyclables: updatedClean,
    spawns: remainingSpawns,
    sessionLogs: [
      ...state.sessionLogs,
      {
        timestamp: now,
        type: 'SORT_ITEM',
        day: state.currentDay,
        room: spawn.roomId,
        itemId: item.id,
        itemName: item.name,
        chosenCategory,
        expectedCategory: item.category,
        isCorrect,
      },
    ],
  };
}

/**
 * Membangun objek Laporan Evaluasi Petugas untuk hari target (N - 2).
 */
export function buildEvaluationReport(dailyHistory, targetDay) {
  const record = dailyHistory[String(targetDay)] || {
    itemsSorted: [],
    mistakes: [],
  };
  const mistakes = record.mistakes || [];
  const isClean = mistakes.length === 0;

  return {
    targetDay,
    isClean,
    itemsCount: record.itemsSorted?.length || 0,
    mistakes,
    headline: isClean
      ? `Laporan Hari ke-${targetDay}: Pemilahan Bersih & Lancar!`
      : `Laporan Hari ke-${targetDay}: Ditemukan ${mistakes.length} Kontaminasi Pemilahan`,
    summary: isClean
      ? `Petugas kebersihan menyampaikan terima kasih! Seluruh sampah dari Hari ke-${targetDay} terpilah rapi tanpa kontaminasi sehingga langsung masuk ke jalur pengolahan.`
      : `Petugas kebersihan kewalahan menyortir ulang kantong sampah dari Hari ke-${targetDay} karena ada item yang salah wadah.`,
  };
}

/**
 * Mengakhiri dialog malam dan masuk ke layar pilihan jeda antar-hari (blank_screen).
 */
export function finishEveningDialogue(state) {
  return {
    ...state,
    phase: 'day_end_choice',
    dialogueSteps: [],
    dialogueIndex: 0,
  };
}

/**
 * Memajukan permainan ke hari berikutnya (atau rekap akhir Minggu 1 -> Minggu 2).
 */
export function advanceToNextDay(state) {
  const now = new Date().toISOString();
  const nextDay = state.currentDay + 1;

  if (nextDay > TOTAL_WEEK1_DAYS) {
    const day6Report = buildEvaluationReport(state.dailyHistory, 6);
    const newReported = state.reportedMistakesCount + day6Report.mistakes.length;

    // Jika akumulasi kesalahan mencapai batas pada evaluasi Hari 6, skip adegan petugas -> langsung Bad Ending cutscene
    if (newReported >= state.maxMistakes) {
      return triggerBadEndingCutscene(
        {
          ...state,
          reportedMistakesCount: newReported,
          unreportedDaysQueue: [],
          spawns: [],
        },
        'MISTAKES_LIMIT_REACHED',
        { maxEvaluatedDay: 6 }
      );
    }

    const day6Steps = buildReportCutsceneSteps(day6Report, {
      mode: 'final_recap_first',
    });

    return {
      ...state,
      phase: 'morning_dialogue',
      pendingReport: day6Report,
      unreportedDaysQueue: [7],
      reportedMistakesCount: newReported,
      dialogueSteps: day6Steps,
      dialogueIndex: 0,
      spawns: [],
      sessionLogs: [
        ...state.sessionLogs,
        {
          timestamp: now,
          type: 'WEEK1_FINAL_REPORTS',
          detail: 'Menampilkan evaluasi sisa hari Minggu 1 sebelum masuk Minggu 2',
        },
      ],
    };
  }

  const nextScenario = DAY_SCENARIOS[nextDay] || DAY_SCENARIOS[7];
  const nextSpawns = generateDailySpawns(nextDay);
  const nextDailyHistory = {
    ...state.dailyHistory,
    [String(nextDay)]: state.dailyHistory[String(nextDay)] || {
      itemsSorted: [],
      mistakes: [],
    },
  };
  const morningSteps = nextScenario.morningSteps || [];

  // Rolling Delay 2 Hari: saat currentDay >= 3, baca dailyHistory[currentDay - 2]
  if (nextDay >= 3) {
    const evalDay = nextDay - 2;
    const report = buildEvaluationReport(nextDailyHistory, evalDay);
    const updatedReported = state.reportedMistakesCount + report.mistakes.length;

    // Jika akumulasi kesalahan terlapor mencapai batas maksimal, skip petugas & langsung Bad Ending cutscene
    if (updatedReported >= state.maxMistakes) {
      return triggerBadEndingCutscene(
        {
          ...state,
          currentDay: nextDay,
          currentRoom: 'living_room',
          dailyHistory: nextDailyHistory,
          spawns: nextSpawns,
          reportedMistakesCount: updatedReported,
          unreportedDaysQueue: [],
        },
        'MISTAKES_LIMIT_REACHED',
        { maxEvaluatedDay: evalDay }
      );
    }

    const reportCutscene = buildReportCutsceneSteps(report, {
      mode: nextDay === 3 ? 'day3' : 'short',
      includeRakaDay3Reaction: nextDay === 3,
      followUpSteps: morningSteps,
    });

    return {
      ...state,
      currentDay: nextDay,
      currentRoom: nextSpawns[0]?.roomId || 'living_room',
      dailyHistory: nextDailyHistory,
      spawns: nextSpawns,
      phase: 'morning_dialogue',
      pendingReport: report,
      unreportedDaysQueue: [],
      reportedMistakesCount: updatedReported,
      dialogueSteps: reportCutscene,
      dialogueIndex: 0,
      sessionLogs: [
        ...state.sessionLogs,
        {
          timestamp: now,
          type: 'DAY_START',
          day: nextDay,
          evaluatedDay: evalDay,
          reportMistakes: report.mistakes.length,
        },
      ],
    };
  }

  // Hari ke-2: belum ada laporan evaluasi (sampah Hari 1 baru diangkut pagi ini)
  return {
    ...state,
    currentDay: nextDay,
    currentRoom: nextSpawns[0]?.roomId || 'living_room',
    dailyHistory: nextDailyHistory,
    spawns: nextSpawns,
    phase: morningSteps.length > 0 ? 'morning_dialogue' : 'exploring',
    pendingReport: null,
    dialogueSteps: morningSteps,
    dialogueIndex: 0,
    sessionLogs: [
      ...state.sessionLogs,
      {
        timestamp: now,
        type: 'DAY_START',
        day: nextDay,
      },
    ],
  };
}

/**
 * Dipanggil setelah pemain menyelesaikan cutscene Laporan Evaluasi Petugas (checkLoseAfterStep).
 */
export function continueAfterReport(state) {
  if (state.reportedMistakesCount >= state.maxMistakes) {
    const fallbackMaxEval =
      state.badEndingMaxEvaluatedDay ??
      (state.currentDay >= 3 ? state.currentDay - 2 : state.currentDay);
    return triggerBadEndingCutscene(state, 'MISTAKES_LIMIT_REACHED', {
      maxEvaluatedDay: fallbackMaxEval,
    });
  }

  if (state.unreportedDaysQueue && state.unreportedDaysQueue.length > 0) {
    const [nextEvalDay, ...restQueue] = state.unreportedDaysQueue;
    const report = buildEvaluationReport(state.dailyHistory, nextEvalDay);
    const updatedReported = state.reportedMistakesCount + report.mistakes.length;

    if (updatedReported >= state.maxMistakes) {
      return triggerBadEndingCutscene(
        {
          ...state,
          unreportedDaysQueue: restQueue,
          reportedMistakesCount: updatedReported,
        },
        'MISTAKES_LIMIT_REACHED',
        { maxEvaluatedDay: nextEvalDay }
      );
    }

    const nextReportSteps = buildReportCutsceneSteps(report, {
      mode: 'final_recap_second',
    });

    return {
      ...state,
      phase: 'morning_dialogue',
      pendingReport: report,
      unreportedDaysQueue: restQueue,
      reportedMistakesCount: updatedReported,
      dialogueSteps: nextReportSteps,
      dialogueIndex: 0,
    };
  }

  if (state.currentDay >= TOTAL_WEEK1_DAYS && state.spawns.length === 0) {
    return enterWeek2(state);
  }

  const nextIdx = (state.dialogueIndex || 0) + 1;
  if (state.dialogueSteps && nextIdx < state.dialogueSteps.length) {
    return {
      ...state,
      phase: 'morning_dialogue',
      dialogueIndex: nextIdx,
    };
  }

  return {
    ...state,
    phase: 'exploring',
    dialogueSteps: [],
    dialogueIndex: 0,
    pendingReport: null,
  };
}

export function enterWeek2(state, { skipIntro = false } = {}) {
  const now = new Date().toISOString();
  const organicAvailable = Math.max(
    1,
    state.cleanRecyclables.organic
  );
  const plasticAvailable = Math.max(
    1,
    state.cleanRecyclables.plasticBottle
  );

  return {
    ...state,
    currentWeek: 2,
    currentRoom: 'outer_house',
    phase: skipIntro ? 'week2_workshop' : 'week2_intro',
    dialogueSteps: skipIntro ? [] : WEEK2_INTRO_STEPS,
    dialogueIndex: 0,
    pendingReport: null,
    spawns: [],
    cleanRecyclables: {
      organic: organicAvailable,
      plasticBottle: plasticAvailable,
    },
    week2: {
      organicDone: false,
      plasticDone: false,
      organicMethod: null,
      plasticMethod: null,
      activeRoute: null,
      completedSteps: [],
    },
    sessionLogs: [
      ...state.sessionLogs,
      {
        timestamp: now,
        type: 'ENTER_WEEK_2',
        cleanRecyclables: { organic: organicAvailable, plasticBottle: plasticAvailable },
      },
    ],
  };
}

export function startWeek2Route(state, routeId) {
  const steps = WEEK2_ROUTE_STEPS[routeId];
  if (!steps || steps.length === 0) return state;

  const isOrganic = routeId === 'pupuk_kompos' || routeId === 'pakan_unggas';
  if (isOrganic && state.week2?.organicDone) return state;
  if (routeId === 'pot_tanaman' && state.week2?.plasticDone) return state;

  return {
    ...state,
    phase: 'week2_cutscene',
    dialogueSteps: steps,
    dialogueIndex: 0,
    week2: {
      ...state.week2,
      activeRoute: routeId,
    },
  };
}

export function completeWeek2Route(state) {
  const now = new Date().toISOString();
  const routeId = state.week2?.activeRoute;
  if (!routeId) {
    return {
      ...state,
      phase: 'week2_workshop',
      dialogueSteps: [],
      dialogueIndex: 0,
    };
  }

  const labelMap = {
    pupuk_kompos: 'Organik -> Pupuk Kompos',
    pakan_unggas: 'Organik -> Pakan Unggas',
    pot_tanaman: 'Botol Plastik -> Pot Tanaman',
  };

  const isOrganic = routeId === 'pupuk_kompos' || routeId === 'pakan_unggas';
  const nextWeek2 = {
    ...state.week2,
    organicDone: isOrganic ? true : Boolean(state.week2?.organicDone),
    organicMethod: isOrganic ? routeId : state.week2?.organicMethod,
    plasticDone: routeId === 'pot_tanaman' ? true : Boolean(state.week2?.plasticDone),
    plasticMethod:
      routeId === 'pot_tanaman' ? 'pot_tanaman' : state.week2?.plasticMethod,
    activeRoute: null,
    completedSteps: [
      ...(state.week2?.completedSteps || []),
      labelMap[routeId] || routeId,
    ],
  };

  const nextLogs = [
    ...state.sessionLogs,
    {
      timestamp: now,
      type: 'WEEK2_ROUTE_COMPLETED',
      route: routeId,
      detail: labelMap[routeId] || routeId,
    },
  ];

  // Jika rute organik (kompos atau pakan) dan botol plastik (pot tanaman) sudah selesai, masuk Good Ending cutscene
  if (nextWeek2.organicDone && nextWeek2.plasticDone) {
    return {
      ...state,
      week2: nextWeek2,
      phase: 'good_ending_cutscene',
      dialogueSteps: GOOD_ENDING_STEPS,
      dialogueIndex: 0,
      analytics: {
        ...state.analytics,
        finishedAt: now,
        outcome: 'WIN',
      },
      sessionLogs: [
        ...nextLogs,
        {
          timestamp: now,
          type: 'WIN_ENDING_TRIGGERED',
        },
      ],
    };
  }

  return {
    ...state,
    week2: nextWeek2,
    phase: 'week2_workshop',
    dialogueSteps: [],
    dialogueIndex: 0,
    sessionLogs: nextLogs,
  };
}

export function restartWeek2Workshop(state) {
  const now = new Date().toISOString();
  return {
    ...state,
    currentWeek: 2,
    currentRoom: 'outer_house',
    phase: 'week2_workshop',
    dialogueSteps: [],
    dialogueIndex: 0,
    pendingReport: null,
    week2: {
      organicDone: false,
      plasticDone: false,
      organicMethod: null,
      plasticMethod: null,
      activeRoute: null,
      completedSteps: [],
    },
    analytics: {
      ...state.analytics,
      finishedAt: null,
      outcome: null,
    },
    sessionLogs: [
      ...state.sessionLogs,
      {
        timestamp: now,
        type: 'RESTART_WEEK_2_CHECKPOINT',
        detail: 'Mengulang Workshop Minggu ke-2 dari checkpoint',
      },
    ],
  };
}

export function finishGoodEndingCutscene(state) {
  return {
    ...state,
    phase: 'win_ending',
    dialogueSteps: [],
    dialogueIndex: 0,
  };
}

export function triggerBadEndingCutscene(
  state,
  reason = 'MISTAKES_LIMIT_REACHED',
  { maxEvaluatedDay = null, skipCutscene = false } = {}
) {
  const now = new Date().toISOString();
  return {
    ...state,
    phase: skipCutscene ? 'bad_ending' : 'bad_ending_cutscene',
    dialogueSteps: skipCutscene ? [] : BAD_ENDING_STEPS,
    dialogueIndex: 0,
    pendingReport: null,
    badEndingMaxEvaluatedDay: maxEvaluatedDay ?? state.badEndingMaxEvaluatedDay ?? null,
    analytics: {
      ...state.analytics,
      finishedAt: now,
      outcome: 'LOSE',
    },
    sessionLogs: [
      ...state.sessionLogs,
      {
        timestamp: now,
        type: 'BAD_ENDING_TRIGGERED',
        reason,
        reportedMistakesCount: state.reportedMistakesCount,
        totalMistakes: state.totalMistakes,
        maxEvaluatedDay,
      },
    ],
  };
}

export function finishBadEndingCutscene(state) {
  return {
    ...state,
    phase: 'bad_ending',
    dialogueSteps: [],
    dialogueIndex: 0,
  };
}

export function triggerBadEnding(state, reason = 'DEBUG_FORCED') {
  return triggerBadEndingCutscene(state, reason, { skipCutscene: false });
}

export function triggerWinEnding(state) {
  const now = new Date().toISOString();
  return {
    ...state,
    phase: 'win_ending',
    dialogueSteps: [],
    dialogueIndex: 0,
    analytics: {
      ...state.analytics,
      finishedAt: now,
      outcome: 'WIN',
    },
    sessionLogs: [
      ...state.sessionLogs,
      {
        timestamp: now,
        type: 'WIN_ENDING_TRIGGERED',
      },
    ],
  };
}

export function getEvaluatedMistakesForEnding(gameState) {
  const history = gameState?.dailyHistory || {};
  const maxDay =
    gameState?.badEndingMaxEvaluatedDay ?? gameState?.currentDay ?? 7;

  return Object.keys(history)
    .map((dayStr) => Number(dayStr))
    .filter((dayNum) => Number.isFinite(dayNum) && dayNum <= maxDay)
    .sort((a, b) => a - b)
    .flatMap((dayNum) => {
      const mistakes = history[String(dayNum)]?.mistakes || [];
      return mistakes.map((m) => ({ day: dayNum, ...m }));
    });
}

export { PROLOGUE_SCENES, WEEK2_GOALS };
