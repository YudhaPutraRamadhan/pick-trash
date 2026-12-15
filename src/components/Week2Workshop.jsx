import { useState } from 'react';
import { SCENE_BACKGROUNDS } from '../data/rooms.js';
import { WEEK2_GOALS } from '../data/scenarios.js';

const WEEK2_INTRO_DIALOGS = [
  {
    speaker: 'Raka (Teman Sekontrakan)',
    text: 'Mantap! Minggu pertama udah kita lewatin tanpa bikin pencemaran parah di tempat sortir. Petugas bahkan ngirim balik bahan bersih yang siap kita olah sendiri.',
  },
  {
    speaker: 'Raka (Teman Sekontrakan)',
    text: 'Minggu ke-2 ini giliran kita mempraktikkan pengolahan sampah terpilah: sisa organik bersih jadi kompos atau pakan unggas, dan botol plastik bersih jadi pot tanaman atau wadah tanam.',
  },
];

export default function Week2Workshop({
  gameState,
  onUpdateWeek2,
  onCompleteWeek2,
  onOpenSave,
  onReturnMenu,
}) {
  const [introIdx, setIntroIdx] = useState(
    gameState.week2?.introDone ? WEEK2_INTRO_DIALOGS.length : 0
  );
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

  if (introIdx < WEEK2_INTRO_DIALOGS.length) {
    const dialog = WEEK2_INTRO_DIALOGS[introIdx];
    return (
      <div
        className="scene-layer"
        style={{ backgroundImage: `url(./assets/bg/living-room.jpg)` }}
      >
        <div className="scene-top-badge">Minggu ke-2 • Fase Pengolahan Sampah Bersih</div>
        <div className="vn-dialogue-container">
          <div className="vn-dialogue-box">
            <div className="vn-dialogue-header">
              <span className="vn-speaker">{dialog.speaker}</span>
              <span className="vn-step">
                {introIdx + 1} / {WEEK2_INTRO_DIALOGS.length}
              </span>
            </div>
            <p className="vn-text">{dialog.text}</p>
            <div className="vn-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  const next = introIdx + 1;
                  setIntroIdx(next);
                  if (next >= WEEK2_INTRO_DIALOGS.length) {
                    onUpdateWeek2({ introDone: true });
                  }
                }}
              >
                Lanjut ▶
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
      plasticMethod === 'pot_tanaman' ? 'Pot Tanaman Gantung' : 'Wadah Tanam Vertikal';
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
            <span className="badge-pill green">Stasiun Organik Bersih</span>
            <h3>Olah Sisa Organik</h3>
            <p>
              Stok bersih terkumpul: <strong>{gameState.cleanRecyclables.organic}</strong>{' '}
              item. Pilih metode pengolahan lalu klik proses hingga target tercapai.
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
            <span className="badge-pill blue">Stasiun Daur Ulang Plastik</span>
            <h3>Olah Botol Plastik Bersih</h3>
            <p>
              Stok bersih terkumpul:{' '}
              <strong>{gameState.cleanRecyclables.plasticBottle}</strong> item. Ubah botol
              bersih menjadi produk guna ulang.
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
                className={`method-btn ${plasticMethod === 'vertikultur' ? 'active' : ''}`}
                onClick={() => setPlasticMethod('vertikultur')}
              >
                Wadah Vertikultur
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
