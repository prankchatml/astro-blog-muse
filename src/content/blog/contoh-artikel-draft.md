---
title: 'Contoh Artikel Draft (Belum Diterbitkan)'
description: 'File contoh untuk menunjukkan cara kerja draft. Artikel ini tidak akan muncul di website selama draft masih true.'
pubDate: 2026-12-24
tags: ['contoh']
draft: true
---

Ini contoh artikel draft. Selama `draft: true` di frontmatter, artikel ini
tidak diterbitkan saat build production dan tidak muncul di daftar artikel,
halaman tag, RSS, maupun sitemap.

Saat menjalankan `npm run dev`, artikel ini tetap bisa dibuka supaya kamu
bisa melihat pratinjaunya sebelum diterbitkan. Kalau sudah siap terbit,
ubah `draft: true` menjadi `draft: false` (atau hapus barisnya), lalu push.
