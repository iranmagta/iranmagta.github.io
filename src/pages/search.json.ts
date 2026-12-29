import type { APIRoute } from 'astro';
import { site, mission, goals, libraryTypes } from '../site.config';
import { url, getDestinations, getArticles, getFields, getPeople, getEvents, getLibrary } from '../lib';
export const GET: APIRoute = async () => {
  const rows = [
    ...(await getDestinations()).map(({ id, data }) => ({ k: 'گنجینهٔ تمدنی', t: data.title, s: data.summary, x: `${data.place} ${data.era} ${data.titleEn}`, u: url(`/destinations/${id}/`) })),
    ...(await getFields()).map(({ id, data }) => ({ k: 'حوزهٔ فعالیت', t: data.title, s: data.summary, x: data.items.join(' '), u: url(`/activities/${id}/`) })),
    ...(await getArticles()).map(({ id, data, body }) => ({ k: data.kind, t: data.title, s: data.summary, x: body ?? '', u: url(`/articles/${id}/`) })),
    ...(await getPeople()).map(({ data }) => ({ k: 'تمدن‌پژوه', t: data.name, s: data.field, x: `${data.affiliation ?? ''} ${data.city ?? ''} ${data.bio ?? ''}`, u: url('/network/') })),
    ...(await getEvents()).map(({ data }) => ({ k: data.kind, t: data.title, s: data.summary, x: data.place, u: url('/events/') })),
    ...(await getLibrary()).map(({ data }) => ({ k: libraryTypes[data.type].one, t: data.title, s: data.author, x: `${data.publisher ?? ''} ${data.summary ?? ''}`, u: url(`/library/${data.type}/`) })),
    { k: 'بنیاد', t: 'اهداف اصلی بنیاد', s: goals[0], x: goals.join(' '), u: url('/goals/') },
    { k: 'بنیاد', t: 'مأموریت بنیاد', s: 'مأموریت و دامنهٔ فعالیت بنیاد', x: mission, u: url('/mission/') },
    { k: 'صفحه', t: 'شبکهٔ تمدن‌پژوهان', s: 'پژوهشگران تمدن و میراث ایران', x: '', u: url('/network/') },
    { k: 'صفحه', t: 'نشست‌ها و رویدادهای علمی', s: 'نشست، همایش و کارگاه', x: '', u: url('/events/') },
    { k: 'صفحه', t: 'کتابخانه و پژوهش‌های تمدنی', s: 'کتاب، مقاله، پژوهش و پایان‌نامه', x: '', u: url('/library/') },
    { k: 'بنیاد', t: 'داستان ایران مگتا', s: site.slogan, x: '', u: url('/about/') },
    { k: 'بنیاد', t: 'تماس با ایران مگتا', s: site.handle, x: '', u: url('/contact/') },
  ];
  return new Response(JSON.stringify(rows), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
