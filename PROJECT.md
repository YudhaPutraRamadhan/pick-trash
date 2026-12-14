# PROJECT BLUEPRINT: SERIOUS GAME PEMILAHAN SAMPAH RUMAH TANGGA

Dokumen ini merupakan spesifikasi lengkap desain, kurikulum, aset, dan arsitektur teknis untuk pengembangan **Serious Game** berbasis web mengenai dampak kontaminasi pemilahan sampah rumah tangga.

Link Github = https://github.com/YudhaPutraRamadhan/pick-trash

---

## 1. Ringkasan Proyek & Tujuan Pedagogis

* **Kategori:** Educational Serious Game (Murni Edukatif)
* **Serious Goal:** Pemain mampu **memahami** konsekuensi nyata dari kesalahan pemilahan (kontaminasi) sampah rumah tangga terhadap rantai pengolahan sampah dan lingkungan.
* **Target User:** Dewasa muda / mahasiswa (18–25 tahun) yang mengelola sampah rumah tangga atau tempat tinggal (kos/kontrakan) sehari-hari.
* **Materi / Konten:**
  * **Pengenalan Jenis & Kondisi Sampah Rumah Tangga (40%):** Organik, Non-organik/Daur Ulang bersih, Residu/Terkontaminasi (sterofoam, kertas berminyak, tisu bekas, sachet foil), dan B3/Elektronik.
  * **Dampak Kesalahan Pemilahan pada Rantai Pengolahan & Lingkungan (40%):** Kontaminasi proses sortir petugas, kegagalan daur ulang, peningkatan beban TPA, dan pencemaran B3/lingkungan.
  * **Cara Mengolah Sampah Terpilah (20%):** Pemanfaatan sampah organik bersih (pupuk kompos/pakan unggas) dan botol plastik bersih (pot tanaman/kerajinan) pada fase Minggu ke-2.
* **Strategi Penyampaian:**
  * **Alur:** *Learn → Play*
  * **Taksonomi Kognitif:** Bloom's Taxonomy — Level *Understand*
  * **Teori Pembelajaran:** *Constructivism* (pemain mengalami sendiri sebab-akibat dari kebebasan memilah) dan *Behaviorism* (*reward* berupa apresiasi petugas & kelancaran pengolahan; *punishment* berupa kritikan petugas & berita pencemaran).

---

## 2. Game Design Document (GDD)

### A. Gambaran Umum
* **Genre:** 2D Visual Novel / Point-and-Click Daily Life Simulation
* **Platform:** Web-based (Desktop Browser)
* **Gaya Visual:** Foto realistis (*background* ruangan & TPA) dengan *cut-out* PNG sampah yang ditempel langsung di dalam scene. Tidak ada sprite karakter berjalan (hanya *background*, objek interaktif, dan kotak dialog ala Visual Novel).
* **Kontrol:** Mouse (*point-and-click* untuk navigasi ruangan, memungut sampah, memilih wadah, dan melanjutkan dialog).
* **Durasi Siklus:** 2 Minggu (Minggu ke-1: Hari 1–7; Minggu ke-2: Fase Pengolahan).

### B. Game Goal (Win & Lose Condition)
* **Win Condition (Kondisi Menang):** Pemain menyelesaikan seluruh siklus hingga akhir Minggu ke-2 dengan memenuhi dua syarat:
  1. Menjaga akumulasi kesalahan pemilahan di bawah ambang batas maksimal selama Hari ke-1 hingga Hari ke-7 (tidak memicu Berita Pencemaran).
  2. Menyelesaikan target pengolahan sampah bersih (organik menjadi pupuk/pakan unggas dan botol plastik menjadi pot tanaman) pada Minggu ke-2.
* **Lose Condition (Kondisi Kalah / Bad Ending):** Akumulasi kesalahan pemilahan/kontaminasi selama Minggu ke-1 mencapai ambang batas maksimal (misal: `>= 3` kali kesalahan fatal/kontaminasi B3), yang langsung memicu *event* **Berita Pencemaran B3/Lingkungan**.

