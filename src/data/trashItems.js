export const TRASH_CATEGORIES = {
  organik: {
    id: 'organik',
    label: 'Organik',
    shortDesc: 'Sisa makanan, daun, dan bahan alami mudah terurai',
    color: '#16a34a',
  },
  'non-organik': {
    id: 'non-organik',
    label: 'Anorganik / Daur Ulang',
    shortDesc: 'Plastik, kertas, kardus, kaleng, dan kaca yang bersih',
    color: '#2563eb',
  },
  residu: {
    id: 'residu',
    label: 'Residu',
    shortDesc: 'Sampah terkontaminasi minyak/kotoran atau sulit didaur ulang',
    color: '#64748b',
  },
  b3: {
    id: 'b3',
    label: 'B3 / Elektronik',
    shortDesc: 'Bahan berbahaya dan beracun (baterai, lampu, kabel/elektronik)',
    color: '#dc2626',
  },
};

export const TRASH_ITEMS = [
  // === ORGANIK (9 item) ===
  {
    id: 'apple-core',
    name: 'Sisa Buah Apel',
    category: 'organik',
    image: './assets/sampah/organik/apple-core.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpacts: {
      'non-organik':
        'Cairan dari sisa apel bisa meresap ke kardus di wadah daur ulang. Kardus yang kotor perlu dipisahkan.',
      residu:
        'Sisa apel bisa diolah jadi kompos. Kalau masuk ke wadah residu, sisa apel ikut terbuang.',
      b3: 'Sisa apel bisa membusuk dan mengotori barang elektronik bekas yang harus diperiksa petugas.',
    },
  },
  {
    id: 'banana-peel',
    name: 'Kulit Pisang',
    category: 'organik',
    image: './assets/sampah/organik/banana-peel.png',
    preferredRooms: ['kitchen', 'living_room', 'bedroom'],
    contaminationImpacts: {
      'non-organik':
        'Kulit pisang yang basah bisa mengotori kertas dan kardus yang akan didaur ulang.',
      residu:
        'Kulit pisang ikut terbuang bersama residu, padahal bisa diolah jadi kompos.',
      b3: 'Jika terkena cairan dari baterai yang bocor, kulit pisang tidak aman lagi untuk dijadikan kompos.',
    },
  },
  {
    id: 'broken-eggshell',
    name: 'Cangkang Telur',
    category: 'organik',
    image: './assets/sampah/organik/broken-eggshell.png',
    preferredRooms: ['kitchen'],
    contaminationImpacts: {
      'non-organik':
        'Sisa telur di cangkang bisa menempel pada kertas bersih. Petugas harus memisahkan kertas yang kotor.',
      residu:
        'Cangkang telur ikut terbuang bersama residu, padahal bisa diremukkan dan dicampurkan ke bahan kompos.',
      b3: 'Pecahan cangkang bisa terselip di antara baterai bekas sehingga petugas perlu memilahnya lagi.',
    },
  },
  {
    id: 'chicken-bone',
    name: 'Tulang Ayam Sisa Makan',
    category: 'organik',
    image: './assets/sampah/organik/chicken-bone.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpacts: {
      'non-organik':
        'Lemak yang masih menempel pada tulang bisa mengotori kertas dan kardus di wadah daur ulang.',
      residu:
        'Tulang termasuk sisa makanan. Kalau masuk ke wadah residu, tulang tidak ikut dikumpulkan bersama sampah organik.',
      b3: 'Sisa daging pada tulang bisa membusuk dan mengotori barang elektronik yang harus dipilah petugas.',
    },
  },
  {
    id: 'dry-leaf',
    name: 'Daun Kering',
    category: 'organik',
    image: './assets/sampah/organik/dry-leaf.png',
    preferredRooms: ['outer_house'],
    contaminationImpacts: {
      'non-organik':
        'Daun kering mudah hancur. Serpihannya bisa terselip di antara lembaran kertas yang akan didaur ulang.',
      residu:
        'Daun kering yang ikut terbuang bersama residu sebetulnya bisa menyerap kelebihan air dalam tumpukan kompos.',
      b3: 'Tumpukan daun bisa menutupi baterai kecil di wadah B3 sehingga petugas lebih sulit menemukannya.',
    },
  },
  {
    id: 'leftover-bread',
    name: 'Sisa Roti',
    category: 'organik',
    image: './assets/sampah/organik/leftover-bread.png',
    preferredRooms: ['kitchen', 'bedroom', 'living_room'],
    contaminationImpacts: {
      'non-organik':
        'Remah roti bisa masuk ke botol dan kaleng kosong. Petugas perlu membersihkannya lagi sebelum didaur ulang.',
      residu:
        'Sisa roti bisa membusuk di wadah residu dan mengundang lalat sebelum sampah diangkut.',
      b3: 'Remah roti bisa terselip di sela barang elektronik bekas. Petugas perlu membersihkannya sebelum memilah komponen.',
    },
  },
  {
    id: 'orange-peel',
    name: 'Kulit Jeruk',
    category: 'organik',
    image: './assets/sampah/organik/orange-peel.png',
    preferredRooms: ['living_room', 'kitchen', 'bedroom'],
    contaminationImpacts: {
      'non-organik':
        'Saat tertekan, kulit jeruk bisa meninggalkan noda pada kertas yang akan didaur ulang.',
      residu:
        'Kulit jeruk masih bisa dijadikan kompos. Di wadah residu, kulit jeruk ikut terbuang tanpa diolah.',
      b3: 'Jika serpihan lampu menempel pada kulit jeruk di wadah B3, kulit itu tidak aman untuk dijadikan kompos.',
    },
  },
  {
    id: 'used-tea-bag',
    name: 'Kantong Teh Celup Bekas',
    category: 'organik',
    image: './assets/sampah/organik/used-tea-bag.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpacts: {
      'non-organik':
        'Air yang menetes dari kantong teh bekas bisa membasahi dan menodai kertas di wadah daur ulang.',
      residu:
        'Ampas teh bisa dijadikan kompos. Membuang seluruh kantong ke residu membuat ampasnya ikut terbuang.',
      b3: 'Air teh bisa menetes ke barang elektronik bekas sehingga petugas harus memisahkan barang yang basah.',
    },
  },
  {
    id: 'vegetable-scrap',
    name: 'Potongan Sisa Sayur',
    category: 'organik',
    image: './assets/sampah/organik/vegetable-scrap.png',
    preferredRooms: ['kitchen'],
    contaminationImpacts: {
      'non-organik':
        'Sisa sayur yang basah bisa menempel pada kardus. Petugas perlu membersihkan kardus sebelum mendaur ulangnya.',
      residu:
        'Kalau potongan sayur ikut terbuang bersama residu, bahan untuk membuat kompos jadi berkurang.',
      b3: 'Sisa sayur bisa terkena cairan dari baterai bocor. Sayur yang tercemar tidak aman untuk kompos atau pakan ayam.',
    },
  },

  // === NON-ORGANIK / DAUR ULANG BERSIH (10 item) ===
  {
    id: 'cardboard-box',
    name: 'Kardus Bekas Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/cardboard-box.png',
    preferredRooms: ['living_room', 'outer_house'],
    contaminationImpacts: {
      organik:
        'Kardus bersih bisa menyerap air dan minyak dari sisa makanan sehingga lebih sulit didaur ulang menjadi kertas baru.',
      residu:
        'Kardus bersih bisa diolah jadi kardus baru. Di wadah residu, serat kertasnya ikut terbuang.',
      b3: 'Kardus bisa menutupi baterai atau lampu pecah di wadah B3. Petugas jadi sulit melihat benda di bawahnya.',
    },
  },
  {
    id: 'crumpled-paper',
    name: 'Kertas HVS Bekas',
    category: 'non-organik',
    image: './assets/sampah/non-organik/crumpled-paper.png',
    preferredRooms: ['bedroom', 'living_room'],
    contaminationImpacts: {
      organik:
        'Kertas HVS yang tercampur sisa makanan bisa basah dan kotor sehingga lebih sulit didaur ulang.',
      residu:
        'Meski kusut, kertas HVS masih bisa didaur ulang. Di wadah residu, kertas ini ikut terbuang.',
      b3: 'Jika kertas HVS menyerap cairan dari baterai bocor, petugas harus memisahkannya dari kertas yang akan didaur ulang.',
    },
  },
  {
    id: 'crushed-can',
    name: 'Kaleng Minuman Remuk',
    category: 'non-organik',
    image: './assets/sampah/non-organik/crushed-can.png',
    preferredRooms: ['living_room', 'bedroom', 'kitchen'],
    contaminationImpacts: {
      organik:
        'Kaleng tidak terurai menjadi kompos. Tepi kaleng yang remuk juga bisa melukai petugas saat memilah sisa makanan.',
      residu:
        'Kaleng yang penyok masih bisa dilebur untuk membuat kaleng baru. Di wadah residu, logamnya ikut terbuang.',
      b3: 'Kaleng minuman yang penyok tetap bisa didaur ulang seperti kaleng biasa. Petugas harus memisahkannya dari sampah B3.',
    },
  },
  {
    id: 'empty-bottle',
    name: 'Botol Plastik Kosong Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-bottle.png',
    preferredRooms: ['living_room', 'bedroom', 'kitchen'],
    isPlasticBottle: true,
    contaminationImpacts: {
      organik:
        'Botol plastik tidak terurai menjadi kompos. Petugas harus mengeluarkannya sebelum mengolah sisa makanan.',
      residu:
        'Botol bersih ini ikut terbuang bersama residu, padahal bisa dipakai lagi sebagai pot tanaman.',
      b3: 'Jika terkena cairan dari baterai bocor, botol yang tadinya bersih tidak aman lagi dipakai sebagai pot tanaman.',
    },
  },
  {
    id: 'empty-glass-bottle-horizontal',
    name: 'Botol Kaca Kosong (Rebah)',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-glass-bottle-horizontal.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpacts: {
      organik:
        'Jika botol pecah di antara sisa makanan, serpihan kaca bisa tertinggal di kompos dan melukai penggunanya.',
      residu:
        'Botol kaca ini masih utuh. Kalau masuk ke wadah residu, botol ikut terbuang dan tidak didaur ulang.',
      b3: 'Botol kaca utuh dan lampu pecah perlu diproses terpisah. Jika tercampur, petugas harus memilahnya lagi.',
    },
  },
  {
    id: 'empty-glass-bottle',
    name: 'Botol Kaca Kosong',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-glass-bottle.png',
    preferredRooms: ['kitchen', 'bedroom', 'living_room'],
    contaminationImpacts: {
      organik:
        'Kaca tidak terurai bersama sisa makanan. Petugas harus mengambil botol sebelum bahan kompos dicacah.',
      residu:
        'Kaca dari botol ini bisa dilebur untuk membuat botol baru. Di wadah residu, kaca itu ikut terbuang.',
      b3: 'Jika botol pecah di wadah B3, serpihan kaca bisa melukai petugas saat mereka mengambil baterai atau kabel bekas.',
    },
  },
  {
    id: 'empty-milk-jug',
    name: 'Jerigen Plastik Susu Kosong',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-milk-jug.png',
    preferredRooms: ['kitchen'],
    isPlasticBottle: true,
    contaminationImpacts: {
      organik:
        'Jerigen plastik tidak bisa menjadi kompos. Sisa makanan yang masuk ke dalamnya juga membuat jerigen sulit dibersihkan.',
      residu:
        'Jika jerigen ikut terbuang bersama residu, plastiknya tidak bisa dimanfaatkan untuk membuat wadah baru.',
      b3: 'Baterai kecil bisa masuk ke dalam jerigen kosong dan luput dari pemeriksaan petugas saat memilah sampah B3.',
    },
  },
  {
    id: 'metallic-tube',
    name: 'Tube Aluminium Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/metallic-tube.png',
    preferredRooms: ['bathroom', 'bedroom'],
    contaminationImpacts: {
      organik:
        'Aluminium tidak terurai menjadi kompos. Petugas harus memisahkan kemasan ini dari sisa makanan.',
      residu:
        'Aluminium pada kemasan bersih ini masih bisa dilebur. Kalau masuk ke wadah residu, logamnya ikut terbuang.',
      b3: 'Kemasan aluminium ini masih bisa didaur ulang. Petugas harus memisahkannya dulu dari sampah B3.',
    },
  },
  {
    id: 'old-magazines',
    name: 'Tumpukan Majalah Lama',
    category: 'non-organik',
    image: './assets/sampah/non-organik/old-magazines.png',
    preferredRooms: ['living_room', 'bedroom'],
    contaminationImpacts: {
      organik:
        'Halaman majalah yang mengilap sulit terurai dalam kompos. Petugas perlu memisahkannya dari sisa makanan.',
      residu:
        'Kertas majalah lama bisa diolah menjadi kertas baru. Di wadah residu, seluruh tumpukan ikut terbuang.',
      b3: 'Jika majalah terkena cairan dari baterai bocor, halaman yang tercemar harus dipisahkan dari kertas bersih.',
    },
  },
  {
    id: 'tin-can',
    name: 'Kaleng Makanan Kosong Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/tin-can.png',
    preferredRooms: ['kitchen'],
    contaminationImpacts: {
      organik:
        'Kaleng logam tidak terurai menjadi kompos. Sisa makanan yang masuk ke dalam kaleng juga membuatnya kotor lagi.',
      residu:
        'Kaleng makanan yang sudah bersih bisa dilebur dan dibentuk lagi. Di wadah residu, logamnya ikut terbuang.',
      b3: 'Baterai bisa terselip di dalam kaleng kosong. Petugas harus memeriksa bagian dalam kaleng saat memilah sampah B3.',
    },
  },

  // === RESIDU / TERKONTAMINASI (5 item) ===
  {
    id: 'foiled-snack-wrapper',
    name: 'Bungkus Jajanan Berlapis Foil',
    category: 'residu',
    image: './assets/sampah/residu/foiled-snack-wrapper.png',
    preferredRooms: ['living_room', 'bedroom'],
    contaminationImpacts: {
      organik:
        'Plastik dan foil pada bungkus ini tidak terurai bersama sisa makanan. Potongannya bisa tertinggal di kompos.',
      'non-organik':
        'Plastik dan foil pada bungkus ini menyatu. Mesin daur ulang di sini tidak bisa memisahkan kedua lapisannya.',
      b3: 'Baterai kecil bisa terselip di dalam bungkus jajanan. Petugas harus mengecek isinya sebelum menyisihkan bungkus itu.',
    },
  },
  {
    id: 'greasy-pizza-box',
    name: 'Kotak Pizza Berminyak',
    category: 'residu',
    image: './assets/sampah/residu/greasy-pizza-box.png',
    preferredRooms: ['living_room', 'kitchen'],
    contaminationImpacts: {
      organik:
        'Kotak pizza bisa membawa banyak minyak ke tumpukan kompos. Minyak dan sisa makanan yang menempel bisa mengundang hama.',
      'non-organik':
        'Tempat daur ulang di sini hanya menerima kardus bersih. Petugas harus menyisihkan bagian kotak yang berminyak.',
      b3: 'Minyak dari kotak pizza bisa menempel pada barang elektronik bekas. Petugas perlu membersihkannya lagi.',
    },
  },
  {
    id: 'puntung-rokok',
    name: 'Puntung Rokok',
    category: 'residu',
    image: './assets/sampah/residu/puntung-rokok.png',
    preferredRooms: ['living_room', 'bathroom'],
    contaminationImpacts: {
      organik:
        'Filter rokok mengandung serat plastik yang sulit terurai. Seratnya bisa tertinggal di kompos.',
      'non-organik':
        'Filter bekas dan sisa tembakau tidak bisa diolah bersama kertas bersih. Petugas perlu menyisihkan puntung rokok.',
      b3: 'Puntung rokok mudah terselip di antara baterai bekas. Petugas harus menyisihkan tiap puntung sebelum mengolah baterai.',
    },
  },
  {
    id: 'styrofoam-food-container',
    name: 'Wadah Makanan Styrofoam',
    category: 'residu',
    image: './assets/sampah/residu/styrofoam-food-container.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpacts: {
      organik:
        'Styrofoam mudah pecah menjadi butiran kecil yang sulit dipisahkan dari sisa makanan dan bisa tertinggal di kompos.',
      'non-organik':
        'Tempat daur ulang di sini tidak menerima styrofoam. Petugas harus memisahkannya dari kemasan plastik yang bisa diolah.',
      b3: 'Butiran styrofoam bisa terselip di sela barang elektronik. Petugas perlu membersihkan komponen sebelum memilahnya.',
    },
  },
  {
    id: 'used-tissue',
    name: 'Tisu Bekas Pakai',
    category: 'residu',
    image: './assets/sampah/residu/used-tissue.png',
    preferredRooms: ['bathroom', 'bedroom', 'living_room'],
    contaminationImpacts: {
      organik:
        'Tisu bekas bisa membawa kotoran ke bahan kompos. Petugas di sini perlu memisahkannya dari sisa makanan.',
      'non-organik':
        'Meski terbuat dari kertas, tisu bekas bisa mengotori lembaran kertas bersih yang akan didaur ulang.',
      b3: 'Jika tisu menyerap cairan dari baterai bocor, petugas harus menangani tisu itu sebagai sampah yang tercemar.',
    },
  },

  // === B3 / ELEKTRONIK (3 item) ===
  {
    id: 'aa-battery',
    name: 'Baterai AA Bekas',
    category: 'b3',
    image: './assets/sampah/b3/aa-battery.png',
    preferredRooms: ['living_room', 'bedroom'],
    contaminationImpacts: {
      organik:
        'Cairan dari baterai yang bocor bisa mencemari sisa makanan. Sisa makanan itu tidak aman dijadikan kompos.',
      'non-organik':
        'Baterai bisa tertekan saat kaleng dipadatkan. Jika bocor, cairannya bisa mencemari bahan daur ulang.',
      residu:
        'Jika baterai bocor di tempat pembuangan residu, cairannya bisa meresap ke tanah dan mencemarinya.',
    },
  },
  {
    id: 'broken-lamp',
    name: 'Lampu Pecah',
    category: 'b3',
    image: './assets/sampah/b3/broken-lamp.png',
    preferredRooms: ['bedroom', 'bathroom', 'kitchen'],
    contaminationImpacts: {
      organik:
        'Pecahan lampu bisa tersembunyi di antara sisa makanan dan melukai petugas saat menyiapkan bahan kompos.',
      'non-organik':
        'Pecahan lampu perlu diproses terpisah dari botol kaca. Serpihannya bisa melukai petugas saat memilah botol.',
      residu:
        'Pecahan lampu bisa menembus kantong residu dan melukai petugas yang mengangkatnya.',
    },
  },
  {
    id: 'broken-usb',
    name: 'Kabel USB Rusak',
    category: 'b3',
    image: './assets/sampah/b3/broken-usb.png',
    preferredRooms: ['bedroom', 'living_room'],
    contaminationImpacts: {
      organik:
        'Kawat dan lapisan plastik kabel tidak terurai menjadi kompos. Kabel bisa tersangkut di mesin pencacah sisa makanan.',
      'non-organik':
        'Jika kabel melilit mesin pemilah botol dan kaleng, petugas harus menghentikan mesin untuk melepaskannya.',
      residu:
        'Logam di dalam kabel ikut terbuang bersama residu, padahal pengolah sampah elektronik bisa mengambilnya kembali.',
    },
  },
];

export const TRASH_BY_ID = Object.fromEntries(
  TRASH_ITEMS.map((item) => [item.id, item])
);

/**
 * Mengembalikan deskripsi dampak kesalahan berdasarkan item dan wadah yang keliru dipilih pemain.
 */
export function getContaminationImpact(item, chosenCategory) {
  if (!item) return '';
  if (chosenCategory && item.contaminationImpacts?.[chosenCategory]) {
    return item.contaminationImpacts[chosenCategory];
  }
  return item.contaminationImpact || Object.values(item.contaminationImpacts || {})[0] || '';
}
