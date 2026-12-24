# MLBB Chat Blog

Template blog [Astro](https://astro.build) untuk `blog.prankchatml.my.id`,
blog pendukung [MLBB Chat Prank Generator](https://prankchatml.my.id).
Tampilannya meneruskan bahasa visual website utama (hitam, Geist + Geist
Mono, motif chat in-game `[Semua]`), hasilnya statis, dan secara default
tidak mengirim JavaScript ke pengunjung.

## Fitur

- Artikel Markdown/MDX dengan validasi frontmatter (content collections)
- URL artikel bersih: `blog.prankchatml.my.id/judul-artikel/`
- Daftar artikel + paginasi (`/artikel/`, `/artikel/2/`, …)
- Halaman tag (`/tag/`, `/tag/nama-tag/`)
- Artikel terkait, navigasi artikel sebelum/sesudah, daftar isi otomatis
- Draft: artikel `draft: true` tidak diterbitkan di production
- RSS (`/rss.xml`), sitemap (`/sitemap-index.xml`), `robots.txt`
- SEO: canonical, Open Graph, Twitter Card, JSON-LD `Blog`/`BlogPosting`
- Gambar sampul opsional dengan optimasi gambar Astro
- Halaman 404 dan halaman Tentang
- Header keamanan + cache untuk Cloudflare Pages (`public/_headers`)

## Menjalankan secara lokal

Butuh Node.js **22.23.4+**.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil build di folder dist/
npm run preview  # pratinjau hasil build
npm run check    # cek tipe TypeScript/Astro
```

## Menulis artikel baru

Buat file Markdown baru di `src/content/blog/`. **Nama file menjadi slug
URL**, jadi pakai huruf kecil dan tanda hubung, misalnya
`cara-mengatasi-lag.md` → `/cara-mengatasi-lag/`.

```markdown
---
title: 'Judul Artikel'
description: 'Ringkasan 1–2 kalimat untuk daftar artikel dan SEO.'
pubDate: 2026-12-24
updatedDate: 2026-12-25 # opsional
tags: ['tutorial', 'mobile-legends']
draft: false # true = belum diterbitkan
# cover: ./gambar-sampul.png   # opsional, relatif terhadap file artikel
# coverAlt: 'Keterangan gambar' # opsional
---

Isi artikel dalam Markdown. Judul bagian pakai `##` dan `###` supaya
daftar isi otomatis terbentuk.
```

Catatan:

- Slug yang sudah dipakai halaman bawaan tidak boleh dipakai artikel:
  `artikel`, `tag`, `tentang`, `rss.xml`, `404`.
- File yang diawali garis bawah (`_catatan.md`) tidak dimuat sebagai artikel.
- Contoh draft ada di `src/content/blog/contoh-artikel-draft.md`.

## Deploy ke Cloudflare Pages

1. Push repo ini ke GitHub.
2. Di Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** →
   hubungkan repo ini.
3. Isi pengaturan build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** 22.23.4 (sudah diatur lewat `.node-version`)
4. Setelah deploy pertama berhasil, buka **Custom domains** dan tambahkan
   `blog.prankchatml.my.id`. Kalau DNS domain ada di Cloudflare, record-nya
   dibuat otomatis; kalau tidak, tambahkan CNAME `blog` ke alamat
   `*.pages.dev` proyek ini.
5. Daftarkan domain di Google Search Console sebagai **domain property**
   supaya blog dan website utama terpantau dalam satu tempat, lalu kirim
   sitemap `https://blog.prankchatml.my.id/sitemap-index.xml`.

Setiap push ke branch `main` akan men-deploy ulang secara otomatis.

## Mengubah konfigurasi

- Judul, deskripsi, dan tautan website utama: `src/consts.ts`
- Domain situs (canonical/sitemap/RSS): `site` di `astro.config.mjs`
  — ubah juga `SITE_URL` di `src/consts.ts` dan sitemap di
  `public/robots.txt` kalau domain berganti.
- Skema frontmatter artikel: `src/content.config.ts`
- Tampilan: `src/styles/global.css`, `src/layouts/BaseLayout.astro`,
  dan komponen di `src/components/`

## Struktur proyek

```text
public/                 file statis (favicon, robots.txt, _headers)
src/
  components/           PostCard, TagList, CtaGenerator
  content/blog/         artikel Markdown/MDX
  layouts/              BaseLayout (header, footer, meta SEO)
  lib/posts.ts          helper artikel, tag, waktu baca
  pages/
    index.astro         beranda
    [...slug].astro     halaman artikel (/judul-artikel/)
    artikel/[...page].astro  arsip artikel dengan paginasi
    tag/                daftar tag dan artikel per tag
    tentang.astro       halaman tentang
    404.astro
    rss.xml.js          feed RSS
  styles/global.css
  consts.ts             konfigurasi situs
  content.config.ts     skema content collection
astro.config.mjs
```
