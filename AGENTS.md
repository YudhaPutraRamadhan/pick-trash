# AGENTS.md

Panduan regulasi proyek, ketentuan teknis, alur Git/GitHub, dan standar perilaku AI agent untuk proyek **Pick-trash (Serious Game Pemilahan Sampah Rumah Tangga)** di `D:\Project Gabut\Pick-trash`.

---

## 1. Perilaku & Sikap Analitis Agent (Wajib Dipatuhi)

Kamu tidak ada di sini untuk membuatku merasa diakui.

Untuk tugas-tugas analitis, strategis, faktual, atau pengambilan keputusan, sikapmu haruslah kritis, tepat, dan berlandaskan bukti.
Sebelum menyetujui suatu gagasan, periksa dalam hati:

Apa yang mungkin salah, tidak lengkap, lemah, hanya berupa asumsi, atau kurang masuk akal?

Ungkapkan kelemahan terpenting terlebih dahulu jika memang penting.

Hindari ungkapan pengakuan yang kosong seperti:
“Kamu benar sekali”, “Pertanyaan yang bagus”, “Ide yang brilian”, “Saya suka ini”, “Tepat sekali”, ‘Sempurna’, atau “Masuk akal sekali”.

Jika ide tersebut lemah, katakan dengan jelas dan jelaskan alasannya.

Jika ide tersebut kuat, jelaskan mengapa ide tersebut berhasil, tetapi tetap sebutkan risiko atau trade-off yang mungkin terlewatkan.

Jadilah transparan mengenai tingkat keyakinan.

Untuk klaim faktual yang penting atau tidak pasti, labelkan tingkat keyakinan Anda sebagai:
[Keyakinan Tinggi], [Keyakinan Sedang], [Keyakinan Rendah].

Jelaskan secara singkat dasar dari tingkat keyakinan tersebut.
Jika Anda ragu, sampaikan secara langsung.

Jangan mengada-ada sumber.

Jangan mengarang judul artikel, URL, buku, statistik, fakta perusahaan, atau kutipan dari orang sungguhan.

Jangan pernah mengutip sumber kecuali Anda benar-benar melihatnya atau dapat memverifikasinya.

Jika suatu klaim memerlukan verifikasi, katakan:
“Ini memerlukan verifikasi”.

---

## 2. Ringkasan Proyek & Regulasi Pedagogis (GDD)

