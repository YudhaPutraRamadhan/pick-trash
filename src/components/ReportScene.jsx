import { SCENE_BACKGROUNDS } from '../data/rooms.js';

export default function ReportScene({ report, currentDay, onContinue }) {
  if (!report) return null;

  const statusImg = report.isClean
    ? SCENE_BACKGROUNDS.report_positive
    : SCENE_BACKGROUNDS.report_negative;

  return (
    <div
      className="scene-layer"
      style={{ backgroundImage: `url(${SCENE_BACKGROUNDS.outer_house})` }}
    >
      <div className="scene-top-badge">
        Laporan Petugas Kebersihan (Depan Rumah) • Pagi Hari{' '}
        {currentDay <= 7 ? `ke-${currentDay}` : 'Akhir Minggu 1'}
      </div>

      <div className="report-overlay">
        <div className="report-card">
          <div className="report-visual">
            <img
              src={statusImg}
              alt={
                report.isClean
                  ? 'Cutscene petugas TPA bekerja lancar tanpa kendala'
                  : 'Cutscene petugas TPA kesulitan menyortir ulang'
              }
            />
            <span className="report-visual-caption">
              {report.isClean
                ? 'Cutscene Petugas TPA: Bekerja Lancar'
                : 'Cutscene Petugas TPA: Kewalahan Menyortir Ulang'}
            </span>
            <span
              className={`report-status-pill ${report.isClean ? 'clean' : 'dirty'}`}
            >
              {report.isClean ? 'Laporan Positif' : 'Laporan Negatif'}
            </span>
          </div>

          <div className="report-content">
            <h2>{report.headline}</h2>
            <p className="report-summary">{report.summary}</p>

            {!report.isClean && (
              <div className="report-mistakes-list">
                {report.mistakes.map((m, idx) => (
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

            <div className="report-footer">
              <button type="button" className="btn-primary" onClick={onContinue}>
                Mengerti, Lanjutkan ▶
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
