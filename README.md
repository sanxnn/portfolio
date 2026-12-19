# Portofolio sanxnn

Portofolio satu halaman milik **Muhammad Hasan Al Bukhori** ([@sanxnn](https://github.com/sanxnn)) yang menampilkan pengalaman dan proyek di bidang backend, infrastruktur, jaringan, dan sistem.

Pengunjung dapat menelusuri riwayat pendidikan dan pekerjaan, melihat proyek berdasarkan institusi, serta menemukan daftar keahlian dan tautan kontak. Menu navigasi menandai bagian yang sedang dibaca dan menyediakan pilihan bahasa Indonesia atau Inggris serta tema terang atau gelap.

## Menjalankan secara lokal

Siapkan Git, Node.js 20.9.0 atau lebih baru, dan npm.

```bash
git clone https://github.com/sanxnn/portfolio.git
cd portfolio
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000) atau alamat yang ditampilkan terminal. Konten tersimpan langsung di komponen React sehingga aplikasi dapat dijalankan tanpa menyiapkan database atau berkas `.env`.

## Pemeriksaan dan build

| Perintah | Fungsi |
| --- | --- |
| `npm run lint` | Memeriksa kode dengan ESLint |
| `npx tsc --noEmit` | Memeriksa tipe TypeScript tanpa menghasilkan berkas JavaScript |
| `npm run build` | Membuat build produksi dan menghasilkan halaman utama secara statis |
| `npm start` | Menjalankan server lokal dari hasil build produksi |

Saat membuat build, `next/font` mengunduh Geist dan Geist Mono dari Google Fonts. Pastikan koneksi ke layanan tersebut tersedia.

## Teknologi

- **Next.js 16 App Router, React 19, dan TypeScript** membentuk struktur halaman dan mengelola interaksi.
- **Tailwind CSS 4, shadcn/ui, Radix UI, dan Lucide React** menyediakan gaya, komponen antarmuka, dan ikon.
- **Framer Motion** mengatur animasi teks dan paralaks. **GSAP** menggerakkan bentuk yang mengikuti kursor, **Lenis** menghaluskan guliran, dan **Canvas 2D** menggambar partikel.

## Memperbarui konten

[Halaman utama](src/app/page.tsx) menyusun lima bagian dan mengatur bahasa serta tema awal. Saat mengubah teks, perbarui kedua versi bahasa di komponen terkait.

| Bagian | Berkas | Konten yang dapat diubah |
| --- | --- | --- |
| Hero | [hero.tsx](src/components/sections/hero.tsx) | Judul, perkenalan, dan tombol menuju proyek |
| About | [about.tsx](src/components/sections/about.tsx) | Riwayat di `timeline` dan statistik di `stats` |
| Projects | [projects.tsx](src/components/sections/projects.tsx) | Kelompok institusi, deskripsi proyek, dan teknologi di `groups` |
| Stack | [stack.tsx](src/components/sections/stack.tsx) | Kategori dan daftar keahlian di `categories` |
| Contact | [contact.tsx](src/components/sections/contact.tsx) | Alamat tujuan dan keterangan di `links` |

Statistik jumlah proyek di bagian About diisi secara manual. Menambah entri di Projects tidak otomatis mengubah angka tersebut.

Metadata dan font berada di [layout.tsx](src/app/layout.tsx), sedangkan warna tema terang dan gelap berada di [globals.css](src/app/globals.css). Jika mengubah ID bagian di halaman utama, sesuaikan juga target navigasi di [menu-button.tsx](src/components/menu-button.tsx).
