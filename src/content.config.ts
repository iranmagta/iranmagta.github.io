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

// حوزه‌های فعالیت بنیاد؛ منوی بزرگ، صفحهٔ اول و صفحهٔ هر حوزه از همین‌جا ساخته می‌شوند
const fields = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fields' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    summary: z.string(),
    photo: z.string(),
    items: z.array(z.string()),
  }),
});

// شبکهٔ تمدن‌پژوهان
const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    field: z.string(), // حوزهٔ پژوهش
    affiliation: z.string().optional(),
    city: z.string().optional(),
    bio: z.string().optional(),
    photo: z.string().optional(), // مثل /images/people/name.webp
    link: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// نشست‌ها و رویدادهای علمی
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    kind: z.string().default('نشست'), // نشست، همایش، کارگاه، وبینار و...
    date: z.coerce.date(), // میلادی؛ در سایت شمسی نشان داده می‌شود
    place: z.string(),
    summary: z.string(),
    link: z.string().optional(), // ثبت‌نام یا گزارش
    draft: z.boolean().default(false),
  }),
});

// کتابخانه: کتاب، مقاله و پژوهش، پایان‌نامه
const library = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/library' }),
  schema: z.object({
    type: z.enum(['books', 'papers', 'theses']),
    title: z.string(),
    author: z.string(),
    publisher: z.string().optional(), // ناشر، مجله یا دانشگاه
    year: z.string().optional(),
    summary: z.string().optional(),
    link: z.string().optional(), // نشانی اثر یا فایل
    draft: z.boolean().default(false),
  }),
});

export const collections = { destinations, articles, fields, people, events, library };