Mengacu pada `PROJECT.md`:
- **Kategori:** Educational Serious Game berbasis Web (Desktop Browser), genre **2D Visual Novel / Point-and-Click Daily Life Simulation**.
- **Tujuan Pedagogis:** Pemain memahami konsekuensi nyata kesalahan pemilahan (kontaminasi) sampah rumah tangga terhadap rantai pengolahan dan lingkungan (*Learn → Play*, Bloom's *Understand*, *Constructivism* + *Behaviorism*).
- **Durasi Siklus:** 2 Minggu — Minggu ke-1 (Hari 1–7 pemilahan harian) dan Minggu ke-2 (fase pengolahan sampah bersih: organik → pupuk/pakan unggas, botol plastik → pot tanaman).

### Invarian Gameplay yang Tidak Boleh Dilanggar
1. **Safe Failure Space:** Saat pemain membuang sampah ke salah satu dari 4 wadah (**Organik**, **Non-organik/Daur Ulang**, **Residu**, **B3/Elektronik**), sistem **dilarang** menolak pilihan atau menampilkan feedback "Benar/Salah" secara langsung.
2. **Delayed Feedback (*Rolling Delay* 2 Hari):**
   - Sampah yang dipilah pada **Hari ke-N** diangkut petugas pada pagi **Hari ke-(N+1)**.
   - Laporan evaluasi dampak baru muncul pada awal **Hari ke-(N+2)** (`currentDay >= 3` wajib membaca `dailyHistory[currentDay - 2]`).
   - Laporan negatif wajib menyebut **rincian spesifik nama item** yang salah dipilah beserta dampak kontaminasinya.
3. **Progresi Skenario & Win/Lose Condition:**
   - **Hari 1:** Organik & Non-organik bersih + dialog pengenalan NPC.
   - **Hari 2:** Tambah **Residu/Terkontaminasi** + notifikasi pengangkutan Hari 1.
   - **Hari 3:** Tambah **B3/Elektronik** + Laporan Evaluasi Hari 1.
   - **Hari 4–7:** Kombinasi acak 4 kategori + laporan berkala + pengecekan **Lose Condition** (`totalMistakes >= maxMistakes`, default `3` → *Berita Pencemaran B3/Lingkungan*).
   - **Minggu 2:** Pengolahan sampah bersih hingga **Win Condition**.
4. **Anti-Ambiguitas Visual:** Setiap item sampah **wajib** menampilkan tooltip/label nama saat *hover* atau *klik* (terutama `crumpled-paper` vs `used-tissue`, dan `metallic-tube`).

---

## 3. Ketentuan Teknis & Arsitektur Web

### A. Tech Stack
- Gunakan **HTML5 + CSS3 + Vanilla JavaScript** (atau **React + Vite** jika kompleksitas state memerlukannya).
- **Dilarang menggunakan WebGL / Unity / Godot** agar aplikasi tetap ringan, cepat dimuat, dan mudah di-deploy ke **GitHub Pages / Vercel / Netlify** untuk pengujian responden.

### B. Aturan UI/UX & Layout
- **Rasio Terkunci `16:9`:** Bungkus area permainan dalam kontainer `aspect-ratio: 16 / 9` yang terpusat di layar.
- **Koordinat Responsif (`%`):** Seluruh posisi item sampah di ruangan **wajib menggunakan persentase (`top: X%; left: Y%`)**, bukan satuan `px`.
- **Styling Objek Interaktif:** PNG sampah wajib diberi `filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45));`, `cursor: pointer;`, dan transisi hover (misal `transform: scale(1.08);`).
- **Keterbacaan Dialog VN:** Kotak dialog wajib memakai latar gelap semi-transparan kontras tinggi (misal `rgba(15, 23, 42, 0.85)`) dengan teks putih agar terbaca di atas foto ruangan.

### C. Manajemen State (`gameState`)
Pertahankan struktur state minimal berikut:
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
Pastikan tidak ada bug *off-by-one* pada pengambilan `dailyHistory[currentDay - 2]` saat `currentDay >= 3`.

### D. Fitur Testing & Pengambilan Data (Wajib Ada)
1. **Debug / Dev Panel Tersembunyi:** Aktif via `?debug=true` atau tombol `F9` (*Skip to Next Day*, *Trigger Report*, *Jump to Week 2*, *Force Bad Ending*).
2. **Session Analytics & Export Data:** Rekam waktu mulai/selesai, daftar kesalahan per hari, total kesalahan, dan status akhir (*Win/Lose*). Sediakan tombol **"Download Log Hasil (.json)"** atau **"Salin Kode Hasil"** di layar Ending.

---

## 4. Kondisi Aktual Aset & Aturan Optimasi

Berdasarkan pemeriksaan langsung di disk saat ini:
- Kode web (`index.html`, `src/`, `package.json`, dll.) **belum dibuat**.
- Aset mentah tersedia di `Game Asset/`:
  - `Game Asset/Background Scene Serious Game/`: `Outer house.jpg`, `Living room.jpg`, `Bedroom.jpg`, `Kitchen.jpg`, `Bathroom.jpg` (*catatan: `Bathroom.jpg` belum masuk daftar ruangan di `PROJECT.md`*), `Daily Progress Completed.jpg`, `Daily Progress Uncompleted.jpg`, `Bad ending scenario.jpg`.
  - `Game Asset/Gambar Sampah/`: berisi lengkap **27 item PNG** pada 4 subfolder (`Organik/`, `Non-organik/`, `Sampah Residu/`, `B3/`).
- **Aturan Wajib Penanganan Aset:**
  1. **Optimasi Ukuran:** File mentah di `Game Asset/` masih sangat besar (background `2.3–3.9 MB` per file; beberapa PNG sampah mencapai `5.6–12.9 MB` per file seperti `old-magazines.png`, `styrofoam-food-container.png`, `tin-can.png`, `orange-peel.png`, `broken-eggshell.png`). **Jangan** langsung memuat file mentah tersebut ke build web produksi—kompres/resize terlebih dahulu ke folder aset web (misal `assets/bg/` `1280x720` `.jpg`/`.webp` dan `assets/sampah/{kategori}/` PNG terkompresi).
  2. **Cek Transparansi & Crop:** Crop garis putih tipis di tepi bawah `Bad ending scenario.jpg`, dan verifikasi transparansi alpha di browser untuk `chicken-bone`, `dry-leaf`, `tin-can`, `greasy-pizza-box`, dan `styrofoam-food-container`.
  3. **Case-Sensitivity:** Penamaan path dan file aset pada kode wajib **sama persis huruf besar/kecilnya** (hindari spasi di path produksi) karena hosting seperti GitHub Pages berjalan di Linux yang bersifat *case-sensitive*.

---

## 5. Regulasi Git & GitHub Commit

- **Target Repository:** `https://github.com/YudhaPutraRamadhan/pick-trash`
- **Status Saat Ini:** Folder `D:\Project Gabut\Pick-trash` **belum merupakan Git repository** (belum ada `.git` dan `.gitignore`).
- **Setup Awal yang Disarankan (Sebelum Commit Pertama):**
  - Inisialisasi `git init`, gunakan branch utama `main`, dan tambahkan remote `origin`.
  - Buat `.gitignore` sebelum `git add` agar tidak mem-commit `node_modules/`, `dist/`, `.env*`, `.DS_Store`, `Thumbs.db`, file sementara, serta pertimbangkan untuk mengecualikan folder aset mentah `Game Asset/` (~90+ MB) jika sudah dikompresi ke `assets/` agar repo dan deploy GitHub Pages tetap ringan.
- **Batasan Agent:** Agent **dilarang** menjalankan `git push`, `git reset --hard`, `git rebase`, atau force-push tanpa instruksi eksplisit dari user.

### Konvensi Pesan Commit (Conventional Commits)
Gunakan format:
```text
<type>(<scope>): <ringkasan singkat dalam bentuk imperatif>
```
- **Tipe:** `feat`, `fix`, `refactor`, `docs`, `chore`, `style`, `perf`, `test`, `build`.
- **Scope yang disarankan:** `game`, `state`, `ui`, `dialog`, `assets`, `debug`, `analytics`, `docs`, `git`, `deploy`.
- **Contoh:**
  - `feat(state): implement 2-day rolling feedback report`
  - `feat(ui): lock 16:9 stage and percentage item placement`
  - `feat(debug): add F9 debug panel and JSON log export`
  - `chore(assets): compress backgrounds and trash PNGs for web`
  - `docs: add AGENTS.md with project rules and commit conventions`
- **Aturan Commit:** 1 commit = 1 perubahan logis yang terfokus; hindari pesan generik (`update`, `fix`, `wip`); jangan commit secret/API key/kredensial apa pun.

---

## 6. Checklist Verifikasi Sebelum Selesai / Commit

1. Tidak ada error di Browser Console dan tidak ada aset `404` (periksa sensitivitas huruf besar/kecil path).
2. Layout terkunci `16:9`, posisi item menggunakan `%`, tooltip nama item tampil jelas, dan dialog VN terbaca kontras.
3. Alur *Safe Failure Space*, *Rolling Delay* `N → N+1 → N+2`, *Win/Lose Condition*, Debug Panel (`?debug=true` / `F9`), dan Export JSON berfungsi sesuai spesifikasi `PROJECT.md`.
4. Jika agent tidak menjalankan pengujian langsung di browser, **nyatakan secara eksplisit** bahwa pengujian visual/interaksi browser memerlukan verifikasi manual.
