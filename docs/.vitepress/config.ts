import { defineConfig } from 'vitepress';
import { generateTransformHead } from './config/seo';

export default defineConfig({
  lang: 'zh-CN',
  title: '机场塔 JichangT',
  titleTemplate: ':title',
  description: '机场塔 JichangT — 原创网络观测科技门户：机场推荐、IEPL/IPLC线路研究、历史测速证据与消费决策工具。',
  cleanUrls: false,
  lastUpdated: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#17232D' }]
  ],
  markdown: {
    lineNumbers: false,
    linkify: false
  },
  transformHead(context) {
    return generateTransformHead(context);
  },
  vite: {
    resolve: {
      alias: {
        '@data': new URL('../../data', import.meta.url).pathname,
        '@theme': new URL('./theme', import.meta.url).pathname
      }
    }
  }
});
