import { TRASH_ITEMS } from './trashItems.js';
import { ROOMS } from './rooms.js';

export const MAX_MISTAKES = 3;
export const TOTAL_WEEK1_DAYS = 7;

export const WEEK2_GOALS = {
  organicTarget: 3,
  plasticBottleTarget: 2,
};

export const DAY_SCENARIOS = {
  1: {
    day: 1,
    title: 'Hari 1 — Awal Kebiasaan Baru',
    allowedCategories: ['organik', 'non-organik'],
    itemCount: 4,
    morningDialogs: [
      {
        speaker: 'Kak Raka (Pendamping Kos)',
        text: 'Selamat pagi! Mulai hari ini kita akan membiasakan diri memilah sampah rumah tangga sebelum diangkut petugas kebersihan.',
      },
      {
        speaker: 'Kak Raka (Pendamping Kos)',
        text: 'Ada 4 wadah: Organik (sisa makanan/daun), Non-organik/Daur Ulang (plastik, kertas, kaleng, kaca bersih), Residu (kotor/berminyak/sulit didaur ulang), dan B3/Elektronik.',
      },
      {
        speaker: 'Kak Raka (Pendamping Kos)',
        text: 'Sistem tidak akan menegur langsung saat kamu membuang sampah. Petugas baru mengangkutnya besok pagi, dan laporan dampaknya keluar lusa. Yuk cek seluruh ruangan!',
      },
    ],
  },
  2: {
    day: 2,
    title: 'Hari 2 — Sampah Terkontaminasi Mulai Muncul',
    allowedCategories: ['organik', 'non-organik', 'residu'],
    itemCount: 5,
    morningDialogs: [
      {
        speaker: 'Notifikasi Pagi',
        text: 'Petugas kebersihan baru saja mengangkut kantong sampah Hari ke-1 ke fasilitas sortir. Laporan hasil pengolahannya akan tiba besok pagi!',
      },
      {
        speaker: 'Kak Raka (Pendamping Kos)',
        text: 'Hari ini mulai ada sampah berkategori Residu—seperti bungkus berlapiskan foil, kardus berminyak, styrofoam, atau tisu bekas. Hati-hati membedakannya dari daur ulang bersih, ya!',
      },
    ],
  },
  3: {
    day: 3,
    title: 'Hari 3 — Waspada Limbah B3',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 5,
    morningDialogs: [
      {
        speaker: 'Kak Raka (Pendamping Kos)',
        text: 'Mulai hari ini ada barang elektronik rusak atau bahan berbahaya (B3) seperti baterai bekas dan lampu pecah. Pastikan tidak tercampur dengan sampah biasa!',
      },
    ],
  },
  4: {
    day: 4,
    title: 'Hari 4 — Rutinitas Tengah Minggu',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 5,
    morningDialogs: [],
  },
  5: {
    day: 5,
    title: 'Hari 5 — Menjaga Konsistensi',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 6,
    morningDialogs: [],
  },
  6: {
    day: 6,
    title: 'Hari 6 — Akhir Pekan Padat',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 6,
    morningDialogs: [],
  },
  7: {
    day: 7,
    title: 'Hari 7 — Hari Terakhir Minggu Pertama',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 6,
    morningDialogs: [
      {
        speaker: 'Kak Raka (Pendamping Kos)',
        text: 'Ini hari terakhir pemilahan Minggu ke-1. Jika kondisi lingkungan tetap aman, minggu depan kita akan mengolah sampah bersih yang sudah terkumpul!',
      },
    ],
  },
};

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Menghasilkan daftar sampah untuk hari tertentu beserta penempatan ruang dan slot (%).
 */
export function generateDailySpawns(day) {
  const config = DAY_SCENARIOS[day] || DAY_SCENARIOS[7];
  const pool = TRASH_ITEMS.filter((item) =>
    config.allowedCategories.includes(item.category)
  );

  // Prioritaskan agar kategori baru yang muncul di Hari 2 (residu) dan Hari 3 (b3)
  // minimal muncul 1 kali pada hari perkenalannya.
  const selected = [];
  if (day === 2) {
    const residuPool = shuffleArray(pool.filter((i) => i.category === 'residu'));
    if (residuPool.length > 0) selected.push(residuPool[0]);
  } else if (day === 3) {
    const b3Pool = shuffleArray(pool.filter((i) => i.category === 'b3'));
    if (b3Pool.length > 0) selected.push(b3Pool[0]);
  }

  const remainingPool = shuffleArray(
    pool.filter((item) => !selected.some((s) => s.id === item.id))
  );

  while (selected.length < config.itemCount && remainingPool.length > 0) {
    selected.push(remainingPool.pop());
  }

  // Lacak slot yang sudah terpakai per ruangan agar item tidak bertumpuk.
  const usedSlotsByRoom = Object.fromEntries(ROOMS.map((r) => [r.id, new Set()]));

  return selected.map((item, idx) => {
    const preferred =
      item.preferredRooms?.length > 0
        ? item.preferredRooms
        : ROOMS.map((r) => r.id);

    const candidateRooms = shuffleArray(preferred);
    let chosenRoom = ROOMS[idx % ROOMS.length];
    let chosenSlot = chosenRoom.slots[0];

    for (const roomId of [...candidateRooms, ...ROOMS.map((r) => r.id)]) {
      const room = ROOMS.find((r) => r.id === roomId);
      if (!room) continue;
      const freeSlots = room.slots.filter(
        (slot) => !usedSlotsByRoom[room.id].has(slot.id)
      );
      if (freeSlots.length > 0) {
        chosenRoom = room;
        chosenSlot = freeSlots[Math.floor(Math.random() * freeSlots.length)];
        usedSlotsByRoom[room.id].add(chosenSlot.id);
        break;
      }
    }

    return {
      spawnId: `day${day}-${item.id}-${idx}`,
      itemId: item.id,
      roomId: chosenRoom.id,
      top: chosenSlot.top,
      left: chosenSlot.left,
      sizePct: chosenSlot.sizePct,
    };
  });
}
