# Ballroom (APK)

Aplikasi Android (Capacitor 8, HTML/CSS/JS modular tanpa bundler) untuk reservasi ruangan meeting tim marketing.

## Fitur
- Cek ketersediaan ruangan: sekarang, harian (grid per 30 menit), dan rentang tanggal.
  Di tampilan harian, tiap kegiatan otomatis diberi warna berbeda (kegiatan yang memakai beberapa ruangan berbagi satu warna; garis-garis = menunggu persetujuan), dilengkapi daftar kegiatan hari itu.
- Reservasi dengan deteksi bentrok (jeda antar kegiatan ikut dikunci di server), jam operasional, kapasitas, jeda antar kegiatan, tamu, dan paket konsumsi.
- Tambah Kamar di form reservasi (seperti Tambah Konsumsi): pilih kamar dari Master Kamar, isi jumlah kamar dan jumlah malam; biaya = kamar × malam × harga per malam. Muncul di daftar, detail, laporan rekap, dan ekspor CSV.
- Pencarian di daftar reservasi dan di pilihan tamu; kolom keterangan pada reservasi; data tamu memuat No. Identitas (tidak boleh kembar). Di daftar tamu ada tombol WhatsApp di sisi kanan yang langsung membuka chat ke nomor telepon tamu (nomor 08xx, +62, atau 62 otomatis disesuaikan).
- Edit/jadwal ulang reservasi (tombol berikon pensil), reservasi berulang (setiap hari berurutan atau setiap minggu, 2 sampai 12 kali) dan batalkan seri.
- Notifikasi lokal (bisa diatur per jenis di Pengaturan Fitur): ringkasan check-in hari ini (setiap hari 06.00), ringkasan check-in 7 hari ke depan (setiap Minggu 06.00), "Segera check-in" dan "Segera check-out" 30 menit sebelum kegiatan (ke pemesan). Ikon lonceng di header Beranda membuka daftar yang sama di dalam aplikasi.
- Alur persetujuan oleh approver/admin. Status pelaksanaan (Check-in, No Show, Tidak Hadir, Check-out, Batalkan) diperbarui **manual** oleh staf yang membuat reservasi, kecuali admin mengaktifkan otomatisasi (lihat bawah). No Show dan Tidak Hadir melepas jadwal sehingga ruangan bisa dipesan lagi.
- Otomatisasi (admin, Akun > Pengaturan Fitur > Otomatisasi), semuanya mati secara bawaan:
  - **Check-in otomatis**: reservasi Disetujui menjadi Berlangsung saat jam mulai tiba.
  - **Check-out otomatis**: reservasi Berlangsung menjadi Selesai otomatis 1 jam 15 menit setelah jam selesai bila belum ada yang menekan Check-out.
  - **Reservasi staf disetujui otomatis**: reservasi baru dari role staf langsung berstatus Disetujui.
  Check-in/check-out otomatis hanya memproses reservasi yang mulai setelah pengaturan disimpan, dan dijalankan oleh aplikasi yang sedang terbuka (tiap 30 detik, dan saat aplikasi dibuka kembali). Riwayat (Log) mencatat pelakunya sebagai "Sistem". No Show dan Tidak Hadir tetap manual.
- Role: `admin`, `approver`, `staf`, `manajer` (manajer hanya melihat).
- Data master (ruangan, tamu, user, kategori, tipe kegiatan, paket, kamar), riwayat tamu, laporan bulanan dengan ekspor CSV.
- Backup dan restore data (JSON), tombol Back Android.
- Mode online opsional (Firebase Realtime Database): banyak HP berbagi data real-time dan slot jam dikunci di server.

## Login pertama
`admin` / `admin123`. Aplikasi **memaksa mengganti sandi** ini saat pertama masuk. Sandi disimpan dengan PBKDF2.

## Membuat APK di GitHub
1. Buat repository baru, unggah seluruh isi folder ini (termasuk folder `.github`).
2. **Uji cepat:** tab *Actions* > *Build APK (debug)* > *Run workflow*, lalu unduh artifact `ballroom-debug-apk`.
   APK debug berganti tanda tangan di tiap build, jadi tidak bisa menimpa versi sebelumnya.
3. **Untuk dibagikan:** ikuti bagian Rilis APK di bawah.

