import { TRASH_ITEMS } from './trashItems.js';
import { ROOMS } from './rooms.js';

export const MAX_MISTAKES = 3;
export const TOTAL_WEEK1_DAYS = 7;

export const WEEK2_GOALS = {
  organicTarget: 3,
  plasticBottleTarget: 2,
};

export const PROLOGUE_SCENES = [
  {
    bg: 'perumahan',
    speaker: 'Monolog',
    text: 'Pagi di komplek ini selalu dimulai dengan suara pagar besi yang berderit dan bau kopi hangat dari dapur tetangga. Di balik deretan atap yang rapi ini, aku dan Raka menumpang hidup di sebuah kontrakan kecil sambil mengejar sisa-sisa semester.',
  },
  {
    bg: 'perumahan',
    speaker: 'Monolog',
    text: 'Namun belakangan, sudut-sudut jalan mulai kehilangan tenangnya. Kantong plastik hitam menumpuk terlalu lama di depan pagar, meninggalkan bau asam yang diam-diam mengingatkan bahwa apa yang kita buang tak pernah benar-benar hilang.',
  },
  {
    bg: 'outer_house',
    speaker: 'Monolog',
    text: 'Kemarin sore, empat wadah berbeda warna diletakkan di teras depan. Mulai pagi ini, setiap sisa yang keluar dari rumah ini punya jalannya masing-masing—dan akulah yang menentukan ke mana mereka berakhir.',
  },
];

export const DAY_SCENARIOS = {
  1: {
    day: 1,
    title: 'Hari 1 — Awal Kebiasaan Baru',
    allowedCategories: ['organik', 'non-organik'],
    itemCount: 4,
    morningDialogs: [
      {
        bg: 'living_room',
        speaker: 'Raka (Teman Sekontrakan)',
        text: 'Pagi! Eh, inget nggak kemarin Pak RT ngirim 4 tong sampah warna-warni buat kontrakan kita? Biar nggak numpuk kayak minggu lalu, mulai hari ini kita pilah bareng yuk.',
      },
      {
        bg: 'living_room',
        speaker: 'Raka (Teman Sekontrakan)',
        text: 'Simpelnya sih ada Organik buat sisa makanan atau daun, Non-organik buat plastik, kertas, kaleng, dan kaca yang masih bersih, Residu buat yang kotor/berminyak, sama B3 khusus baterai atau barang elektronik rusak.',
      },
      {
        bg: 'living_room',
        speaker: 'Raka (Teman Sekontrakan)',
        text: 'Tenang aja, nggak ada yang ngawasin langsung pas kita buang. Tapi sampah hari ini baru diangkut petugas besok pagi, dan kabar dari mereka biasanya baru masuk lusa pagi. Aku berangkat kuliah dulu ya, tolong sekalian cek ruangan!',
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
        bg: 'outer_house',
        speaker: 'Petugas Kebersihan',
        text: 'Pagi! Kantong sampah kemarin sudah saya angkut ke fasilitas sortir ya. Nanti hasilnya baru ketahuan besok pagi setelah dicek tim pengolahan.',
      },
      {
        bg: 'living_room',
        speaker: 'Raka (Teman Sekontrakan)',
        text: 'Eh, semalam aku habis pesan makan sama jajan, kayaknya masih ada bekas bungkus foil, kotak berminyak, atau tisu bekas di dalam. Hati-hati ketuker sama yang daur ulang bersih ya, soalnya itu masuknya Residu.',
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
        bg: 'living_room',
        speaker: 'Raka (Teman Sekontrakan)',
        text: 'Btw, tadi aku nemu baterai habis, kabel rusak, sama lampu yang sempat pecah kemarin. Jangan sampai kecampur ke kantong biasa ya, langsung masukin ke wadah B3 aja biar aman.',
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
        bg: 'living_room',
        speaker: 'Raka (Teman Sekontrakan)',
        text: 'Hari ketujuh nih! Kalau minggu ini aman dan nggak bikin masalah di tempat sortir, minggu depan kita olah bareng sampah organik sama botol plastik bersih yang udah kekumpul.',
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
