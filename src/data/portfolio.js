// SATU-SATUNYA FILE KONTEN. String kosong ('') = belum diisi, tampil sebagai placeholder.
// Aset: taruh di folder public/, lalu tulis path diawali "/" (contoh: '/images/profile/rio.webp').
export const portfolioData = {
  personal: {
    name: 'Rio Arales', initials: 'RA', role: 'Junior Fullstack Developer',
    location: 'Bandung, Jawa Barat', availability: 'Terbuka untuk peluang kerja',
    profileImage: '/images/profile/rio-web.jpg', avatar: '/images/profile/avatar.jpg', cv: '/files/cv.pdf',
    email: 'rioarales7@gmail.com', whatsapp: '6285691716325',            // WhatsApp: 62812xxxx (tanpa + atau spasi)
    instagram: 'https://instagram.com/Rioarales', linkedin: 'https://www.linkedin.com/in/rio-arales-690660261/', github: 'https://github.com/rioarales7-web', // URL lengkap https://...
    intro: 'Saya membangun aplikasi web yang fungsional dan responsif, dengan bekal desain grafis untuk memperhatikan tampilan dan keterbacaan.',
    about: 'Junior Fullstack Developer yang tertarik membangun aplikasi web fungsional dan responsif, dari antarmuka hingga pengelolaan data.',
    designNote: 'Latar belakang Graphic Design menjadi nilai tambah dalam tipografi, layout, komunikasi visual, dan pertimbangan UI/UX.',
  },
  skills: [
    { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'REST API', 'CRUD'] },
    { group: 'Database', items: ['MySQL'] },
    { group: 'Tools', items: ['Git/GitHub', 'VS Code', 'PuTTY', 'SSH', 'Basic server administration'] },
    { group: 'Design', items: ['Layout', 'Visual Branding', 'Tipografi', 'Editing Foto', 'Photoshop (dasar)', 'Illustrator (dasar)', 'Canva (dasar)', 'Figma (dasar)'] },
  ],
  // categories: Frontend | Fullstack | Backend | Design. Lengkapi description, stack, image, demo, github.
  projects: [
    { title: 'Agro Maritim', categories: ['Frontend', 'Fullstack'], description: 'Website untuk memasarkan hasil nelayan, peternakan, dan pertanian ke pembeli lokal dan internasional, dengan login, katalog produk, dan alur pemesanan sampai pembayaran.', stack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL'], image: '/images/projects/agro-maritim.jpg', demo: 'https://wnr-5-project-pbl-batch-c73eb.containers.snapdeploy.app', github: '' },
    { title: 'Agency', categories: ['Frontend'], description: 'Proyek frontend website agency. Saat ini hanya dijalankan di localhost dan belum di-hosting.', stack: [], image: '/images/projects/agency.jpg', demo: '', github: '', note: 'Hanya dijalankan di localhost' },
    { title: 'Barangbaik', categories: ['Frontend'], description: 'Website donasi barang bekas layak pakai untuk yayasan. Saat ini hanya dijalankan di localhost dan belum di-hosting.', stack: [], image: '/images/projects/barangbaik.jpg', demo: '', github: '', note: 'Hanya dijalankan di localhost' },
    { title: 'Sekolah_db', categories: ['Backend'], description: 'REST API untuk data siswa: tambah, lihat, ubah, dan hapus, dengan struktur model, controller, dan route.', stack: ['Node.js', 'Express.js', 'MySQL'], image: '/images/projects/sekolah-db.jpg', demo: '', github: '', note: 'Hanya dijalankan di localhost' },
    { title: 'db_agro_ekspor', categories: ['Backend'], description: 'Database untuk Agro Maritim yang menyimpan pengguna, produk komoditas, order, pembayaran, dan pengiriman ekspor.', stack: ['MySQL'], image: '/images/projects/db-agro-ekspor.jpg', demo: '', github: '', note: false },
    { title: 'Desain Kegiatan TK Alharaki', categories: ['Design'], description: 'Kegiatan sebagai Graphic Designer di tingkat TK: branding dan promosi sekolah, poster kegiatan, materi edukasi, dan konten visual ramah anak.', stack: [], image: '', demo: '', github: '', note: false },
    { title: 'Goldenstar Alharaki', categories: ['Design'], description: 'Turut serta dalam proyek acara penghargaan bagi siswa TK–SMA, guru, dan manajemen Alharaki yang berprestasi, di lingkungan sendiri maupun lomba tingkat Jabodetabek, nasional, dan internasional.', stack: [], image: '', demo: '', github: '', note: false },
  ],
  experience: [
    { period: '25 Nov — 22 Des 2026', role: 'Magang — Backend, Database, dan QC', organization: 'PT. Netkrom Solusindo', detail: 'Mengerjakan bagian backend, database, dan quality control (QC) selama satu bulan (20 hari kerja, Sabtu–Minggu libur). Perusahaan ini mengelola dan membuat aplikasi rumah sakit, sehingga database, backend, dan detail pekerjaan bersifat rahasia dan tidak boleh disebarluaskan.' },
    { period: 'Pelatihan', role: 'Fullstack Web Development — Training/Internship', organization: 'BBPVP Bandung', detail: 'Sertifikat menunggu penerbitan.' },
    { period: '2022 — 2024', role: 'Graphic Designer', organization: 'Alharaki (Preschool/TK), Yayasan Akbar', detail: 'Desain branding dan promosi sekolah, poster kegiatan, materi edukasi, konten visual ramah anak, dan materi komunikasi sekolah. Turut serta dalam proyek penghargaan Goldenstar Alharaki.' },
    { period: '2023 — Sekarang', role: 'Freelance / Proyek Mandiri', organization: 'Desain Grafis', detail: 'Poster, banner, konten media sosial, mockup, dan pengembangan konsep desain.' },
  ],
  education: [{ period: '2016 — 2019', title: 'SMA Tunas Bahari', program: 'Padang, Sumatera Barat', detail: '' }],
  // Ganti title dengan judul asli di dokumen. image: '/images/certificates/nama.jpg'
  certificates: [
    { title: 'Certificate of Skill Mastery — Graphic Design', category: 'Design', issuer: 'MySkill', year: '2023', image: '/images/certificates/graphic-design.jpg' },
    { title: 'Certificate of Professional Skill — Accounting, Finance and Tax', category: 'Accounting', issuer: 'MySkill', year: '2023', image: '/images/certificates/accounting.jpg' },
    { title: 'Certificate of Skill Mastery — Microsoft Excel', category: 'Office', issuer: 'MySkill', year: '2023', image: '/images/certificates/excel.jpg' },
    { title: 'Certificate of Skill Specialization — Fundamental Desain Grafis', category: 'Design', issuer: 'MySkill', year: '2023', image: '/images/certificates/fundamental.jpg' },
    { title: 'Certificate of Skill Specialization — Adobe Photoshop', category: 'Design', issuer: 'MySkill', year: '2023', image: '/images/certificates/photoshop.jpg' },
    { title: 'Certificate of Skill Specialization — Adobe Illustrator', category: 'Design', issuer: 'MySkill', year: '2023', image: '/images/certificates/illustrator.jpg' },
  ],
  pending: [
    { title: 'Fullstack Web Development', issuer: 'BBPVP Bandung' },
    { title: 'BNSP Certification', issuer: 'BNSP' },
    { title: 'Sertifikat Magang', issuer: 'PT. Netkrom Solusindo' },
  ],
}