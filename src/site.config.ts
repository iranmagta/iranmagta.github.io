// همهٔ مشخصات ثابت سایت اینجاست. برای تغییر نام، شعار، منو یا راه‌های تماس فقط همین فایل را ویرایش کنید.
export const site = {
  name: 'بنیاد مگتا',
  fullName: 'بنیاد ملی گردشگری تمدنی ایران',
  nameEn: 'MEGTA Foundation',
  fullNameEn: 'Iran’s National Foundation for Civilizational Tourism',
  slogan: 'با مگتا ایران را با تمام جانت تجربه کن',
  description:
    'مگتا راوی داستان ایران است؛ داستانی که در تار و پود تاریخ، هنر، فرهنگ و ایمان تنیده شده است.',
  handle: '@Iran_magta',

  // هر کدام را پر کنید، خودش در پانویس و صفحهٔ تماس ظاهر می‌شود. خالی‌ها نمایش داده نمی‌شوند.
  contact: { phone: '', email: '', address: '' },
  social: { ایتا: '', بله: '', اینستاگرام: '', تلگرام: '' } as Record<string, string>,

  nav: [
    { label: 'مقصدها', href: '/destinations/' },
    { label: 'خواندنی‌ها', href: '/articles/' },
    { label: 'داستان مگتا', href: '/about/' },
    { label: 'تماس', href: '/contact/' },
  ],
};

// چهار رشتهٔ داستان برند. کلیدها در فایل مقصدها (themes) استفاده می‌شوند.
export const themes = {
  history: { label: 'تاریخ', line: 'از ایلام تا ایلخانان، جایی که پادشاهی‌ها برخاستند', photo: 'persepolis-1' },
  art: { label: 'هنر', line: 'سنگ‌نگاره، کاشی و گنبد؛ کار دست استادان ایرانی', photo: 'soltaniyeh-2' },
  culture: { label: 'فرهنگ', line: 'شیوهٔ زیستن با کویر، آب و همسایه', photo: 'yazd-1' },
  faith: { label: 'ایمان', line: 'از نخستین مسجدها تا حرم امام رضا (ع)', photo: 'imam-reza-1' },
} as const;
export type ThemeKey = keyof typeof themes;
