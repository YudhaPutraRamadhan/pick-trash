import { ROOMS_BY_ID, SCENE_BACKGROUNDS } from '../data/rooms.js';

function resolveBgUrl(bgKey) {
  if (!bgKey) return SCENE_BACKGROUNDS.outer_house;
  if (SCENE_BACKGROUNDS[bgKey]) return SCENE_BACKGROUNDS[bgKey];
  if (ROOMS_BY_ID[bgKey]) return ROOMS_BY_ID[bgKey].image;
  return SCENE_BACKGROUNDS.outer_house;
}

export default function DialogueBox({
  bgKey,
  speaker,
  text,
  stepLabel,
  buttonLabel = 'Lanjut ▶',
  onNext,
  badgeText,
}) {
  return (
    <div
      className="scene-layer"
      style={{ backgroundImage: `url(${resolveBgUrl(bgKey)})` }}
    >
      {badgeText && <div className="scene-top-badge">{badgeText}</div>}

      <div className="vn-dialogue-container">
        <div className="vn-dialogue-box">
          <div className="vn-dialogue-header">
            <span className="vn-speaker">{speaker}</span>
            {stepLabel && <span className="vn-step">{stepLabel}</span>}
          </div>
          <p className="vn-text">{text}</p>
          <div className="vn-actions">
            <button type="button" className="btn-primary" onClick={onNext}>
              {buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
