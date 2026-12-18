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
  if (speaker === '???') return '#94a3b8';
  return '#64748b';
}

export default function DialogueBox({
  step,
  stepKey,
  badgeText,
  lastChosenBinLabel = '',
  tutorialSpawn = null,
  conversationLog = [],
  isModalBlocked = false,
  autoPlay,
  onToggleAutoPlay,
  onAdvance,
  onClickTutorialItem,
}) {
  const [displayedLen, setDisplayedLen] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [popupRoomName, setPopupRoomName] = useState('');
  const logBodyRef = useRef(null);

  const fullText = useMemo(() => {
    if (!step?.text) return '';
    return step.text.replaceAll(
      '{lastChosenBinLabel}',
      lastChosenBinLabel || 'pilihanmu'
    );
  }, [step, lastChosenBinLabel]);

  const isTypingDone = displayedLen >= fullText.length;

  // Typewriter effect per stepKey
  useEffect(() => {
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
  }, [stepKey, fullText]);

  // Fade transition & Room pop-up trigger on step change
  useEffect(() => {
    if (!step) return undefined;
    let fadeTimer;
    let popupTimer;

    if (step.transition === 'fade') {
      setIsFading(true);
      fadeTimer = setTimeout(() => setIsFading(false), 380);
    } else {
      setIsFading(false);
    }

    if (step.roomPopup) {
      const roomName = ROOMS_BY_ID[step.roomPopup]?.name || step.roomPopup;
      setPopupRoomName(roomName);
      popupTimer = setTimeout(() => setPopupRoomName(''), 2600);
    } else {
      setPopupRoomName('');
    }

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(popupTimer);
    };
  }, [stepKey, step]);

  // Auto Next timer (berhenti saat modal/log terbuka atau saat step membutuhkan klik tutorial)
  useEffect(() => {
    if (
      !autoPlay ||
      !isTypingDone ||
      isModalBlocked ||
      logOpen ||
      menuOpen ||
      step?.requireTutorialSort
    ) {
      return undefined;
    }

    const delayMs = step?.isSilentBeat
      ? 1500
      : Math.min(3600, Math.max(1600, 1100 + fullText.length * 22));

    const timer = setTimeout(() => {
      onAdvance();
    }, delayMs);

    return () => clearTimeout(timer);
  }, [
    autoPlay,
    isTypingDone,
    isModalBlocked,
    logOpen,
    menuOpen,
    step,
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
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!isTypingDone) {
          setDisplayedLen(fullText.length);
        } else if (!step?.requireTutorialSort) {
          onAdvance();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalBlocked, logOpen, isTypingDone, fullText.length, step, onAdvance]);

  // Auto-scroll Log Percakapan ke bawah saat dibuka
  useEffect(() => {
    if (logOpen && logBodyRef.current) {
      logBodyRef.current.scrollTop = logBodyRef.current.scrollHeight;
    }
  }, [logOpen]);

  if (!step) return null;

  const handleStageClick = () => {
    if (menuOpen) {
      setMenuOpen(false);
      return;
    }
    if (isModalBlocked || logOpen) return;

    if (!isTypingDone) {
      setDisplayedLen(fullText.length);
      return;
    }

    if (step.requireTutorialSort) {
      // Menunggu player mengklik item tutorial (e.g. leftover-bread)
      return;
    }

    onAdvance();
  };

  const bgStyle = {
    backgroundImage: `url(${resolveBgUrl(step.bg)})`,
    ...(step.zoom
      ? {
          transformOrigin: `${step.zoom.left}% ${step.zoom.top}%`,
          transform: `scale(${step.zoom.scale})`,
        }
      : {
          transformOrigin: 'center center',
          transform: 'scale(1)',
        }),
  };

  const tutorialItemMeta =
    step.showTutorialItem && tutorialSpawn
      ? TRASH_BY_ID[tutorialSpawn.itemId]
      : null;

  return (
    <div className="scene-layer vn-stage" onClick={handleStageClick}>
      {/* Background layer (mendukung zoom ke arah objek tutorial) */}
      <div className="vn-bg-layer" style={bgStyle}>
        {tutorialItemMeta && tutorialSpawn && (
          <button
            type="button"
            className={`trash-item-btn tutorial-highlight ${
              step.requireTutorialSort ? 'pulse' : ''
            }`}
            style={{
              top: `${tutorialSpawn.top}%`,
              left: `${tutorialSpawn.left}%`,
              width: `${tutorialSpawn.sizePct}%`,
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (step.requireTutorialSort && onClickTutorialItem) {
                onClickTutorialItem(tutorialSpawn);
              }
            }}
            aria-label={tutorialItemMeta.name}
          >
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

      {/* Fade overlay */}
      <div className={`vn-fade-overlay ${isFading ? 'active' : ''}`} />

      {/* Top badge & Room Popup */}
      {badgeText && <div className="scene-top-badge">{badgeText}</div>}

      {popupRoomName && (
        <div className="room-popup-banner" role="status">
          <span>Lokasi</span>
          <strong>{popupRoomName}</strong>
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

      {/* Character 2D Portraits Layer */}
      {step.chars && step.chars.length > 0 && (
        <div className="vn-characters-layer">
          {step.chars.map((charSpec, idx) => {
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
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            );
          })}
        </div>
      )}

      {/* High-contrast Project Sekai-inspired Bottom Dialogue Panel (Click-anywhere, AUTO, no Next button) */}
      <div className="vn-bottom-panel">
        <div className="vn-bottom-inner">
          <div className="vn-speaker-row">
            <span
              className="vn-speaker-name"
              style={{ '--speaker-accent': getSpeakerAccent(step.speaker) }}
            >
              {step.speaker}
            </span>
          </div>

          <p className={`vn-dialogue-text ${step.isSilentBeat ? 'silent' : ''}`}>
            {step.isSilentBeat
              ? '... (Hening sejenak)'
              : fullText.slice(0, displayedLen)}
          </p>

          <div className="vn-bottom-footer">
            <span className="vn-advance-hint">
              {step.requireTutorialSort
                ? 'Klik sisa roti pada gambar untuk memilih wadah pemilahan'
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
