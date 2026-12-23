import { useState } from 'react';
import { SCENE_BACKGROUNDS } from '../data/rooms.js';

export default function Week2Workshop({
  gameState,
  onStartRoute,
  onOpenSave,
  onReturnMenu,
}) {
  const [selectedOrganic, setSelectedOrganic] = useState(
    gameState.week2?.organicMethod || 'pupuk_kompos'
  );

  const organicDone = Boolean(gameState.week2?.organicDone);
  const plasticDone = Boolean(gameState.week2?.plasticDone);
  const doneCount = (organicDone ? 1 : 0) + (plasticDone ? 1 : 0);

  const activeOrganicImg =
    selectedOrganic === 'pupuk_kompos'
      ? SCENE_BACKGROUNDS.product_compost
      : SCENE_BACKGROUNDS.product_poultry_feed;

  return (
    <div
      className="scene-layer"
      style={{ backgroundImage: `url(${SCENE_BACKGROUNDS.outer_house})` }}
    >
      <header className="hud-top">
        <div className="hud-status">
          <span className="hud-pill">Minggu 2 • Workshop Pengolahan</span>
          <span className="hud-pill subtle">
            Pengolahan Selesai: {doneCount}/2 Rute
          </span>
        </div>
        <div className="hud-utility">
          <button type="button" className="btn-hud" onClick={onOpenSave}>
            Simpan
          </button>
          <button type="button" className="btn-hud" onClick={onReturnMenu}>
            Menu
          </button>
        </div>
      </header>

      <div className="workshop-overlay">
        <div className="workshop-header-note">
          <h2>Pilih Rute Pengolahan Sampah Bersih</h2>
          <p>
            Pilih <strong>1 rute pengolahan organik</strong> (Pupuk Kompos atau Pakan
            Unggas) dan selesaikan pengolahan <strong>botol plastik menjadi Pot Tanaman</strong>.
          </p>
        </div>

        <div className="workshop-grid">
          {/* Stasiun Organik */}
          <div className={`workshop-card ${organicDone ? 'completed' : ''}`}>
            <img
              src={activeOrganicImg}
              alt={
                selectedOrganic === 'pupuk_kompos'
                  ? 'Hasil olahan pupuk kompos'
                  : 'Hasil olahan pakan unggas'
              }
              className="workshop-photo"
            />
            <div className="workshop-card-badges">
              <span className="badge-pill green">Stasiun Organik Bersih</span>
              {organicDone && <span className="badge-pill done">Selesai ✓</span>}
            </div>
            <h3>Olah Sisa Organik</h3>
            <p>
              Stok bersih terkumpul: <strong>{gameState.cleanRecyclables.organic}</strong>{' '}
              item. Pilih salah satu produk akhir yang ingin dibuat bersama Raka.
            </p>

            <div className="method-selector">
              <button
                type="button"
                disabled={organicDone}
                className={`method-btn ${selectedOrganic === 'pupuk_kompos' ? 'active' : ''}`}
                onClick={() => setSelectedOrganic('pupuk_kompos')}
              >
                Pupuk Kompos
              </button>
              <button
                type="button"
                disabled={organicDone}
                className={`method-btn ${selectedOrganic === 'pakan_unggas' ? 'active' : ''}`}
                onClick={() => setSelectedOrganic('pakan_unggas')}
              >
                Pakan Unggas
              </button>
            </div>

            <button
              type="button"
              className="btn-primary"
              disabled={organicDone}
              onClick={() => onStartRoute(selectedOrganic)}
            >
              {organicDone
                ? `Selesai: ${
                    gameState.week2?.organicMethod === 'pakan_unggas'
                      ? 'Pakan Unggas'
                      : 'Pupuk Kompos'
                  } ✓`
                : `Buat ${
                    selectedOrganic === 'pupuk_kompos' ? 'Pupuk Kompos' : 'Pakan Unggas'
                  } ▶`}
            </button>
          </div>

          {/* Stasiun Botol Plastik */}
          <div className={`workshop-card ${plasticDone ? 'completed' : ''}`}>
            <img
              src={SCENE_BACKGROUNDS.product_bottle_pot}
              alt="Hasil olahan botol plastik menjadi pot tanaman"
              className="workshop-photo"
            />
            <div className="workshop-card-badges">
              <span className="badge-pill blue">Stasiun Anorganik / Botol Plastik</span>
              {plasticDone && <span className="badge-pill done">Selesai ✓</span>}
            </div>
            <h3>Olah Botol Plastik Bersih</h3>
            <p>
              Stok bersih terkumpul:{' '}
              <strong>{gameState.cleanRecyclables.plasticBottle}</strong> item. Olah botol
              plastik bersih menjadi pot tanaman ramah lingkungan.
            </p>

            <div className="method-selector">
              <button type="button" className="method-btn active" disabled>
                Pot Tanaman
              </button>
            </div>

            <button
              type="button"
              className="btn-primary"
              disabled={plasticDone}
              onClick={() => onStartRoute('pot_tanaman')}
            >
              {plasticDone ? 'Selesai: Pot Tanaman ✓' : 'Buat Pot Tanaman ▶'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