## Rilis APK (bertanda tangan, bisa di-update)
1. Di komputer yang punya Java, jalankan `bash scripts/buat-keystore.sh`. **Simpan file `reservasi.jks` dan sandinya** di tempat aman. Bila hilang, pengguna harus uninstall dulu untuk memasang versi berikutnya.
2. Di GitHub: *Settings > Secrets and variables > Actions*, buat 4 secret: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` (nilainya dicetak oleh skrip).
3. Beri tag: `git tag v1.0.0 && git push origin v1.0.0`. Atau *Actions > Release APK (signed) > Run workflow* dan isi nomor versi.
4. APK muncul di halaman **Releases**, tinggal dibagikan tautannya. Repository publik: siapa pun bisa mengunduh. Repository privat: hanya anggota.

## Update APK dari dalam aplikasi
Aplikasi mengecek **GitHub Releases** repository ini (harus publik). Alur: cek versi, unduh APK, buka layar instal Android; pengguna tetap menekan **Instal** dan mengizinkan "Instal aplikasi tidak dikenal" satu kali.
- Rilis versi baru seperti biasa (`git tag v1.1.0 && git push origin v1.1.0`). Nomor tag harus lebih besar dari versi terpasang, dan keystore harus sama.
- Alamat repository terisi otomatis oleh workflow. Admin dapat menggantinya di Akun > tombol gerigi > Sumber Pembaruan.
- Cek otomatis saat aplikasi dibuka, atau manual lewat Akun > Cek pembaruan. Keduanya bisa dimatikan di Pengaturan Fitur.
- Untuk update wajib (tombol Nanti disembunyikan), tulis `[wajib]` di deskripsi Release.
- Bila pemasangan langsung gagal, aplikasi membuka tautan APK lewat browser sebagai cadangan.

## Server bawaan
Aplikasi otomatis terhubung ke server Firebase yang tertanam di `www/js/sync/firebase.js` (konstanta `DEF`) saat pertama dibuka, sehingga pengguna tidak perlu mengisi URL dan kode. Tidak ada menu untuk mengganti atau memutus server di aplikasi; untuk mengganti server, ubah konstanta `DEF` lalu rilis versi baru. Rules Firebase harus memakai kode yang sama (lihat SETUP_SINKRONISASI.md).

## Memasang di HP
Unduh APK dari Releases, buka, izinkan "Instal dari sumber tidak dikenal" bila diminta. Untuk update, pasang APK versi baru di atas yang lama (data tetap, selama tanda tangan sama).

## Multi user dan real-time
Lihat [SETUP_SINKRONISASI.md](SETUP_SINKRONISASI.md). Tanpa langkah ini, data hanya ada di HP masing-masing (localStorage) dan hilang bila aplikasi di-uninstall. Gunakan Backup secara rutin.

## Pengembangan
Aplikasi dipecah menjadi modul CSS dan JS di `www/` (lihat bagian Struktur). Untuk mencoba di komputer: `cd www && python3 -m http.server 8000`, buka `http://localhost:8000`.
Folder `android/` dibuat otomatis oleh workflow (`npx cap add android`) dan tidak disimpan di repo.

## Batasan yang diketahui
- Karena status tidak berubah otomatis, reservasi yang lupa di-update tetap mengunci slotnya (dan muncul peringatan di Reservasi Saya) sampai pembuatnya, atau Admin sebagai cadangan, memperbarui statusnya.
- Role dicek di aplikasi, bukan di server; Firebase dengan kode rahasia cocok untuk tim kecil yang saling percaya.
- Notifikasi dijadwalkan di HP (tanpa internet) untuk 7 hari ke depan setiap kali aplikasi dibuka atau data berubah. Bila aplikasi tidak dibuka lebih dari seminggu, notifikasi berhenti sampai dibuka lagi, dan reservasi baru dari HP lain baru masuk ke jadwal setelah aplikasi menerima datanya. Belum ada notifikasi push saat aplikasi tertutup, misalnya "pengajuan baru" untuk approver; itu butuh Firebase Cloud Messaging dan server.
- Reservasi hanya dalam satu hari (jam operasional tidak melewati tengah malam). Kegiatan multi-hari dibuat lewat reservasi berulang "setiap hari".
- Jam aplikasi disamakan dengan jam server Firebase bila rules mengizinkan `_ts`; zona waktu tetap zona HP.
- Target Android SDK 36 (Android 16) mengikuti Capacitor 8: memenuhi syarat target Google Play sejak 31 Agustus 2026. Build butuh Node 22 dan Java 21 (sudah diatur di workflow). Pembaruan lewat GitHub dan izin pasang APK tetap hanya cocok untuk dibagikan sebagai APK, bukan lewat Play Store.

Lisensi: MIT.

## Struktur

```
www/
  index.html            kerangka: memuat CSS dan JS sesuai urutan
  lisensi-guard.js      penjaga lisensi
  css/
    tokens.css          warna, bentuk, bayangan, token motion
    base.css            tipografi, form, tabel, tata letak
    components.css      kartu, tombol, menu ikon, chip, grid jadwal, saklar
    navigation.css      header, bar bawah, FAB
    overlays.css        modal/sheet, toast, loading, layar masuk
    motion.css          animasi masuk, press, overlay, reduced-motion
  js/
    core/               utils, icons, datetime, store, state, features, router
    data/wilayah.js     provinsi dan kota
    ui/                 motion.js, pickers.js
    features/           auth, settings, updater, backup, notifikasi
    sync/firebase.js    auth Firebase, antrean, kunci jadwal, stream, boot
    views/              home, cek, baru, list, master, riwayat, rekap
    main.js             timer, tombol back, start
```

Semua file JS adalah skrip klasik yang berbagi scope global, jadi **urutan `<script>` di `index.html` penting**: `core/*` dan `ui/motion.js` lebih dulu, lalu `views/*`, dan `main.js` paling akhir. Menambah modul baru berarti membuat file lalu mendaftarkannya di `index.html`.

## Motion

Nilai motion ada di `css/tokens.css` (`--ease-out`, `--spring`, `--d1..d3`, `--stagger`, `--press`) dan dipakai `css/motion.css`:

| Aturan | Penerapan |
|---|---|
| Easing | `ease-out` untuk semua transisi dan animasi masuk |
| Stagger | 50 ms per item (maksimal 8 item) saat tampilan berganti |
| Press | skala 0,96 saat ditekan, kembali dengan spring |
| Durasi | 200 sampai 300 ms |
| Origin | modal, sheet, dan toast keluar dari tombol yang ditekan (`js/ui/motion.js`) |

Animasi masuk hanya berjalan saat berpindah tampilan, bukan pada refresh otomatis. Pengguna dengan pengaturan "kurangi animasi" di HP tidak melihat animasi.
