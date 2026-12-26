// عکس‌ها در src/photos هستند و مشخصاتشان در src/photos/photos.json.
// هنگام ساخت سایت خودکار کوچک و به WebP تبدیل می‌شوند؛ عکس را با همان کیفیت اصلی بگذارید.
import type { ImageMetadata } from 'astro';
import data from './photos/photos.json';

export interface Photo { file: string; alt: string; by: string; license: string; licenseUrl: string; source: string }
const files = import.meta.glob<ImageMetadata>('./photos/*.{jpg,jpeg,png,webp}', { import: 'default', eager: true });

export const photos = data as Record<string, Photo>;
export function photo(name?: string) {
  if (!name) return undefined;
  const p = photos[name];
  const src = p && files[`./photos/${p.file}`];
  if (!src) throw new Error(`عکس «${name}» در src/photos/photos.json یا پوشهٔ src/photos پیدا نشد.`);
  return { ...p, src };
}
