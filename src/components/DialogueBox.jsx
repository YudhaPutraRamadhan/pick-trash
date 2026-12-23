import { useEffect, useMemo, useRef, useState } from 'react';
import { ROOMS_BY_ID, SCENE_BACKGROUNDS } from '../data/rooms.js';
import { TRASH_BY_ID } from '../data/trashItems.js';
import { getCharacterSprite } from '../data/characters.js';

function resolveBgUrl(bgKey) {
  if (!bgKey) return SCENE_BACKGROUNDS.outer_house;
  if (SCENE_BACKGROUNDS[bgKey]) return SCENE_BACKGROUNDS[bgKey];
  if (ROOMS_BY_ID[bgKey]) return ROOMS_BY_ID[bgKey].image;
  return SCENE_BACKGROUNDS.outer_house;
}

function getSpeakerAccent(speaker) {
  if (speaker === 'Player') return '#3b82f6';
  if (speaker === 'Raka') return '#f59e0b';
  if (speaker === 'Petugas Kebersihan') return '#10b981';
  if (speaker === 'Berita Lokal') return '#ef4444';
  if (speaker === '???') return '#94a3b8';
  return '#64748b';
}

export default function DialogueBox({
  step,
  stepKey,
  badgeText,
  lastChosenBinLabel = '',
  pendingReport = null,
  tutorialSpawn = null,
  conversationLog = [],
  isModalBlocked = false,
  autoPlay,
  onPauseAutoPlay,
  onToggleAutoPlay,
  onAdvance,
  onClickTutorialItem,
}) {
  const [renderedStep, setRenderedStep] = useState(step);
  const [renderedKey, setRenderedKey] = useState(stepKey);
  const [fadeOverlayActive, setFadeOverlayActive] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [roomIntroName, setRoomIntroName] = useState('');
  const [displayedLen, setDisplayedLen] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const logBodyRef = useRef(null);
  const isFirstMountRef = useRef(true);

  // BUG-01 & BUG-05:
  // 1) Fade out scene lama -> blank_screen 0.5 detik -> swap ke scene baru -> fade in
  // 2) Jika step baru punya roomPopup, tampilkan banner tengah layar selama 1 detik sebelum karakter & dialog muncul
  useEffect(() => {
    if (!step) return undefined;

    const timers = [];
    const scheduleRoomIntro = (targetStep) => {
      if (targetStep.roomPopup) {
        const roomName = ROOMS_BY_ID[targetStep.roomPopup]?.name || targetStep.roomPopup;
        setRoomIntroName(roomName);
        setIsTransitioning(true);
        timers.push(
          setTimeout(() => {
            setRoomIntroName('');
            setIsTransitioning(false);
          }, 1250)
        );
      } else {
        setRoomIntroName('');
        setIsTransitioning(false);
      }
    };

    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      setRenderedStep(step);
      setRenderedKey(stepKey);
      scheduleRoomIntro(step);
      return () => timers.forEach(clearTimeout);
    }

    if (step.transition === 'fade') {
      setIsTransitioning(true);
      setRoomIntroName('');
      setFadeOverlayActive(true); // Fade out 300ms
      // 300ms fade-out + 500ms blank_screen hold = 800ms
      timers.push(
        setTimeout(() => {
          setRenderedStep(step);
          setRenderedKey(stepKey);
          setDisplayedLen(0);
          scheduleRoomIntro(step);
          setFadeOverlayActive(false); // Fade in 300ms (sudah dalam state roomIntro jika ada roomPopup)
        }, 800)
      );
    } else {
      setFadeOverlayActive(false);
      setRenderedStep(step);
      setRenderedKey(stepKey);
      scheduleRoomIntro(step);
    }

    return () => timers.forEach(clearTimeout);
  }, [stepKey, step]);

  const fullText = useMemo(() => {
    if (!renderedStep?.text) return '';
    return renderedStep.text.replaceAll(
      '{lastChosenBinLabel}',
      lastChosenBinLabel || 'pilihanmu'
    );
  }, [renderedStep, lastChosenBinLabel]);

  const isTypingDone = displayedLen >= fullText.length;
  const isSceneHiddenForIntro = Boolean(roomIntroName) || fadeOverlayActive;

  // Typewriter berjalan setelah transisi & room intro selesai
  useEffect(() => {
    if (isTransitioning || roomIntroName) {
      setDisplayedLen(0);
      return undefined;
    }
    setDisplayedLen(0);
    if (!fullText) return undefined;

    const interval = setInterval(() => {
      setDisplayedLen((prev) => {
        if (prev >= fullText.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 16);

    return () => clearInterval(interval);
  }, [renderedKey, fullText, isTransitioning, roomIntroName]);

  // Auto-pause Auto Next saat panel rincian kesalahan muncul agar player sempat membaca
  useEffect(() => {
    if (!isTransitioning && !roomIntroName && renderedStep?.pauseAutoOnAppear && autoPlay) {
      onPauseAutoPlay?.();
    }
  }, [renderedKey, isTransitioning, roomIntroName, renderedStep, autoPlay, onPauseAutoPlay]);

  // Auto Next timer (berhenti saat transisi, room intro, modal, atau tutorial sort)
  useEffect(() => {
    if (
      !autoPlay ||
      !isTypingDone ||
      isTransitioning ||
      roomIntroName ||
      isModalBlocked ||
      logOpen ||
      menuOpen ||
      renderedStep?.requireTutorialSort
    ) {
      return undefined;
    }

    const delayMs = renderedStep?.isSilentBeat
      ? 1500
      : Math.min(3600, Math.max(1600, 1100 + fullText.length * 22));

    const timer = setTimeout(() => {
      onAdvance();
    }, delayMs);

    return () => clearTimeout(timer);
  }, [
    autoPlay,
    isTypingDone,
    isTransitioning,
    roomIntroName,
    isModalBlocked,
    logOpen,
    menuOpen,
    renderedStep,
    fullText.length,
    onAdvance,
  ]);

  // Keyboard Space / Enter untuk advance dialog
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isModalBlocked || logOpen) {
        if (e.key === 'Escape' && logOpen) setLogOpen(false);
        return;
      }
      if (isTransitioning || roomIntroName) return;

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!isTypingDone) {
          setDisplayedLen(fullText.length);
        } else if (!renderedStep?.requireTutorialSort) {
          onAdvance();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isModalBlocked,
    logOpen,
    isTransitioning,
    roomIntroName,
    isTypingDone,
    fullText.length,
    renderedStep,
    onAdvance,
  ]);

  useEffect(() => {
    if (logOpen && logBodyRef.current) {
      logBodyRef.current.scrollTop = logBodyRef.current.scrollHeight;
    }
  }, [logOpen]);

  if (!renderedStep) return null;

  const handleStageClick = () => {
    if (menuOpen) {
      setMenuOpen(false);
      return;
    }
    if (isModalBlocked || logOpen || isTransitioning || roomIntroName) return;

    if (!isTypingDone) {
      setDisplayedLen(fullText.length);
      return;
    }

    if (renderedStep.requireTutorialSort) {
      return;
    }

    onAdvance();
  };

  const bgStyle = {
    backgroundImage: `url(${resolveBgUrl(renderedStep.bg)})`,
    ...(renderedStep.zoom
      ? {
          transformOrigin: `${renderedStep.zoom.left}% ${renderedStep.zoom.top}%`,
          transform: `scale(${renderedStep.zoom.scale})`,
        }
      : {
          transformOrigin: 'center center',
          transform: 'scale(1)',
        }),
  };

  const tutorialItemMeta =
    renderedStep.showTutorialItem && tutorialSpawn
      ? TRASH_BY_ID[tutorialSpawn.itemId]
      : null;

  const showTutorialPrompt =
    !isTransitioning &&
    !roomIntroName &&
    Boolean(renderedStep.requireTutorialSort) &&
    Boolean(tutorialSpawn);

  return (
    <div className="scene-layer vn-stage" onClick={handleStageClick}>
      {/* Background layer (mendukung zoom ke arah objek tutorial) */}
      <div className="vn-bg-layer" style={bgStyle}>
        {tutorialItemMeta && tutorialSpawn && !roomIntroName && (
          <button
            type="button"
            className={`trash-item-btn tutorial-highlight ${
              renderedStep.requireTutorialSort ? 'pulse' : ''
            }`}
            style={{
              top: `${tutorialSpawn.top}%`,
              left: `${tutorialSpawn.left}%`,
              width: `${tutorialSpawn.sizePct}%`,
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (renderedStep.requireTutorialSort && onClickTutorialItem) {
                onClickTutorialItem(tutorialSpawn);
              }
            }}
            aria-label={tutorialItemMeta.name}
          >
            {renderedStep.requireTutorialSort && (
              <span className="tutorial-click-pointer">Klik di sini</span>
            )}
            <img
              src={tutorialItemMeta.image}
              alt={tutorialItemMeta.name}
              className="trash-item-img"
              draggable={false}
            />
            <span className="trash-tooltip">{tutorialItemMeta.name}</span>
          </button>
        )}
      </div>

      {/* Fade overlay menuju blank_screen (300ms out -> 500ms hold -> 300ms in) */}
      <div className={`vn-fade-overlay ${fadeOverlayActive ? 'active' : ''}`} />

      {/* BUG-05: Center Horizontal Room Pop-up Banner (tampil ~1 detik sebelum karakter & dialog) */}
      {roomIntroName && (
        <div className="room-center-banner" role="status">
          <div className="room-center-strip">
            <span>{roomIntroName}</span>
          </div>
        </div>
      )}

      {/* Top badge */}
      {badgeText && !roomIntroName && (
        <div className="scene-top-badge">{badgeText}</div>
      )}

      {/* BUG-02: Floating Tutorial Instruction di luar kotak dialog */}
      {showTutorialPrompt && (
        <div className="tutorial-floating-prompt" role="status">
          Klik <strong>Sisa Roti</strong> di atas meja untuk memilih wadah pemilahan
        </div>
      )}

      {/* Top-right "..." Menu (Log Percakapan) */}
      <div className="vn-top-controls" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="vn-dots-btn"
          aria-label="Menu Percakapan"
          onClick={() => setMenuOpen((o) => !o)}
        >
          •••
        </button>

        {menuOpen && (
          <div className="vn-dropdown-menu">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setLogOpen(true);
              }}
            >
              Log Percakapan ({conversationLog.length})
            </button>
          </div>
        )}
      </div>

      {/* Character 2D Portraits Layer (sembunyi selama room intro ~1 detik) */}
      {!isSceneHiddenForIntro &&
        renderedStep.chars &&
        renderedStep.chars.length > 0 && (
          <div className="vn-characters-layer">
            {renderedStep.chars.map((charSpec, idx) => {
              const src = getCharacterSprite(charSpec.id, charSpec.expression);
              if (!src) return null;
              return (
                <img
                  key={`${charSpec.id}-${charSpec.position || idx}`}
                  src={src}
                  alt={charSpec.id}
                  draggable={false}
                  className={[
                    'vn-char-sprite',
                    `pos-${charSpec.position || 'center'}`,
                    charSpec.active === false ? 'inactive' : 'active',
                    charSpec.silhouette ? 'silhouette' : '',
                    charSpec.exiting === 'slide-left' ? 'exit-slide-left' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
              );
            })}
          </div>
        )}

      {/* Panel Laporan Evaluasi Inline (Daily Completed: 0 Kesalahan; Daily Uncompleted: daftar kesalahan & dampak) */}
      {!isSceneHiddenForIntro && renderedStep.showReportPanel && pendingReport && (
        <div
          className="inline-report-overlay"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={`inline-report-card ${
              pendingReport.isClean ? 'clean' : 'dirty'
            }`}
          >
            <div className="inline-report-head">
              <h3>Laporan Tim Sortir • Hari ke-{pendingReport.targetDay}</h3>
              <span
                className={`report-status-pill ${
                  pendingReport.isClean ? 'clean' : 'dirty'
                }`}
              >
                {pendingReport.isClean
                  ? '0 Kesalahan • Tidak Ada Kontaminasi'
                  : `${pendingReport.mistakes.length} Kontaminasi Ditemukan`}
              </span>
            </div>

            {pendingReport.isClean ? (
              <p className="inline-report-clean-msg">
                Semua item sampah hari tersebut terpilah sesuai kategori tanpa
                kontaminasi.
              </p>
            ) : (
              <div className="inline-report-mistakes">
                {pendingReport.mistakes.map((m, idx) => (
                  <div key={`${m.itemId}-${idx}`} className="mistake-card">
                    <div className="mistake-card-head">
                      <strong>{m.itemName}</strong>
                      <span>
                        Dibuang ke <em>{m.chosenLabel}</em> (seharusnya{' '}
                        <strong>{m.expectedLabel}</strong>)
                      </span>
                    </div>
                    <p>{m.impact}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* High-contrast Project Sekai-inspired Bottom Dialogue Panel (sembunyi selama room intro ~1 detik) */}
      {!isSceneHiddenForIntro && (
        <div className="vn-bottom-panel">
          <div className="vn-bottom-inner">
            <div className="vn-speaker-row">
              <span
                className="vn-speaker-name"
                style={{ '--speaker-accent': getSpeakerAccent(renderedStep.speaker) }}
              >
                {renderedStep.speaker}
              </span>
            </div>

            <p
              className={`vn-dialogue-text ${renderedStep.isSilentBeat ? 'silent' : ''}`}
            >
              {renderedStep.isSilentBeat
                ? '... (Hening sejenak)'
                : fullText.slice(0, displayedLen)}
            </p>

            <div className="vn-bottom-footer">
              <span className="vn-advance-hint">
                {renderedStep.requireTutorialSort
                  ? 'Pilih sisa roti pada gambar untuk melanjutkan'
                  : isTypingDone
                    ? 'Klik di mana saja untuk lanjut ▾'
                    : ''}
              </span>

              <button
                type="button"
                className={`vn-auto-btn ${autoPlay ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleAutoPlay();
                }}
              >
                {autoPlay ? '⏸ AUTO ON' : '▶ AUTO'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Log Percakapan Modal */}
      {logOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            e.stopPropagation();
            setLogOpen(false);
          }}
        >
          <div
            className="modal-panel log-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Log Percakapan</h2>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setLogOpen(false)}
                aria-label="Tutup Log"
              >
                ✕
              </button>
            </div>

            <div className="log-list" ref={logBodyRef}>
              {conversationLog.length === 0 ? (
                <p className="log-empty">Belum ada riwayat percakapan tercatat.</p>
              ) : (
                conversationLog.map((entry, idx) => (
                  <div key={idx} className="log-entry">
                    <span
                      className="log-speaker"
                      style={{ color: getSpeakerAccent(entry.speaker) }}
                    >
                      {entry.speaker}
                    </span>
                    <p>{entry.text || '...'}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
