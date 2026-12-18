import { useState } from 'react';
import { SCENE_BACKGROUNDS } from '../data/rooms.js';
import { WEEK2_GOALS } from '../data/scenarios.js';

export default function Week2Workshop({
  gameState,
  onUpdateWeek2,
  onCompleteWeek2,
  onOpenSave,
  onReturnMenu,
}) {
  const [organicMethod, setOrganicMethod] = useState(
    gameState.week2?.organicMethod || 'pupuk_kompos'
  );
  const [plasticMethod, setPlasticMethod] = useState(
    gameState.week2?.plasticMethod || 'pot_tanaman'
  );

  const organicDone = gameState.week2?.organicProcessed || 0;
  const plasticDone = gameState.week2?.plasticProcessed || 0;
  const organicTarget = WEEK2_GOALS.organicTarget;
  const plasticTarget = WEEK2_GOALS.plasticBottleTarget;
  const allTargetsMet =
    organicDone >= organicTarget && plasticDone >= plasticTarget;

  const organicImg =
    organicMethod === 'pupuk_kompos'
      ? SCENE_BACKGROUNDS.product_compost
      : SCENE_BACKGROUNDS.product_poultry_feed;

  const handleProcessOrganic = () => {
    if (organicDone >= organicTarget) return;
    const methodLabel =
      organicMethod === 'pupuk_kompos' ? 'Pupuk Kompos' : 'Pakan Unggas';
    const nextCount = organicDone + 1;
    onUpdateWeek2({
      organicProcessed: nextCount,
      organicMethod,
      completedSteps: [
        ...(gameState.week2?.completedSteps || []),
        `Mengolah Organik #${nextCount} -> ${methodLabel}`,
      ],
    });
  };

  const handleProcessPlastic = () => {
    if (plasticDone >= plasticTarget) return;
    const methodLabel =
      plasticMethod === 'pot_tanaman' ? 'Pot Tanaman' : 'Kerajinan Botol';
    const nextCount = plasticDone + 1;
    onUpdateWeek2({
      plasticProcessed: nextCount,
      plasticMethod,
      completedSteps: [
        ...(gameState.week2?.completedSteps || []),
        `Mengolah Botol Plastik #${nextCount} -> ${methodLabel}`,
      ],
    });
  };

  return (
    <div
      className="scene-layer"
      style={{ backgroundImage: `url(${SCENE_BACKGROUNDS.outer_house})` }}
    >
      <header className="hud-top">
        <div className="hud-status">
          <span className="hud-pill">Minggu 2 • Workshop Pengolahan</span>
          <span className="hud-pill subtle">
            Organik: {organicDone}/{organicTarget} • Botol Plastik: {plasticDone}/{plasticTarget}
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
        <div className="workshop-grid">
          {/* Panel Organik */}
          <div className="workshop-card">
            <img
              src={organicImg}
              alt={
                organicMethod === 'pupuk_kompos'
                  ? 'Hasil olahan pupuk kompos'
                  : 'Hasil olahan pakan unggas'
              }
              className="workshop-photo"
            />
            <span className="badge-pill green">Stasiun Organik Bersih</span>
            <h3>Olah Sisa Organik</h3>
            <p>
              Stok bersih terkumpul: <strong>{gameState.cleanRecyclables.organic}</strong>{' '}
              item. Pilih metode pengolahan lalu proses hingga target tercapai.
            </p>

            <div className="method-selector">
              <button
                type="button"
                className={`method-btn ${organicMethod === 'pupuk_kompos' ? 'active' : ''}`}
                onClick={() => setOrganicMethod('pupuk_kompos')}
              >
                Pupuk Kompos
              </button>
              <button
                type="button"
                className={`method-btn ${organicMethod === 'pakan_unggas' ? 'active' : ''}`}
                onClick={() => setOrganicMethod('pakan_unggas')}
              >
                Pakan Unggas
              </button>
            </div>

            <div className="progress-bar-wrap">
              <div
                className="progress-bar-fill green"
                style={{ width: `${Math.min(100, (organicDone / organicTarget) * 100)}%` }}
              />
            </div>

            <button
              type="button"
              className="btn-primary"
              disabled={organicDone >= organicTarget}
              onClick={handleProcessOrganic}
            >
              {organicDone >= organicTarget
                ? 'Target Organik Selesai ✓'
                : `Proses 1 Batch Organik (${organicDone}/${organicTarget})`}
            </button>
          </div>

          {/* Panel Botol Plastik */}
          <div className="workshop-card">
            <img
              src={SCENE_BACKGROUNDS.product_bottle_pot}
              alt="Hasil olahan botol plastik menjadi pot tanaman"
              className="workshop-photo"
            />
            <span className="badge-pill blue">Stasiun Anorganik / Botol Plastik</span>
            <h3>Olah Botol Plastik Bersih</h3>
            <p>
              Stok bersih terkumpul:{' '}
              <strong>{gameState.cleanRecyclables.plasticBottle}</strong> item. Ubah botol
              bersih menjadi pot tanaman atau kerajinan.
            </p>

            <div className="method-selector">
              <button
                type="button"
                className={`method-btn ${plasticMethod === 'pot_tanaman' ? 'active' : ''}`}
                onClick={() => setPlasticMethod('pot_tanaman')}
              >
                Pot Tanaman
              </button>
              <button
                type="button"
                className={`method-btn ${plasticMethod === 'kerajinan' ? 'active' : ''}`}
                onClick={() => setPlasticMethod('kerajinan')}
              >
                Kerajinan Botol
              </button>
            </div>

            <div className="progress-bar-wrap">
              <div
                className="progress-bar-fill blue"
                style={{ width: `${Math.min(100, (plasticDone / plasticTarget) * 100)}%` }}
              />
            </div>

            <button
              type="button"
              className="btn-primary"
              disabled={plasticDone >= plasticTarget}
              onClick={handleProcessPlastic}
            >
              {plasticDone >= plasticTarget
                ? 'Target Botol Plastik Selesai ✓'
                : `Proses 1 Botol Plastik (${plasticDone}/${plasticTarget})`}
            </button>
          </div>
        </div>

        {allTargetsMet && (
          <div className="workshop-complete-bar">
            <span>
              Semua sampah bersih berhasil diolah menjadi kompos/pakan & pot tanaman!
            </span>
            <button type="button" className="btn-primary" onClick={onCompleteWeek2}>
              Selesaikan Siklus 2 Minggu ▶
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
