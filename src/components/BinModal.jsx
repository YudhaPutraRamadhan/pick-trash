import { useEffect } from 'react';
import { TRASH_CATEGORIES } from '../data/trashItems.js';

const BIN_ORDER = ['organik', 'non-organik', 'residu', 'b3'];

export default function BinModal({ item, onChooseBin, onCancel }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [item, onCancel]);

  if (!item) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-panel bin-modal">
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">Pilih Wadah Pemilahan</span>
            <h2>{item.name}</h2>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={onCancel}
            aria-label="Batal"
          >
            ✕
          </button>
        </div>

        <div className="bin-modal-preview">
          <img src={item.image} alt={item.name} />
          <p>
            Masukkan item ini ke salah satu dari 4 wadah berikut. Pilihanmu akan
            langsung dicatat tanpa penilaian instan.
          </p>
        </div>

        <div className="bin-grid">
          {BIN_ORDER.map((catId) => {
            const cat = TRASH_CATEGORIES[catId];
            return (
              <button
                key={cat.id}
                type="button"
                className="bin-option-btn"
                style={{ '--bin-accent': cat.color }}
                onClick={() => onChooseBin(cat.id)}
              >
                <span className="bin-dot" />
                <div className="bin-text">
                  <strong>{cat.label}</strong>
                  <span>{cat.shortDesc}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
