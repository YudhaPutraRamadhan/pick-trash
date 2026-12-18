import { useEffect } from 'react';
import { ROOMS, ROOMS_BY_ID } from '../data/rooms.js';
import { TRASH_BY_ID } from '../data/trashItems.js';

export default function RoomExplorer({
  currentWeek,
  currentDay,
  currentRoomId,
  spawns,
  disableKeyboard = false,
  onChangeRoom,
  onSelectSpawn,
  onFinishDay,
  onOpenSave,
  onReturnMenu,
}) {
  const activeRoom = ROOMS_BY_ID[currentRoomId] || ROOMS[0];
  const roomSpawns = spawns.filter((s) => s.roomId === activeRoom.id);
  const totalRemaining = spawns.length;

  // Kontrol Keyboard untuk navigasi antar-ruangan sesuai GDD UCP 2
  useEffect(() => {
    if (disableKeyboard) return undefined;

    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }
      const currentIdx = ROOMS.findIndex((r) => r.id === activeRoom.id);

      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        const nextRoom = ROOMS[(currentIdx + 1) % ROOMS.length];
        onChangeRoom(nextRoom.id);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        const prevRoom = ROOMS[(currentIdx - 1 + ROOMS.length) % ROOMS.length];
        onChangeRoom(prevRoom.id);
      } else if (/^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < ROOMS.length) {
          e.preventDefault();
          onChangeRoom(ROOMS[idx].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRoom.id, disableKeyboard, onChangeRoom]);

  return (
    <div
      className="scene-layer"
      style={{ backgroundImage: `url(${activeRoom.image})` }}
    >
      {/* Top HUD */}
      <header className="hud-top">
        <div className="hud-status">
          <span className="hud-pill">
            Minggu {currentWeek} • Hari {currentDay}
          </span>
          <span className="hud-pill subtle">
            Sisa Sampah: <strong>{totalRemaining}</strong>
          </span>
        </div>

        <nav className="room-nav" aria-label="Navigasi Ruangan">
          {ROOMS.map((room, index) => {
            const count = spawns.filter((s) => s.roomId === room.id).length;
            const isActive = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                className={`room-tab ${isActive ? 'active' : ''}`}
                onClick={() => onChangeRoom(room.id)}
                title={`Pindah ke ${room.name} (Tombol ${index + 1})`}
              >
                <span className="room-key">{index + 1}</span>
                {room.name}
                {count > 0 && <span className="room-badge">{count}</span>}
              </button>
            );
          })}
        </nav>

        <div className="hud-utility">
          <button type="button" className="btn-hud" onClick={onOpenSave}>
            Simpan
          </button>
          <button type="button" className="btn-hud" onClick={onReturnMenu}>
            Menu
          </button>
        </div>
      </header>

      {/* Trash items in current room (percentage-positioned inside 16:9 stage) */}
      <div className="room-items-layer">
        {roomSpawns.map((spawn) => {
          const item = TRASH_BY_ID[spawn.itemId];
          if (!item) return null;

          return (
            <button
              key={spawn.spawnId}
              type="button"
              className="trash-item-btn"
              style={{
                top: `${spawn.top}%`,
                left: `${spawn.left}%`,
                width: `${spawn.sizePct}%`,
              }}
              onClick={() => onSelectSpawn(spawn)}
              aria-label={item.name}
            >
              <img
                src={item.image}
                alt={item.name}
                className="trash-item-img"
                draggable={false}
              />
              <span className="trash-tooltip">{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Prompt bawah: status selesai hari atau hint navigasi */}
      <div className="bottom-bar-prompt">
        {totalRemaining === 0 ? (
          <div className="day-complete-banner">
            <span>
              Semua sampah Hari ke-{currentDay} sudah dimasukkan ke wadah! Kantong
              akan diangkut petugas besok pagi.
            </span>
            <button type="button" className="btn-primary" onClick={onFinishDay}>
              Akhiri Hari ke-{currentDay} ▶
            </button>
          </div>
        ) : roomSpawns.length === 0 ? (
          <div className="room-empty-hint">
            Ruangan <strong>{activeRoom.name}</strong> sudah bersih. Gunakan tombol{' '}
            <kbd>←</kbd>/<kbd>→</kbd>, <kbd>A</kbd>/<kbd>D</kbd>, atau <kbd>1</kbd>–
            <kbd>{ROOMS.length}</kbd> untuk cek ruangan lain!
          </div>
        ) : (
          <div className="keyboard-nav-hint">
            Navigasi Ruangan: <kbd>←</kbd> <kbd>→</kbd> / <kbd>A</kbd> <kbd>D</kbd> /{' '}
            <kbd>1–{ROOMS.length}</kbd> • Klik sampah dengan mouse untuk memilah
          </div>
        )}
      </div>
    </div>
  );
}