### C. Core Gameplay Loop (Harian)
1. **Awal Hari:** Menampilkan dialog NPC (Hari 1 & Minggu 2) atau Laporan Evaluasi Petugas Kebersihan (mulai Hari 3).
2. **Eksplorasi Ruangan:** Pemain berpindah antar-ruangan (Ruang Tamu, Kamar Tidur, Dapur) melalui tombol navigasi UI untuk menemukan seluruh sampah yang muncul pada hari tersebut.
3. **Pemilahan Bebas (*Safe Failure Space*):** Saat pemain mengklik item sampah, muncul panel pilihan 4 wadah (**Organik**, **Non-organik/Daur Ulang**, **Residu**, **B3/Elektronik**). Sistem **tidak boleh** menolak atau memberi peringatan "Benar/Salah" secara langsung saat membuang.
4. **Akhir Hari & Pengangkutan:** Setelah semua sampah hari itu dipilah, hari berakhir. Sampah tidak langsung diproses malam itu, melainkan diangkut petugas pada pagi hari berikutnya.

### D. Aturan Jadwal Pengangkutan & Laporan Tertunda (*Delayed Feedback*)
Untuk meniru realitas pengangkutan sampah di Indonesia:
* Sampah yang dipilah pada **Hari ke-N** diangkut oleh petugas pada pagi **Hari ke-(N+1)**.
* Laporan dampak pengolahannya baru muncul pada awal **Hari ke-(N+2)** (*rolling delay* 2 hari).
* **Isi Laporan Harian:**
  * **Jika Hari ke-N bersih/benar:** Ucapan terima kasih dari petugas + *background* petugas bekerja lancar.
  * **Jika Hari ke-N ada kesalahan:** Kritikan dari petugas + *background* petugas kewalahan menyortir ulang + **rincian spesifik nama item** yang salah dipilah dan dampak kontaminasinya.

### E. Progresi Skenario (Hari 1 – Minggu 2)

| Fase / Hari | Jenis Sampah yang Muncul | Event / Dialog |
| :--- | :--- | :--- |
| **Hari 1** | Sampah dasar (Organik & Non-organik bersih). | NPC menjelaskan kategori sampah dan cara memilah dasar (tanpa membocorkan semua dampak). |
| **Hari 2** | Sampah dasar + **Residu/Terkontaminasi** (sterofoam, kotak pizza berminyak, tisu bekas, dll). | Notifikasi pengangkutan sampah Hari 1 di pagi hari. |
| **Hari 3** | Sampah dasar + Residu + **B3/Elektronik** (baterai, lampu pecah, kabel rusak). | **Laporan Evaluasi Hari 1** dari petugas kebersihan (2 variasi respon + *scene* petugas). |
| **Hari 4 – 7** | Kombinasi acak (Organik, Non-organik, Residu, B3). | Laporan berkala (Hari 2 di Hari 4, Hari 3 di Hari 5, dst.) + pengecekan *Lose Condition* (Berita Pencemaran). |
| **Minggu ke-2** | Sampah bersih hasil pilahan (Organik & Botol Plastik). | NPC memandu interaksi sederhana mengolah organik (pupuk/pakan unggas) & botol plastik (pot tanaman) hingga *Win Condition*. |

---

## 3. Inventaris Aset yang Tersedia

### A. Background Scene
Disarankan menyimpan semua latar di folder `assets/bg/` dan mengompresnya ke `.jpg`/`.webp` resolusi 16:9 (`1280x720`):
* **Depan Rumah (Title / Transisi Pagi):** `house-isolated-field.jpg`
* **Ruang Tamu:** `3d-rendering-loft-luxury-living-room-with-bookshelf-near-bookshelf.jpg`
* **Kamar Tidur:** `3d-rendering-luxury-modern-bedroom-suite-hotel-with-tv-cabinet.jpg`
* **Dapur:** `modern-kitchen-interior-white-colors.jpg`
* **Laporan Positif (Petugas Lancar):** `7066c7c7de315eb8541895d9ce7b9acb.jpg`
* **Laporan Negatif (Petugas Kewalahan Sortir):** `85669735f591ecbc2819d02ef0600ee0.jpg`
* **Bad Ending (TPA Overload / Berita Pencemaran):** `332e42e0dc96435b77175315fd72e410.jpg` *(Catatan: crop garis putih tipis di tepi bawah gambar terlebih dahulu).*

### B. Item Sampah PNG (Total: 27 Item)
Disarankan menyusunnya di folder `assets/sampah/{kategori}/`:

1. **Organik (9 item):**
   `apple-core`, `banana-peel`, `broken-eggshell`, `chicken-bone`, `dry-leaf`, `leftover-bread`, `orange-peel`, `used-tea-bag`, `vegetable-scrap`
