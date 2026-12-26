import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// روی گیت‌هاب این دو مقدار خودکار از تنظیمات Pages پر می‌شوند (deploy.yml)؛
// پس چه با iranmagta.github.io و چه با دامنهٔ اختصاصی، چیزی را اینجا عوض نکنید.
export default defineConfig({
  site: process.env.SITE_URL || 'https://iranmagta.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap()],
});
