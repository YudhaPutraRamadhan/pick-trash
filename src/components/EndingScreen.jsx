import { useState } from 'react';
import { SCENE_BACKGROUNDS } from '../data/rooms.js';
import { buildAnalyticsPayload, downloadJsonLog } from '../utils/storage.js';

export default function EndingScreen({ gameState, onRestart, onReturnMenu }) {
  const [copied, setCopied] = useState(false);
  const isWin = gameState.phase === 'win_ending';

  const bgUrl = isWin
    ? SCENE_BACKGROUNDS.report_positive
    : SCENE_BACKGROUNDS.bad_ending;

  const payload = buildAnalyticsPayload(gameState);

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
      // Fallback jika clipboard API diblokir
      window.prompt('Salin JSON Log Hasil berikut:', jsonText);
    }
  };

  return (
    <div
      className="scene-layer"
      style={{ backgroundImage: `url(${bgUrl})` }}
    >
      <div className="ending-scrim" />
      <div className="ending-card">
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
            ? 'Selama dua minggu, kamu berhasil menjaga pemilahan dari rumah tanpa melampaui batas kontaminasi serta mengolah sampah bersih menjadi pupuk/pakan dan pot tanaman.'
            : `Akumulasi kesalahan pemilahan mencapai ${gameState.totalMistakes} dari batas maksimal ${gameState.maxMistakes}. Kontaminasi di fasilitas sortir membuat pengolahan gagal dan memicu pencemaran lingkungan ke TPA.`}
        </p>

        <div className="ending-stats">
          <div className="stat-box">
            <span>Durasi Bermain</span>
            <strong>{payload.durationSeconds} detik</strong>
          </div>
          <div className="stat-box">
            <span>Total Kesalahan</span>
            <strong>
              {gameState.totalMistakes} / {gameState.maxMistakes}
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
