import { getCollection } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** نشانی داخلی؛ همهٔ لینک‌ها و تصویرها از این می‌گذرند تا سایت زیر هر آدرسی درست کار کند. */
export const url = (path: string) => (/^https?:|^mailto:|^tel:/.test(path) ? path : base + path);

export const getDestinations = async () =>
  (await getCollection('destinations', (e) => !e.data.draft)).sort((a, b) => a.data.year - b.data.year);
export const getArticles = async () =>
  (await getCollection('articles', (e) => !e.data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const getFields = async () => (await getCollection('fields')).sort((a, b) => a.data.order - b.data.order);

export const getPeople = async () =>
  (await getCollection('people', (e) => !e.data.draft)).sort((a, b) => a.data.name.localeCompare(b.data.name, 'fa'));
export const getEvents = async () =>
  (await getCollection('events', (e) => !e.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
export const getLibrary = async (type?: string) =>
  (await getCollection('library', (e) => !e.data.draft && (!type || e.data.type === type))).sort((a, b) => a.data.title.localeCompare(b.data.title, 'fa'));

export const faDate = (d: Date) =>
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' }).format(d);
