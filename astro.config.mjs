import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://help.nowstore.app',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'NOW Store 說明中心',
      description: '了解如何使用 NOW Store 設定商店、管理商品、處理訂單及與 AI 協作。',
      favicon: '/favicon.svg',
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#ffffff' } },
      ],
      locales: {
        root: { label: '繁體中文', lang: 'zh-TW' },
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Head: './src/components/Head.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      sidebar: [
        { label: '首頁', slug: '' },
        { label: '產品更新', link: 'https://nowstore.app/changelog/', attrs: { target: '_blank', rel: 'noopener noreferrer' } },
        { label: '開始使用', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'AI 協作', items: [{ autogenerate: { directory: 'ai' } }] },
        { label: '商店設定', items: [
          { autogenerate: { directory: 'settings' } },
          { label: '供應商串接', items: [{ autogenerate: { directory: 'providers' } }], collapsed: true },
        ] },
        { label: '商品', items: [{ autogenerate: { directory: 'products' } }] },
        { label: '訂單', items: [{ autogenerate: { directory: 'orders' } }] },
        { label: '顧客', items: [{ autogenerate: { directory: 'customers' } }] },
        { label: '網站設計', items: [{ autogenerate: { directory: 'website' } }] },
        { label: '行銷', items: [{ autogenerate: { directory: 'marketing' } }] },
        { label: '數據分析', items: [{ autogenerate: { directory: 'analytics' } }] },
        { label: '帳號與支援', items: [{ autogenerate: { directory: 'account' } }] },
      ],
    }),
  ],
});
