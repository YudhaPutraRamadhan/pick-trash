export const TRASH_CATEGORIES = {
  organik: {
    id: 'organik',
    label: 'Organik',
    shortDesc: 'Sisa makanan, daun, dan bahan alami mudah terurai',
    color: '#16a34a',
  },
  'non-organik': {
    id: 'non-organik',
    label: 'Non-organik / Daur Ulang',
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
    contaminationImpact:
      'Sisa buah apel yang membusuk di tempat daur ulang atau residu mengotori kertas/kardus kering sehingga tidak bisa didaur ulang dan menimbulkan bau di jalur sortir.',
  },
  {
    id: 'banana-peel',
    name: 'Kulit Pisang',
    category: 'organik',
    image: './assets/sampah/organik/banana-peel.png',
    preferredRooms: ['kitchen', 'living_room', 'bedroom'],
    contaminationImpact:
      'Kulit pisang yang basah mencemari tumpukan sampah daur ulang kering dan mempercepat pembusukan di luar jalur kompos.',
  },
  {
    id: 'broken-eggshell',
    name: 'Cangkang Telur',
    category: 'organik',
    image: './assets/sampah/organik/broken-eggshell.png',
    preferredRooms: ['kitchen'],
    contaminationImpact:
      'Cangkang telur dengan sisa putih telur mengundang lalat dan mengontaminasi material daur ulang bersih saat dipadatkan petugas.',
  },
  {
    id: 'chicken-bone',
    name: 'Tulang Ayam Sisa Makan',
    category: 'organik',
    image: './assets/sampah/organik/chicken-bone.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpact:
      'Sisa tulang dan lemak hewani yang salah wadah membuat sampah daur ulang berminyak serta berbau menyengat bagi petugas sortir.',
  },
  {
    id: 'dry-leaf',
    name: 'Daun Kering',
    category: 'organik',
    image: './assets/sampah/organik/dry-leaf.png',
    preferredRooms: ['living_room', 'kitchen'],
    contaminationImpact:
      'Daun kering seharusnya masuk kompos sebagai unsur karbon; jika dibuang ke wadah lain, bahan organik terbuang percuma ke TPA.',
  },
  {
    id: 'leftover-bread',
    name: 'Sisa Roti',
    category: 'organik',
    image: './assets/sampah/organik/leftover-bread.png',
    preferredRooms: ['kitchen', 'bedroom', 'living_room'],
    contaminationImpact:
      'Sisa roti yang berjamur di wadah non-organik dapat merusak kualitas kertas/plastik bersih yang siap jual ke bank sampah.',
  },
  {
    id: 'orange-peel',
    name: 'Kulit Jeruk',
    category: 'organik',
    image: './assets/sampah/organik/orange-peel.png',
    preferredRooms: ['living_room', 'kitchen', 'bedroom'],
    contaminationImpact:
      'Cairan dari kulit jeruk membasahi sampah daur ulang kering sehingga nilai jualnya turun dan menyulitkan penyortiran.',
  },
  {
    id: 'used-tea-bag',
    name: 'Kantong Teh Celup Bekas',
    category: 'organik',
    image: './assets/sampah/organik/used-tea-bag.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpact:
      'Kantong teh basah yang tercampur di wadah non-organik meninggalkan noda air teh pada kertas/kardus sehingga gagal didaur ulang.',
  },
  {
    id: 'vegetable-scrap',
    name: 'Potongan Sisa Sayur',
    category: 'organik',
    image: './assets/sampah/organik/vegetable-scrap.png',
    preferredRooms: ['kitchen'],
    contaminationImpact:
      'Sisa sayuran yang membusuk di luar wadah organik menghasilkan air lindi dan mengotori seluruh kantong daur ulang.',
  },

  // === NON-ORGANIK / DAUR ULANG BERSIH (10 item) ===
  {
    id: 'cardboard-box',
    name: 'Kardus Bekas Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/cardboard-box.png',
    preferredRooms: ['living_room', 'bedroom'],
    contaminationImpact:
      'Kardus bersih yang dibuang ke organik atau residu kehilangan nilai daur ulangnya dan langsung menambah volume sampah di TPA.',
  },
  {
    id: 'crumpled-paper',
    name: 'Kertas HVS Bekas',
    category: 'non-organik',
    image: './assets/sampah/non-organik/crumpled-paper.png',
    preferredRooms: ['bedroom', 'living_room'],
    contaminationImpact:
      'Kertas HVS bekas masih sangat layak didaur ulang; jika dicampur ke organik atau residu, serat kertas bersih terbuang sia-sia.',
  },
  {
    id: 'crushed-can',
    name: 'Kaleng Minuman Remuk',
    category: 'non-organik',
    image: './assets/sampah/non-organik/crushed-can.png',
    preferredRooms: ['living_room', 'bedroom', 'kitchen'],
    contaminationImpact:
      'Kaleng aluminium memiliki nilai daur ulang tinggi; mencampurnya ke organik merusak mesin pencacah kompos.',
  },
  {
    id: 'empty-bottle',
    name: 'Botol Plastik Kosong Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-bottle.png',
    preferredRooms: ['living_room', 'bedroom', 'kitchen'],
    isPlasticBottle: true,
    contaminationImpact:
      'Botol plastik bersih yang salah masuk ke residu atau organik tidak bisa diproses menjadi bijih plastik daur ulang maupun kerajinan.',
  },
  {
    id: 'empty-glass-bottle-horizontal',
    name: 'Botol Kaca Kosong (Rebah)',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-glass-bottle-horizontal.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpact:
      'Botol kaca yang tercampur di wadah organik berisiko pecah saat pengolahan kompos dan melukai petugas.',
  },
  {
    id: 'empty-glass-bottle',
    name: 'Botol Kaca Kosong',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-glass-bottle.png',
    preferredRooms: ['kitchen', 'bathroom', 'living_room'],
    contaminationImpact:
      'Kaca bersih yang masuk ke residu atau organik tidak dapat dilebur ulang dan membahayakan proses sortir manual.',
  },
  {
    id: 'empty-milk-jug',
    name: 'Jerigen Plastik Susu Kosong',
    category: 'non-organik',
    image: './assets/sampah/non-organik/empty-milk-jug.png',
    preferredRooms: ['kitchen'],
    isPlasticBottle: true,
    contaminationImpact:
      'Wadah plastik HDPE bersih seperti botol susu sangat bernilai untuk daur ulang; membuangnya ke residu mempercepat penuhnya TPA.',
  },
  {
    id: 'metallic-tube',
    name: 'Tube Aluminium Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/metallic-tube.png',
    preferredRooms: ['bathroom', 'bedroom'],
    contaminationImpact:
      'Tube aluminium bersih yang dibuang ke organik atau residu gagal masuk jalur daur ulang logam dan mencemari proses kompos.',
  },
  {
    id: 'old-magazines',
    name: 'Tumpukan Majalah Lama',
    category: 'non-organik',
    image: './assets/sampah/non-organik/old-magazines.png',
    preferredRooms: ['living_room', 'bedroom'],
    contaminationImpact:
      'Kertas majalah bekas yang tercampur dengan sampah basah organik menjadi rusak dan tidak lagi laku didaur ulang.',
  },
  {
    id: 'tin-can',
    name: 'Kaleng Makanan Kosong Bersih',
    category: 'non-organik',
    image: './assets/sampah/non-organik/tin-can.png',
    preferredRooms: ['kitchen'],
    contaminationImpact:
      'Kaleng logam yang dibuang ke kompos organik mengganggu proses penguraian dan berisiko melukai tangan petugas.',
  },

  // === RESIDU / TERKONTAMINASI (5 item) ===
  {
    id: 'foiled-snack-wrapper',
    name: 'Bungkus Jajanan Berlapis Foil',
    category: 'residu',
    image: './assets/sampah/residu/foiled-snack-wrapper.png',
    preferredRooms: ['living_room', 'bedroom'],
    contaminationImpact:
      'Kemasan multilayer foil + plastik tidak dapat didaur ulang di fasilitas standar; jika masuk wadah daur ulang, seluruh batch plastik bersih ikut ditolak.',
  },
  {
    id: 'greasy-pizza-box',
    name: 'Kotak Pizza Berminyak',
    category: 'residu',
    image: './assets/sampah/residu/greasy-pizza-box.png',
    preferredRooms: ['living_room', 'kitchen'],
    contaminationImpact:
      'Minyak pada kardus pizza merusak bubur kertas saat proses daur ulang; petugas harus menyortir ulang seluruh tumpukan kertas bersih.',
  },
  {
    id: 'puntung-rokok',
    name: 'Puntung Rokok',
    category: 'residu',
    image: './assets/sampah/residu/puntung-rokok.png',
    preferredRooms: ['living_room', 'bathroom'],
    contaminationImpact:
      'Filter puntung rokok mengandung serat plastik dan zat kimia sisa pembakaran yang mengontaminasi kompos organik maupun daur ulang.',
  },
  {
    id: 'styrofoam-food-container',
    name: 'Wadah Makanan Styrofoam',
    category: 'residu',
    image: './assets/sampah/residu/styrofoam-food-container.png',
    preferredRooms: ['kitchen', 'living_room'],
    contaminationImpact:
      'Styrofoam kotor sulit didaur ulang dan mudah hancur menjadi serpihan mikroplastik jika tercampur di mesin kompos atau daur ulang.',
  },
  {
    id: 'used-tissue',
    name: 'Tisu Bekas Pakai',
    category: 'residu',
    image: './assets/sampah/residu/used-tissue.png',
    preferredRooms: ['bathroom', 'bedroom', 'living_room'],
    contaminationImpact:
      'Serat tisu bekas sudah terlalu pendek dan terkontaminasi kotoran/bakteri; mencampurnya ke wadah kertas daur ulang membuat kertas bersih ikut terbuang.',
  },

  // === B3 / ELEKTRONIK (3 item) ===
  {
    id: 'aa-battery',
    name: 'Baterai AA Bekas',
    category: 'b3',
    image: './assets/sampah/b3/aa-battery.png',
    preferredRooms: ['living_room', 'bedroom'],
    contaminationImpact:
      'Baterai bekas mengandung logam berat beracun (merkuri/kadmium/timbal) yang bocor ke tanah dan mencemari air jika tidak masuk jalur B3.',
  },
  {
    id: 'broken-lamp',
    name: 'Lampu Pecah',
    category: 'b3',
    image: './assets/sampah/b3/broken-lamp.png',
    preferredRooms: ['bedroom', 'bathroom', 'kitchen'],
    contaminationImpact:
      'Pecahan lampu hemat energi mengandung uap merkuri beracun dan beling tajam yang sangat berbahaya bagi petugas sortir serta lingkungan.',
  },
  {
    id: 'broken-usb',
    name: 'Kabel USB Rusak',
    category: 'b3',
    image: './assets/sampah/b3/broken-usb.png',
    preferredRooms: ['bedroom', 'living_room'],
    contaminationImpact:
      'Limbah elektronik (e-waste) seperti kabel rusak mengandung komponen logam dan timbal yang berisiko mencemari rantai pengolahan biasa.',
  },
];

export const TRASH_BY_ID = Object.fromEntries(
  TRASH_ITEMS.map((item) => [item.id, item])
);
