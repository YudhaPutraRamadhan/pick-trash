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
    text: 'Pagi ini di komplek ini selalu dimulai dengan suara pagar besi yang berderit dan bau kopi hangat dari dapur tetangga. Di balik atap rumah yang rapi ini, aku dan Raka menumpang hidup di sebuah kontrakan kecil sambil mengejar sisa-sisa semester.',
  },
  {
    bg: 'perumahan',
    speaker: 'Monolog',
    text: 'Kita berdua berteman baik, dia salah satu temanku dari perkuliahan. Terkadang dia orangnya sedikit pemalas, tapi dia aslinya pekerja keras dan bisa diajak serius.',
  },
  {
    bg: 'perumahan',
    speaker: 'Monolog',
    text: 'Keseharian kita tidak jauh dengan mahasiswa seperti biasanya. Bangun, pergi ke kampus lalu kembali ke tempat tinggal lagi. Sebuah siklus yang tidak akan pernah berubah.',
  },
  {
    bg: 'perumahan',
    speaker: 'Monolog',
    text: 'Namun belakangan ini, sudut-sudut jalan di komplek kami mulai kehilangan ketenangannya. Kantong plastik hitam menumpuk terlalu lama di depan pagar, meninggalkan bau yang tidak sedap yang diam-diam mengingatkan bahwa apa yang kita buang tak pernah benar-benar menghilang.',
  },
  {
    bg: 'perumahan',
    speaker: 'Monolog',
    text: 'Kemarin sore, empat wadah berbeda warna diletakkan di teras depan. Mulai dari pagi ini, setiap sisa yang keluar dari rumah ini punya jalannya masing-masing.',
  },
];

export const WEEK2_INTRO_STEPS = [
  {
    bg: 'living_room',
    roomPopup: 'living_room',
    speaker: 'Raka',
    text: 'Mantap! Minggu pertama udah kita lewatin tanpa bikin pencemaran parah di tempat sortir. Petugas bahkan ngirim balik bahan bersih yang siap kita olah sendiri.',
    chars: [
      { id: 'raka', expression: 'normal-smile', position: 'left', active: true },
      { id: 'player', expression: 'smile', position: 'right', active: false },
    ],
  },
  {
    bg: 'living_room',
    speaker: 'Player',
    text: 'Syukurlah, kirain bakal dapet teguran lagi. Terus sampah organik sama botol plastik bersih yang kekumpul ini mau kita apain?',
    chars: [
      { id: 'raka', expression: 'normal-smile', position: 'left', active: false },
      { id: 'player', expression: 'thinking', position: 'right', active: true },
    ],
  },
  {
    bg: 'living_room',
    speaker: 'Raka',
    text: 'Minggu ke-2 ini giliran kita olah! Sisa organik bersih kita jadikan pupuk kompos atau pakan unggas, terus botol plastik bersihnya kita ubah jadi pot tanaman atau kerajinan.',
    chars: [
      { id: 'raka', expression: 'smug-smile', position: 'left', active: true },
      { id: 'player', expression: 'smile', position: 'right', active: false },
    ],
  },
];

