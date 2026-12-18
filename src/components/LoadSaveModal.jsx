import { useState } from 'react';
import {
  AUTO_SAVE_SLOT,
  deleteSaveSlot,
  listAllSaves,
  saveGameToSlot,
} from '../utils/storage.js';

function formatTimestamp(iso) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export default function LoadSaveModal({
  mode = 'load',
  currentGameState,
  onLoadState,
  onClose,
}) {
  const [, setRefreshKey] = useState(0);
  const [feedback, setFeedback] = useState('');
  const saves = listAllSaves();

  const handleSave = (slotId) => {
    const res = saveGameToSlot(slotId, currentGameState);
    if (res.ok) {
      setFeedback(`Progres berhasil disimpan ke ${slotId.toUpperCase()}.`);
      setRefreshKey((k) => k + 1);
    } else {
      setFeedback(res.error || 'Gagal menyimpan progres.');
    }
  };

  const handleDelete = (slotId) => {
    deleteSaveSlot(slotId);
    setFeedback('Slot simpanan dihapus.');
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-panel save-modal">
        <div className="modal-header">
          <h2>{mode === 'save' ? 'Simpan Progres' : 'Muat Progres (Load Game)'}</h2>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Tutup">
            ✕
          </button>
        </div>

        {feedback && <div className="save-feedback">{feedback}</div>}

        <div className="save-slots-list">
          {saves.map((slot) => {
            const isAuto = slot.slotId === AUTO_SAVE_SLOT;
            if (mode === 'save' && isAuto) return null;

            return (
              <div key={slot.slotId} className="save-slot-row">
                <div className="save-slot-info">
                  <strong>{slot.label}</strong>
                  {slot.data ? (
                    <span className="save-meta">
                      Minggu {slot.data.meta.currentWeek} • Hari {slot.data.meta.currentDay} •
                      Kesalahan Terlapor{' '}
                      {slot.data.meta.reportedMistakesCount ?? 0}/
                      {slot.data.meta.maxMistakes} •{' '}
                      {formatTimestamp(slot.data.savedAt)}
                    </span>
                  ) : (
                    <span className="save-meta empty">Slot kosong</span>
                  )}
                </div>

                <div className="save-slot-actions">
                  {mode === 'load' ? (
                    <button
                      type="button"
                      className="btn-small btn-primary"
                      disabled={!slot.data}
                      onClick={() => slot.data && onLoadState(slot.data.gameState)}
                    >
                      Muat
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-small btn-primary"
                      onClick={() => handleSave(slot.slotId)}
                    >
                      Simpan di Sini
                    </button>
                  )}

                  {slot.data && (
                    <button
                      type="button"
                      className="btn-small btn-danger-outline"
                      onClick={() => handleDelete(slot.slotId)}
                    >
                      Hapus
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
