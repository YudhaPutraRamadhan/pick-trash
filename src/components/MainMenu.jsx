import { SCENE_BACKGROUNDS } from '../data/rooms.js';
import { loadGameFromSlot, AUTO_SAVE_SLOT } from '../utils/storage.js';

export default function MainMenu({ onContinue, onNewGame, onOpenLoad }) {
  const autoSave = loadGameFromSlot(AUTO_SAVE_SLOT);

  return (
    <div
      className="scene-layer main-menu"
      style={{ backgroundImage: `url(${SCENE_BACKGROUNDS.outer_house})` }}
    >
      <div className="main-menu-scrim" />
      <div className="main-menu-card">
        <span className="badge-pill">Serious Game Edukasi Lingkungan</span>
        <h1 className="game-title">Pick-trash</h1>
        <p className="game-subtitle">
          Pilah sampah rumah tangga dari ruang ke ruang, dan lihat dampak nyatanya
          terhadap petugas sortir serta lingkungan dua hari kemudian.
        </p>

        <div className="menu-actions">
          <button
            type="button"
            className="btn-primary"
            disabled={!autoSave}
            onClick={() => autoSave && onContinue(autoSave.gameState)}
          >
            {autoSave
              ? `Continue (Minggu ${autoSave.meta.currentWeek} • Hari ${autoSave.meta.currentDay})`
              : 'Continue (Belum Ada Progres)'}
          </button>

          <button type="button" className="btn-secondary" onClick={onNewGame}>
            New Game
          </button>

          <button type="button" className="btn-secondary" onClick={onOpenLoad}>
            Load Game
          </button>
        </div>

        <p className="menu-hint">
          Tips: Arahkan kursor ke setiap sampah untuk melihat label namanya. Tekan{' '}
          <kbd>F9</kbd> atau tambahkan <code>?debug=true</code> untuk panel pengujian.
        </p>
      </div>
    </div>
  );
}