export const DAY_SCENARIOS = {
  1: {
    day: 1,
    title: 'Hari 1 — Awal Kebiasaan Baru',
    allowedCategories: ['organik', 'non-organik'],
    itemCount: 4,
    morningSteps: [
      {
        bg: 'blank_screen',
        speaker: 'Player',
        text: 'Zzz... Zzz... Zzz...',
        chars: [],
      },
      {
        bg: 'bedroom',
        transition: 'fade',
        roomPopup: 'bedroom',
        speaker: 'Player',
        text: 'Hmh... Sudah jam berapa ini...?',
        chars: [{ id: 'player', expression: 'neutral', position: 'center', active: true }],
      },
      {
        bg: 'bedroom',
        speaker: 'Player',
        text: 'Jam setengah 8 pagi ya... Si Raka udah bangun? Tumben, kirain masih tidur jam segini...',
        chars: [{ id: 'player', expression: 'thinking', position: 'center', active: true }],
      },
      {
        bg: 'bedroom',
        speaker: 'Player',
        text: 'Hah...',
        chars: [{ id: 'player', expression: 'sigh', position: 'center', active: true }],
      },
      {
        bg: 'bedroom',
        speaker: 'Player',
        text: 'Sepertinya dia lagi di bawah, yah sekalian ngambil minum ah.',
        chars: [{ id: 'player', expression: 'neutral', position: 'center', active: true }],
      },
      {
        bg: 'living_room',
        transition: 'fade',
        roomPopup: 'living_room',
        speaker: 'Player',
        text: 'Lho, dia gak ada disini juga? Pergi kemana dia? Apa dia ada kelas ya hari ini?',
        chars: [{ id: 'player', expression: 'thinking', position: 'center', active: true }],
      },
      {
        bg: 'living_room',
        speaker: '???',
        text: 'Oi.',
        chars: [
          {
            id: 'raka',
            expression: 'neutral',
            position: 'left',
            active: true,
            silhouette: true,
          },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: '',
        isSilentBeat: true,
        chars: [
          {
            id: 'raka',
            expression: 'neutral',
            position: 'left',
            active: false,
            silhouette: true,
          },
          { id: 'player', expression: 'surprise', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Tumben bangun agak siangan, biasanya yang paling awal.',
        chars: [
          { id: 'raka', expression: 'smug-smile', position: 'left', active: true },
          { id: 'player', expression: 'surprise', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Yah bagaimana lagi, kemarin kan aku begadang buat ngerjain project akhir ku. Kamu sendiri, tumben bangun nya lebih awal.',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: false },
          { id: 'player', expression: 'sigh', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Lah aku mah ada kelas pagi ini, sudah sepastinya aku bangun lebih awal.',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Loh iya kah? Aku sedikit lupa tentang itu.',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: false },
          { id: 'player', expression: 'thinking', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Tapi sangat disayangkan sekali. Padahal sudah semester akhir begini tapi kamu masih ada kelas ya.',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Rewel banget. Aku ini beda alur akademiknya dengan dirimu, singkatnya kau lebih duluan daripada ku.',
        chars: [
          { id: 'raka', expression: 'angry', position: 'left', active: true },
          { id: 'player', expression: 'smile', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Daripada kau mempermasalahkan hal itu, kau masih ingat kan pak RT ngirim 4 tong sampah berbagai warna ke rumah ini?',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Oh iya, dia bilang juga sampah di komplek akhir-akhir ini makin berserakan dan gak teratur, jadi dia mengirim 4 tong setiap rumah.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: false },
          { id: 'player', expression: 'thinking', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Benar, maka dari itu mulai hari ini kamu yang pilah sampahnya.',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Hah? Kok aku doang yang ngelakuin?',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: false },
          { id: 'player', expression: 'surprise', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Apa kau bodoh apa gimana? Kan aku sudah bilang kalau masih ada kelas sampai semester ini berakhir, jadi aku setiap pagi pasti ke kampus.',
        chars: [
          { id: 'raka', expression: 'angry', position: 'left', active: true },
          { id: 'player', expression: 'surprise', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Ya tetep aja, kan kita bisa melakukannya bersama.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: false },
          { id: 'player', expression: 'sigh', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Yang terpenting, untuk sekarang ku serahkan dulu padamu sampai benar-benar aku senggang.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'sigh', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Dan ada yang perlu kamu ingat sebelum kamu memulai memilah sampah nya. Karena kita memiliki 4 tong yang berbeda-beda, jadi kau harus memasukkan sampah nya berdasarkan jenis sampahnya.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Sampah Organik itu biasanya buat sisa makanan atau dedaunan. Sampah Anorganik itu biasanya buat plastik, kertas, kaleng dan kaca yang masih bersih.',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Hoo... ternyata ada hal-hal seperti itu ya.',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: false },
          { id: 'player', expression: 'thinking', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Yang benar saja kau baru tahu tentang ini... Padahal akademik ku jatuhnya masih berada di belakang mu lho',
        chars: [
          { id: 'raka', expression: 'smug-smile', position: 'left', active: true },
          { id: 'player', expression: 'thinking', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Ayolah, sekarang kau yang gantian mempermasalahkan hal seperti ini. Terus?',
        chars: [
          { id: 'raka', expression: 'smug-smile', position: 'left', active: false },
          { id: 'player', expression: 'sigh', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Hah... Terus ada jenis sampah Residu yang biasanya buat sampah yang kotor atau yang berminyak-minyak gitu. Sama ada lagi, sampah B3, itu biasanya khusus baterai atau barang elektronik rusak.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Owalah...',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: false },
          { id: 'player', expression: 'neutral', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Sial, sudah jam segini. Kau udah ngerti kan? Kalau begitu aku mau berangkat dulu, jangan sampai lupa sama apa yang aku bicarakan tadi ya!',
        chars: [
          { id: 'raka', expression: 'hurried', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Iya, iya. Kalau begitu hati-hati di perjalanan',
        chars: [
          { id: 'raka', expression: 'hurried', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Hah... dia benar-benar pergi, aku benar-benar disuruh melakukan ini sendirian',
        chars: [{ id: 'player', expression: 'sigh', position: 'center', active: true }],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Yasudah lah mau bagaimana lagi, ini adalah hal yang harus kulakukan juga. Tapi mulai darimana ya...',
        chars: [{ id: 'player', expression: 'thinking', position: 'center', active: true }],
      },
      {
        bg: 'kitchen',
        transition: 'fade',
        roomPopup: 'kitchen',
        zoom: { top: 64, left: 30, scale: 1.42 },
        showTutorialItem: 'leftover-bread',
        speaker: 'Player',
        text: 'Tuh orang. Bisa-bisanya sarapan gak dihabisin sama dia. Hadehhh. Kubuang aja deh.',
        chars: [{ id: 'player', expression: 'sigh', position: 'right', active: true }],
      },
      {
        bg: 'kitchen',
        zoom: { top: 64, left: 30, scale: 1.42 },
        showTutorialItem: 'leftover-bread',
        speaker: 'Player',
        text: 'Oh sebentar, kalau tidak salah ingat ini juga termasuk sampah yang harus dipilah.',
        chars: [{ id: 'player', expression: 'thinking', position: 'right', active: true }],
      },
      {
        bg: 'kitchen',
        zoom: { top: 64, left: 30, scale: 1.42 },
        showTutorialItem: 'leftover-bread',
        requireTutorialSort: 'leftover-bread',
        speaker: 'Player',
        text: 'Tapi masuk ke jenis sampah apa ya... (Klik sisa roti di meja untuk memilih wadah)',
        chars: [{ id: 'player', expression: 'thinking', position: 'right', active: true }],
      },
      {
        bg: 'kitchen',
        speaker: 'Player',
        text: 'Kayaknya masuk ke sampah {lastChosenBinLabel} ini deh.',
        chars: [{ id: 'player', expression: 'smile', position: 'center', active: true }],
      },
      {
        bg: 'kitchen',
        speaker: 'Player',
        text: 'Sip, berarti itu baru satu. Harus ngecek ke ruangan yang lain juga',
        chars: [{ id: 'player', expression: 'neutral', position: 'center', active: true }],
      },
    ],
    eveningSteps: [
      {
        bg: 'living_room',
        transition: 'fade',
        roomPopup: 'living_room',
        speaker: 'Player',
        text: 'Hahhh... Keknya untuk hari ini cuma itu doang, semoga pemilahannya bener deh.',
        chars: [{ id: 'player', expression: 'sigh', position: 'center', active: true }],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Aku harus kembali ke kamar untuk melanjutkan project akhir ku',
        chars: [{ id: 'player', expression: 'neutral', position: 'center', active: true }],
      },
    ],
  },

  2: {
    day: 2,
    title: 'Hari 2 — Sampah Terkontaminasi Mulai Muncul',
    allowedCategories: ['organik', 'non-organik', 'residu'],
    itemCount: 5,
    morningSteps: [
      {
        bg: 'living_room',
        roomPopup: 'living_room',
        speaker: 'Player',
        text: 'Ada yang ngetok pintu? Siapa ya kira-kira...',
        chars: [{ id: 'player', expression: 'thinking', position: 'center', active: true }],
      },
      {
        bg: 'outer_house',
        transition: 'fade',
        roomPopup: 'outer_house',
        speaker: 'Petugas Kebersihan',
        text: 'Ah Selamat pagi! Kami ingin mengangkut sampah nya sekarang, apakah untuk sekarang tidak ada sampah lagi?',
        chars: [
          { id: 'petugas', expression: 'greeting', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Player',
        text: 'Ah pagi juga, untuk sekarang sepertinya tidak ada pak',
        chars: [
          { id: 'petugas', expression: 'greeting', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Petugas Kebersihan',
        text: 'Baik, kalau begitu akan kami angkut sekarang dan hasil nya akan kami beritahukan keesokan harinya setelah dicek tim pengolahan',
        chars: [
          { id: 'petugas', expression: 'greeting', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Player',
        text: 'Hasil...?',
        chars: [
          { id: 'petugas', expression: 'greeting', position: 'left', active: false },
          { id: 'player', expression: 'surprise', position: 'right', active: true },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Petugas Kebersihan',
        text: 'Benar sekali! Setelah ada perubahan aturan dan regulasi pegangkutan sampah dari pak RT, setelah kami mengangkut sampahnya nanti hasil dari tim pengolahan akan kami beritahukan ke warga setempat keesokan hari setelah pengangkutan sampahnya',
        chars: [
          { id: 'petugas', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Player',
        text: 'Owalah, begitu ya',
        chars: [
          { id: 'petugas', expression: 'serious', position: 'left', active: false },
          { id: 'player', expression: 'thinking', position: 'right', active: true },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Petugas Kebersihan',
        text: 'Kalau begitu saya duluan, kami masih harus mengunjungi beberapa rumah lagi.',
        chars: [
          { id: 'petugas', expression: 'greeting', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Player',
        text: 'Ah baik!',
        chars: [
          { id: 'petugas', expression: 'greeting', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
      {
        bg: 'outer_house',
        speaker: 'Player',
        text: 'Separah itu ya sampai diubah aturan dan regulasinya...',
        chars: [{ id: 'player', expression: 'thinking', position: 'center', active: true }],
      },
      {
        bg: 'living_room',
        transition: 'fade',
        roomPopup: 'living_room',
        speaker: 'Raka',
        text: 'Siapa? Petugas sampah ya?',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Iya, sepertinya komplek ini dapat peringatan sampai-sampai pak RT mengubah aturan dan regulasi tentang pengangkutan sampah',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: false },
          { id: 'player', expression: 'thinking', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Bisa jadi, lagipula aku tidak tahan dengan bau yang menyengat setiap hari',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Kamu benar. Mau berangkat ya?',
        chars: [
          { id: 'raka', expression: 'neutral', position: 'left', active: false },
          { id: 'player', expression: 'neutral', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Iya, kelas dari pagi sampai sore',
        chars: [
          { id: 'raka', expression: 'hurried', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Haha. Semangat semangat aja dah kalau begitu',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Iya, iya. Oh iya, semalam aku habis pesan makan sama jajanan, kayaknya masih ada beberapa sampahnya di dapur atau di ruangan ini deh.',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Kebiasaan banget, kemaren aja sarapan mu gak habis lho',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: false },
          { id: 'player', expression: 'sigh', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Aku buru-buru lho. Yang terpenting, jangan sampe ketuker sama jenis sampah nya yak soalnya itu masuk ke sampah Residu, kemarin kan aku sudah bilang ke kau.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Iya, iya. Aku masih inget kok.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Raka',
        text: 'Yasudah kalau begitu. Aku mau berangkat dulu.',
        chars: [
          { id: 'raka', expression: 'hurried', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Hati-hati di jalan.',
        chars: [
          { id: 'raka', expression: 'hurried', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Kalau begitu saatnya mulai dari sekarang.',
        chars: [{ id: 'player', expression: 'neutral', position: 'center', active: true }],
      },
    ],
    eveningSteps: [
      {
        bg: 'living_room',
        transition: 'fade',
        roomPopup: 'living_room',
        speaker: 'Player',
        text: 'Hahhh... Keknya untuk hari ini cuma itu doang, semoga pemilahannya bener deh.',
        chars: [{ id: 'player', expression: 'sigh', position: 'center', active: true }],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Aku harus kembali ke kamar untuk melanjutkan project akhir ku',
        chars: [{ id: 'player', expression: 'neutral', position: 'center', active: true }],
      },
    ],
  },

  3: {
    day: 3,
    title: 'Hari 3 — Waspada Limbah B3',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 5,
    morningSteps: [
      {
        bg: 'living_room',
        roomPopup: 'living_room',
        speaker: 'Raka',
        text: 'Btw, tadi aku nemu baterai habis, kabel rusak, sama lampu yang sempat pecah kemarin. Jangan sampai kecampur ke kantong biasa ya, langsung masukin ke wadah B3 aja biar aman.',
        chars: [
          { id: 'raka', expression: 'serious', position: 'left', active: true },
          { id: 'player', expression: 'neutral', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Siap, nanti aku pisahin ke tong B3 kalau ketemu barang gituan.',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
    ],
    eveningSteps: [
      {
        bg: 'living_room',
        transition: 'fade',
        roomPopup: 'living_room',
        speaker: 'Player',
        text: 'Hari ketiga beres. Tinggal nunggu kabar petugas besok soal hasil sortir berikutnya.',
        chars: [{ id: 'player', expression: 'sigh', position: 'center', active: true }],
      },
    ],
  },

  4: {
    day: 4,
    title: 'Hari 4 — Rutinitas Tengah Minggu',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 5,
    morningSteps: [],
    eveningSteps: [
      {
        bg: 'living_room',
        transition: 'fade',
        speaker: 'Player',
        text: 'Semua sampah hari keempat sudah masuk wadah. Lumayan mulai terbiasa juga.',
        chars: [{ id: 'player', expression: 'neutral', position: 'center', active: true }],
      },
    ],
  },

  5: {
    day: 5,
    title: 'Hari 5 — Menjaga Konsistensi',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 6,
    morningSteps: [],
    eveningSteps: [
      {
        bg: 'living_room',
        transition: 'fade',
        speaker: 'Player',
        text: 'Oke, hari kelima selesai. Dua hari lagi menuju akhir minggu pertama!',
        chars: [{ id: 'player', expression: 'smile', position: 'center', active: true }],
      },
    ],
  },

  6: {
    day: 6,
    title: 'Hari 6 — Akhir Pekan Padat',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 6,
    morningSteps: [],
    eveningSteps: [
      {
        bg: 'living_room',
        transition: 'fade',
        speaker: 'Player',
        text: 'Akhir pekan lumayan banyak sampah juga ya. Untung udah beres semua.',
        chars: [{ id: 'player', expression: 'sigh', position: 'center', active: true }],
      },
    ],
  },

  7: {
    day: 7,
    title: 'Hari 7 — Hari Terakhir Minggu Pertama',
    allowedCategories: ['organik', 'non-organik', 'residu', 'b3'],
    itemCount: 6,
    morningSteps: [
      {
        bg: 'living_room',
        roomPopup: 'living_room',
        speaker: 'Raka',
        text: 'Hari ketujuh nih! Kalau minggu ini aman dan nggak bikin masalah di tempat sortir, minggu depan kita olah bareng sampah organik sama botol plastik bersih yang udah kekumpul.',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: true },
          { id: 'player', expression: 'smile', position: 'right', active: false },
        ],
      },
      {
        bg: 'living_room',
        speaker: 'Player',
        text: 'Oke, tinggal beresin hari ini dulu biar tuntas minggu pertamanya!',
        chars: [
          { id: 'raka', expression: 'normal-smile', position: 'left', active: false },
          { id: 'player', expression: 'smile', position: 'right', active: true },
        ],
      },
    ],
    eveningSteps: [
      {
        bg: 'living_room',
        transition: 'fade',
        speaker: 'Player',
        text: 'Minggu pertama akhirnya kelar! Tinggal nunggu evaluasi terakhir dari petugas kebersihan.',
        chars: [{ id: 'player', expression: 'smile', position: 'center', active: true }],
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
 * Pada Hari 1, leftover-bread dikunci sebagai item tutorial pertama di kitchen (kt-table-mid).
 */
export function generateDailySpawns(day) {
  const config = DAY_SCENARIOS[day] || DAY_SCENARIOS[7];
  const pool = TRASH_ITEMS.filter((item) =>
    config.allowedCategories.includes(item.category)
  );

  const usedSlotsByRoom = Object.fromEntries(ROOMS.map((r) => [r.id, new Set()]));
  const spawns = [];

  // Hari 1 wajib memunculkan leftover-bread di kitchen untuk cutscene tutorial
  if (day === 1) {
    const bread = TRASH_ITEMS.find((i) => i.id === 'leftover-bread');
    const kitchen = ROOMS.find((r) => r.id === 'kitchen');
    const tableSlot =
      kitchen?.slots.find((s) => s.id === 'kt-table-mid') || kitchen?.slots[0];
    if (bread && kitchen && tableSlot) {
      usedSlotsByRoom.kitchen.add(tableSlot.id);
      spawns.push({
        spawnId: `day1-${bread.id}-tutorial`,
        itemId: bread.id,
        roomId: kitchen.id,
        top: tableSlot.top,
        left: tableSlot.left,
        sizePct: tableSlot.sizePct,
        isTutorialFirst: true,
      });
    }
  }

  const selected = [];
  if (day === 2) {
    const residuPool = shuffleArray(pool.filter((i) => i.category === 'residu'));
    if (residuPool.length > 0) selected.push(residuPool[0]);
  } else if (day === 3) {
    const b3Pool = shuffleArray(pool.filter((i) => i.category === 'b3'));
    if (b3Pool.length > 0) selected.push(b3Pool[0]);
  }

  const alreadyIds = new Set([
    ...spawns.map((s) => s.itemId),
    ...selected.map((s) => s.id),
  ]);
  const remainingPool = shuffleArray(pool.filter((item) => !alreadyIds.has(item.id)));

  const targetExtraCount = Math.max(0, config.itemCount - spawns.length);
  while (selected.length < targetExtraCount && remainingPool.length > 0) {
    selected.push(remainingPool.pop());
  }

  selected.forEach((item, idx) => {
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

    spawns.push({
      spawnId: `day${day}-${item.id}-${idx}`,
      itemId: item.id,
      roomId: chosenRoom.id,
      top: chosenSlot.top,
      left: chosenSlot.left,
      sizePct: chosenSlot.sizePct,
    });
  });

  return spawns;
}
