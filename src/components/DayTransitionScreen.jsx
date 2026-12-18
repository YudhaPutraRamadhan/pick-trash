import { SCENE_BACKGROUNDS } from '../data/rooms.js';
import { TOTAL_WEEK1_DAYS } from '../data/scenarios.js';

export default function DayTransitionScreen({
  currentDay,
  sortedCount,
  onContinueNextDay,
  onReturnMenu,
}) {
  const isFinalDay = currentDay >= TOTAL_WEEK1_DAYS;
  const nextLabel = isFinalDay
    ? 'Lanjut ke Evaluasi Akhir Minggu 1 ▶'
    : `Lanjut ke Hari ke-${currentDay + 1} ▶`;

  return (
    <div
      className="scene-layer day-transition-screen"
      style={{ backgroundImage: `url(${SCENE_BACKGROUNDS.blank_screen})` }}
    >
      <div className="day-transition-card">
        <span className="badge-pill green">Progres Tersimpan Otomatis</span>
        <h1>Hari ke-{currentDay} Selesai</h1>
        <p>
          Sebanyak <strong>{sortedCount}</strong> item sampah hari ini telah
          dimasukkan ke wadah pemilahan dan siap diangkut petugas kebersihan.
        </p>

        <div className="day-transition-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={onContinueNextDay}
          >
            {nextLabel}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={onReturnMenu}
          >
            Kembali ke Main Menu
          </button>
        </div>
      </div>
    </div>
  );
}
