# Sinkronisasi Online (multi user dan real-time)

1. Buka console.firebase.google.com, Add project, matikan Google Analytics.
2. Build > Realtime Database > Create Database (lokasi Singapore), mulai dengan locked mode.
3. Salin Database URL dari halaman Data, misalnya `https://nama-proyek-default-rtdb.asia-southeast1.firebasedatabase.app`.
4. Tab Rules, ganti seluruh isinya dengan isi file `firebase-rules.json` (ada di folder ini), lalu Publish. Rules ini memakai Firebase Authentication dan sudah memuat `.indexOn` untuk `rsv`. Ganti `reservasi_2026` di seluruh file bila Anda memakai kode lain (sama dengan `DEF.k` di `www/index.html`).

5. Isi `DEF.u` (URL) dan `DEF.k` (kode) di `www/js/sync/firebase.js` dengan URL dan kode yang sama dengan Rules, lalu rilis APK. Semua HP otomatis terhubung saat pertama dibuka; tidak ada menu untuk mengganti server di aplikasi.
6. Login pertama dengan akun admin awal, lalu segera ganti sandi di menu Akun dan buat akun untuk pengguna lain.

Catatan keamanan: pembacaan data butuh login akun aktif, dan penulisan dibatasi oleh Rules menurut peran. Data master, daftar user, dan akun hanya bisa diubah admin; data perusahaan/instansi tidak bisa diubah manajer, dan hanya bisa diubah oleh pembuatnya (field `dibuat`) atau admin, jadi Rules baru wajib dipublikasikan ulang; user biasa hanya bisa mengubah datanya sendiri (peran, status aktif, dan username tidak bisa diganti sendiri). Node `login` bisa dibaca tanpa login karena dipakai untuk mencari akun saat masuk. Hash sandi (PBKDF2) tersimpan di database, jadi akses admin perlu dijaga.

## Hemat kuota (v19)
- Aplikasi hanya menstream reservasi 30 hari terakhir dan semua yang akan datang. Riwayat Instansi dan Laporan Rekap mengambil data lama dari server saat dibuka (muncul tulisan "Memuat data lama...").
- Data master (user, ruangan, paket, kamar, kategori, tipe, instansi, pengaturan) tidak di-stream lagi. Aplikasi memeriksanya dengan ETag: bila tidak berubah, server membalas 304 dan hampir tidak ada data yang diunduh. Perubahan data master dari HP lain muncul paling lambat sekitar 3 menit. Bila ETag tidak terbaca di perangkat, aplikasi otomatis kembali ke mode stream seperti sebelumnya.
- Baris `".indexOn": ["tgl", "inst"]` di node `rsv` pada Rules (sudah ada di `firebase-rules.json`) wajib ada. Tanpa `tgl`, aplikasi memuat semua reservasi dan menampilkan pengingat. Tanpa `inst`, Riwayat Instansi hanya menampilkan data yang sudah ada di HP.
- Admin yang online otomatis menghapus kunci jam (`lock`) yang sudah lewat 3 hari, maksimal sekali sehari.
- Di Firebase Console (Blaze), pasang Budget alert untuk berjaga-jaga.

## Backup
Admin sebaiknya rutin memakai Akun > Backup data. File backup bisa dipulihkan lewat Akun > Restore dari file (bila terhubung ke server, data server ikut diganti).

## Lisensi perangkat (v22)
- Aplikasi memeriksa lisensi lewat `www/lisensi-guard.js` (pengaturan di baris `window.LISENSI` pada `www/index.html`: `app` = kode aplikasi di database, `wa` = nomor WhatsApp admin format 62...). Perangkat baru otomatis terdaftar sebagai trial (bawaan 30 hari).
- Publish ulang `firebase-rules.json` (sudah memuat blok `lisensi`). Admin aplikasi ini bisa membaca dan menulis node `lisensi`.
- Atur lewat Firebase Manager: tambahkan koneksi ke database ini (mode Rahasia database), ketuk database, tab Perangkat. Di sana Anda bisa mengaktifkan/menonaktifkan perangkat, mengatur Trial atau Permanen, atau menonaktifkan seluruh aplikasi.
- Saat trial habis atau perangkat/aplikasi dinonaktifkan, aplikasi menampilkan layar terkunci dengan ID perangkat dan tombol Hubungi Admin (WhatsApp, pesan sudah berisi alasan dan ID perangkat).
- Tanpa internet, aplikasi tetap jalan sampai 72 jam dari pemeriksaan terakhir, lalu meminta koneksi.
