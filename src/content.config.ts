import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Semua file .md/.mdx di src/content/blog menjadi artikel.
  // Nama file = slug URL, contoh: cara-buat-chat-palsu.md
  //   -> https://blog.prankchatml.my.id/cara-buat-chat-palsu/
  // File yang diawali garis bawah (_contoh.md) tidak dimuat.
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      // draft: true -> artikel tidak diterbitkan saat build production,
      // tapi tetap bisa dilihat saat `npm run dev`.
      draft: z.boolean().default(false),
      // Gambar sampul opsional, relatif terhadap file artikel.
      // Contoh: cover: ./gambar-artikel.png
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { blog };
