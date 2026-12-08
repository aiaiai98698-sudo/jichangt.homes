import type { HeadConfig, TransformContext } from 'vitepress';
import siteConfig from '../../../data/site-config.json';

export function buildCanonicalUrl(relativePath: string): string {
  const normalized = relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '/');
  const pathPart = normalized.startsWith('/') ? normalized : `/${normalized}`;
  const cleanPath = pathPart === '/' ? '/' : (pathPart.endsWith('/') ? pathPart : `${pathPart}/`);
  return `${siteConfig.domain}${cleanPath}`;
}

export function buildPageBreadcrumb(relativePath: string, title: string) {
  const canonical = buildCanonicalUrl(relativePath);
  const items: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '首页',
      item: `${siteConfig.domain}/`
    }
  ];

  const sectionNames: Record<string, string> = {
    recommend: '机场推荐',
    observatory: '性能观测',
    routes: '线路研究',
    brands: '品牌档案',
    reviews: '深度评测',
    pricing: '套餐价格',
    clients: '客户端百科',
    academy: '网络学院',
    intel: '风险情报',
    ai: 'AI 网络专区',
    scenarios: '流媒体与场景',
    compare: '品牌比较',
    tools: '消费决策工具',
    evidence: '事实证据中心',
    offers: '机场转达',
    methodology: '评测方法论',
    about: '关于机场塔',
    'editorial-policy': '编辑原则',
    disclosure: '商业推广披露',
    privacy: '隐私政策',
    terms: '使用条款',
    contact: '联系与纠错',
    changelog: '更新记录',
    sitemap: '网站地图'
  };

  const parts = relativePath
    .replace(/(^|\/)index\.md$/, '')
    .replace(/\.md$/, '')
    .split('/')
    .filter(Boolean);

  if (parts.length >= 1 && sectionNames[parts[0]]) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: sectionNames[parts[0]],
      item: `${siteConfig.domain}/${parts[0]}/`
    });
  }
  if (parts.length >= 2) {
    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      name: title.split('｜')[0].trim(),
      item: canonical
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items
  };
}

export function generateTransformHead(context: TransformContext): HeadConfig[] {
  const { pageData } = context;
  const fm = pageData.frontmatter || {};
  const rel = pageData.relativePath || 'index.md';
  const is404 = rel === '404.md' || fm.layout === '404' || Boolean(fm.is404);
  const canonical = buildCanonicalUrl(rel);
  const title = fm.title || pageData.title || '机场塔｜机场推荐、稳定机场评测与网络线路研究';
  const description =
    fm.description ||
    pageData.description ||
    '机场塔 JichangT：基于真实证据与公开参数的中文机场推荐、性能观测、IEPL/IPLC线路研究与消费决策平台。';

  const head: HeadConfig[] = [];

  // Robots control driven strictly by siteConfig.indexable
  const pageIndexable = siteConfig.indexable && fm.indexable !== false && !is404;
  head.push([
    'meta',
    { name: 'robots', content: pageIndexable ? 'index, follow' : 'noindex, nofollow' }
  ]);

  if (!is404) {
    head.push(['link', { rel: 'canonical', href: canonical }]);
  }

  head.push(['meta', { property: 'og:type', content: rel === 'index.md' ? 'website' : 'article' }]);
  head.push(['meta', { property: 'og:site_name', content: '机场塔 JichangT' }]);
  head.push(['meta', { property: 'og:title', content: title }]);
  head.push(['meta', { property: 'og:description', content: description }]);
  head.push(['meta', { property: 'og:url', content: canonical }]);
  head.push(['meta', { property: 'og:image', content: `${siteConfig.domain}/brand/og-default.png` }]);
  head.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }]);

  const schemas: Record<string, unknown>[] = [];
  if (rel === 'index.md') {
    const gVerify = process.env.SITE_VERIFY_GOOGLE?.trim();
    const bVerify = process.env.SITE_VERIFY_BING?.trim();
    const bdVerify = process.env.SITE_VERIFY_BAIDU?.trim();
    const smVerify = process.env.SITE_VERIFY_SHENMA?.trim();
    if (gVerify) head.push(['meta', { name: 'google-site-verification', content: gVerify }]);
    if (bVerify) head.push(['meta', { name: 'msvalidate.01', content: bVerify }]);
    if (bdVerify) head.push(['meta', { name: 'baidu-site-verification', content: bdVerify }]);
    if (smVerify) head.push(['meta', { name: 'shenma-site-verification', content: smVerify }]);

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${siteConfig.domain}/#organization`,
      name: '机场塔 JichangT',
      url: siteConfig.domain,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.domain}/brand/mark.png`,
        width: 512,
        height: 512
      },
      sameAs: [siteConfig.telegramUrl]
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteConfig.domain}/#website`,
      name: '机场塔 JichangT',
      url: siteConfig.domain,
      inLanguage: 'zh-CN',
      publisher: {
        '@id': `${siteConfig.domain}/#organization`
      }
    });
  } else if (!is404) {
    schemas.push(buildPageBreadcrumb(rel, title));
    const schemaType = fm.schemaType || 'TechArticle';
    schemas.push({
      '@context': 'https://schema.org',
      '@type': schemaType,
      '@id': `${canonical}#schema`,
      headline: title,
      description,
      url: canonical,
      inLanguage: 'zh-CN',
      datePublished: fm.publishedAt || '2026-12-08',
      dateModified: fm.updatedAt || '2026-12-08',
      author: {
        '@type': 'Organization',
        name: '机场塔 JichangT 网络观测编辑部'
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${siteConfig.domain}/#organization`,
        name: '机场塔 JichangT',
        logo: {
          '@type': 'ImageObject',
          url: `${siteConfig.domain}/brand/mark.png`,
          width: 512,
          height: 512
        }
      }
    });
  }

  // Only emit FAQPage if page explicitly declares visible FAQs in frontmatter
  if (Array.isArray(fm.faqs) && fm.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: fm.faqs.map((item: { q: string; a: string }) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  }

  for (const s of schemas) {
    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(s)]);
  }

  return head;
}
