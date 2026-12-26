import { getCollection } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** نشانی داخلی؛ همهٔ لینک‌ها و تصویرها از این می‌گذرند تا سایت زیر هر آدرسی درست کار کند. */
export const url = (path: string) => (/^https?:|^mailto:|^tel:/.test(path) ? path : base + path);

export const getDestinations = async () =>
  (await getCollection('destinations', (e) => !e.data.draft)).sort((a, b) => a.data.year - b.data.year);
export const getArticles = async () =>
  (await getCollection('articles', (e) => !e.data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const faDate = (d: Date) =>
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' }).format(d);
