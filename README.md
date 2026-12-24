# Portofolio Rio Arales
React + Vite, situs statis (tanpa backend/database).

## Menjalankan (Node.js LTS, VS Code)
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # hasil di folder dist/
    npm run preview   # cek hasil build

## Mengedit
- Semua konten: `src/data/portfolio.js`. Kolom kosong tampil sebagai placeholder.
- Foto/proyek/sertifikat: `public/images/...`; CV: `public/files/cv.pdf`. Setelah menaruh file, isi path-nya.
- Judul, deskripsi, Open Graph: `index.html`. Setelah domain pasti, tambahkan `og:url`, `og:image` (URL penuh, 1200x630) dan `<link rel="canonical">`.

## Deploy (Netlify)
Alamat: https://portofolio.rioarales.tech
- Manual: `npm run build`, lalu tarik folder `dist/` ke halaman Deploys di Netlify.
- Otomatis: hubungkan repository GitHub ini di pengaturan Netlify. Setiap `git push` akan di-build ulang.

DNS (Hostinger): CNAME `portofolio` -> `portofolio-rioarales.netlify.app`.
