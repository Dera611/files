# Panduan Guru – Pasar Ajaib (Tahap a)

## 1. Siapkan Firebase (gratis)
1. Buka console.firebase.google.com → **Add project** → beri nama (mis. pasar-ajaib).
2. Menu **Build → Authentication → Get started → Sign-in method → Anonymous → Enable**.
3. Menu **Build → Realtime Database → Create database** (pilih lokasi Singapore, mode *locked*).
4. Tab **Rules** → hapus isi, tempel isi `database.rules.json` → **Publish**.
5. **Project settings (ikon roda gigi) → Your apps → ikon </> Web** → daftarkan → salin `firebaseConfig`.
6. Tempel nilainya ke `firebase-config.js` (apiKey, authDomain, databaseURL, projectId, appId).

## 2. Hosting gratis
- **Netlify**: buka app.netlify.com/drop, seret seluruh folder ini.
- **GitHub Pages**: unggah folder ke repositori → Settings → Pages → pilih branch main.
- Di Firebase: **Authentication → Settings → Authorized domains** → tambahkan alamat situs Anda.

## 3. Memakai
- Guru buka `alamat-situs/guru.html` → atur → **Buat ruangan** → tulis kode 5 karakter di papan.
- Siswa buka `alamat-situs/` → masukkan kode, nama, tokoh → Masuk.
- Guru menekan **Mulai**. Siswa yang terputus dan masuk lagi dengan kode yang sama kembali ke tempatnya (peramban yang sama).

## Masalah umum
- "Gagal terhubung": periksa `firebase-config.js` dan pastikan Anonymous sign-in aktif.
- Guru tidak bisa membuat ruangan: aturan (Rules) belum dipublikasikan.
- Kode salah: kode memakai huruf besar, tanpa huruf O/I dan angka 0/1.
