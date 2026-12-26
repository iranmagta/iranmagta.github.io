import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const destinations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destinations' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string(),
    summary: z.string(),
    year: z.number(), // سال میلادی برای ترتیب زمانی؛ پیش از میلاد منفی
    when: z.string(), // آنچه کنار نام دیده می‌شود
    whenEn: z.string(),
    era: z.string(),
    place: z.string(),
    unesco: z.string().optional(),
    themes: z.array(z.enum(['history', 'art', 'culture', 'faith'])),
    drawing: z.string().optional(), // نام فایل در src/drawings بدون پسوند
    // نام عکس‌ها از src/photos/photos.json؛ نخستین عکس، عکس اصلی صفحه است
    photos: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['یادداشت', 'راهنما', 'خبر', 'رویداد']).default('یادداشت'),
    photo: z.string().optional(),
    photoCredit: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { destinations, articles };
