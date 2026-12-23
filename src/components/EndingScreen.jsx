import { useState } from 'react';
import { SCENE_BACKGROUNDS } from '../data/rooms.js';
import { getEvaluatedMistakesForEnding } from '../utils/gameEngine.js';
import { buildAnalyticsPayload, downloadJsonLog } from '../utils/storage.js';

export default function EndingScreen({
  gameState,
  onRestart,
  onReplayWeek2,
  onReturnMenu,
}) {
  const [copied, setCopied] = useState(false);
  const isWin = gameState.phase === 'win_ending';

  const bgUrl = isWin
    ? SCENE_BACKGROUNDS.good_ending
    : SCENE_BACKGROUNDS.bad_ending;

  const payload = buildAnalyticsPayload(gameState);

  const isPoultry = gameState.week2?.organicMethod === 'pakan_unggas';
  const organicMethodLabel = isPoultry ? 'Pakan Unggas' : 'Pupuk Kompos';
  const organicImg = isPoultry
    ? SCENE_BACKGROUNDS.product_poultry_feed
    : SCENE_BACKGROUNDS.product_compost;

  const evaluatedMistakes = isWin ? [] : getEvaluatedMistakesForEnding(gameState);
  const shownMistakeCount = isWin
    ? gameState.totalMistakes
    : gameState.reportedMistakesCount || evaluatedMistakes.length;

  const handleDownload = () => {
    downloadJsonLog(gameState);
  };

  const handleCopyCode = async () => {
    const jsonText = JSON.stringify(payload);
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Salin JSON Log Hasil berikut:', jsonText);
    }
  };

  return (
    <div
      className="scene-layer"
      style={{ backgroundImage: `url(${bgUrl})` }}
    >
      <div className="ending-scrim" />
      <div className={`ending-card ${isWin ? 'win-card' : 'lose-card'}`}>
        <span className={`ending-badge ${isWin ? 'win' : 'lose'}`}>
          {isWin ? 'GOOD ENDING • SIKLUS BERHASIL' : 'BAD ENDING • BERITA PENCEMARAN'}
        </span>

        <h1>
          {isWin
            ? 'Lingkungan Terjaga, Sampah Bernilai Guna!'
            : 'Krisis Kontaminasi & Pencemaran B3'}
        </h1>

        <p className="ending-desc">
          {isWin
            ? 'Selama dua minggu, lingkungan rumah dan sekitar tetap bersih dan hijau tanpa melampaui batas kontaminasi. Sampah bersih berhasil diolah menjadi produk ramah lingkungan.'
            : `Akumulasi kesalahan pemilahan yang terlapor mencapai batas maksimal (${shownMistakeCount} / ${gameState.maxMistakes}). Kontaminasi berulang membuat fasilitas sortir gagal mengolah muatan dan memicu pencemaran B3/lingkungan.`}
        </p>

        {isWin && (
          <div className="ending-products">
            <div className="product-chip green with-photo">
              <img src={organicImg} alt={organicMethodLabel} />
              <div>
                <span className="product-label">Produk Olahan Organik</span>
                <strong>{organicMethodLabel}</strong>
              </div>
            </div>
            <div className="product-chip blue with-photo">
              <img
                src={SCENE_BACKGROUNDS.product_bottle_pot}
                alt="Pot Tanaman"
              />
              <div>
                <span className="product-label">Produk Olahan Botol Plastik</span>
                <strong>Pot Tanaman</strong>
              </div>
            </div>
          </div>
        )}

        {!isWin && (
          <div className="ending-mistakes-box">
            <div className="ending-mistakes-head">
              <strong>Rincian Kesalahan & Dampak Kontaminasi</strong>
              <span>{evaluatedMistakes.length} Catatan</span>
            </div>
            {evaluatedMistakes.length === 0 ? (
              <p className="ending-mistakes-empty">
                Simulasi pencemaran dipicu langsung melalui mode pengujian (belum ada
                catatan item salah yang terevaluasi).
              </p>
            ) : (
              <div className="ending-mistakes-list">
                {evaluatedMistakes.map((m, idx) => (
                  <div key={`${m.day}-${m.itemId}-${idx}`} className="mistake-card compact">
                    <div className="mistake-card-head">
                      <strong>
                        Hari {m.day} • {m.itemName}
                      </strong>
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
        )}

        <div className="ending-stats">
          <div className="stat-box">
            <span>Durasi Bermain</span>
            <strong>{payload.durationSeconds} detik</strong>
          </div>
          <div className="stat-box">
            <span>{isWin ? 'Total Kesalahan' : 'Kesalahan Terlapor'}</span>
            <strong>
              {shownMistakeCount} / {gameState.maxMistakes}
            </strong>
          </div>
          <div className="stat-box">
            <span>Capai Hari</span>
            <strong>
              Minggu {gameState.currentWeek} • Hari {gameState.currentDay}
            </strong>
          </div>
        </div>

        <div className="ending-export-row">
          <button type="button" className="btn-primary" onClick={handleDownload}>
            Download Log Hasil (.json)
          </button>
          <button type="button" className="btn-secondary" onClick={handleCopyCode}>
            {copied ? 'Kode Hasil Tersalin ✓' : 'Salin Kode Hasil'}
          </button>
        </div>

        <div className="ending-nav-row">
          {isWin && onReplayWeek2 && (
            <button type="button" className="btn-hud" onClick={onReplayWeek2}>
              Coba Rute Organik Lain (Minggu 2)
            </button>
          )}
          <button type="button" className="btn-hud" onClick={onRestart}>
            Main Lagi (New Game)
          </button>
          <button type="button" className="btn-hud" onClick={onReturnMenu}>
            Kembali ke Menu Utama
          </button>
        </div>
      </div>
    </div>
  );
}