2. **Non-organik / Daur Ulang Bersih (10 item):**
   `cardboard-box`, `crumpled-paper`, `crushed-can`, `empty-bottle`, `empty-glass-bottle`, `empty-glass-bottle-horizontal`, `empty-milk-jug`, `metallic-tube`, `old-magazines`, `tin-can`
3. **Residu / Terkontaminasi (5 item):**
   `foiled-snack-wrapper`, `greasy-pizza-box`, `puntung-rokok`, `styrofoam-food-container`, `used-tissue`
4. **B3 / Elektronik (3 item):**
   `AA-battery`, `broken-lamp`, `broken-usb`

> **Catatan Penting Aset:**
> * Pastikan file dengan *thumbnail* hitam pekat (`chicken-bone`, `dry-leaf`, `tin-can`, `greasy-pizza-box`, `styrofoam-food-container`) dicek transparansinya saat dirender di browser.
> * **Wajib tampilkan label nama (*tooltip*) saat hover/klik** pada setiap item untuk menghindari ambiguitas visual (terutama antara `crumpled-paper` = *"Kertas HVS Bekas"* vs `used-tissue` = *"Tisu Bekas Pakai"*, serta `metallic-tube` = *"Tube Aluminium Bersih"*).

---

## 4. Spesifikasi Teknis & Arsitektur Web

### A. Tech Stack (Tanpa WebGL)
* Gunakan **HTML5 + CSS3 + Vanilla JavaScript** (atau **React + Vite** jika ingin manajemen *state* lebih terstruktur).
* **Hindari WebGL / Unity / Godot** agar ukuran ringan, mudah diedit cepat, dan langsung bisa di-*host* gratis (GitHub Pages / Vercel / Netlify) untuk *testing* responden.

### B. Aturan UI/UX & Layout
* **Rasio Layar Terkunci (`16:9`):** Bungkus area permainan dalam kontainer `aspect-ratio: 16 / 9` yang terpusat di layar.
* **Koordinat Responsif (`%`):** Seluruh posisi item sampah di tiap ruangan **wajib menggunakan persentase (`top: X%; left: Y%`)**, bukan `px`, agar posisi sampah tidak melayang/bergeser di resolusi layar yang berbeda.
* **Trik Visual Tanpa Edit Photoshop:**
  * Berikan `filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45));` pada semua PNG sampah agar terlihat menempel di permukaan.
  * Berikan `cursor: pointer;` dan transisi `transform: scale(1.08);` saat *hover* agar objek interaktif langsung dikenali.
* **Keterbacaan Dialog VN:** Kotak dialog wajib menggunakan latar belakang gelap semi-transparan (misal `rgba(15, 23, 42, 0.85)`) dengan teks putih kontras tinggi agar tetap mudah dibaca di atas foto tumpukan sampah yang ramai.

### C. Manajemen State (`gameState`)
Struktur data minimal yang harus dikelola sistem:
```json
{
  "currentWeek": 1,
  "currentDay": 1,
  "currentRoom": "living_room",
  "totalMistakes": 0,
  "maxMistakes": 3,
  "dailyHistory": {
    "1": { "itemsSorted": [], "mistakes": [] }
  },
  "cleanRecyclables": { "organic": 0, "plasticBottle": 0 },
  "sessionLogs": []
}
```
* **Validasi *Off-by-One*:** Pastikan saat pagi `currentDay >= 3`, sistem membaca data dari `dailyHistory[currentDay - 2]` untuk menampilkan Laporan Evaluasi Petugas.

### D. Fitur Khusus untuk Testing & Pengambilan Data (Wajib Ada)
1. **Debug / Dev Panel Tersembunyi:** Aktifkan lewat parameter URL `?debug=true` atau tombol *shortcut* `F9`. Berisi tombol *Skip to Next Day*, *Trigger Report*, *Jump to Week 2*, dan *Force Bad Ending* untuk mempercepat pengujian alur tanpa harus main dari awal.
2. **Session Analytics & Export Data:** Rekam otomatis data perilaku pemain (waktu mulai/selesai, daftar item yang salah dipilah per hari, total kesalahan, status *Win/Lose*). Di layar *Ending* (*Win* maupun *Lose*), sediakan tombol **"Download Log Hasil (.json)"** atau **"Salin Kode Hasil"** agar data *testing* responden mudah dikumpulkan untuk laporan ujian akhir.