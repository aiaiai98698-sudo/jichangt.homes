import { ref } from 'vue';

export interface SearchHit {
  url: string;
  title: string;
  excerpt: string;
  section: string;
}

const sectionNameMap: Record<string, string> = {
  recommend: '机场推荐',
  observatory: '性能观测',
  routes: '线路研究',
  brands: '品牌档案',
  reviews: '深度评测',
  pricing: '套餐价格',
  clients: '客户端百科',
  academy: '网络学院',
  intel: '风险情报',
  ai: 'AI网络',
  scenarios: '场景与流媒体',
  compare: '品牌比较',
  tools: '消费工具',
  evidence: '事实证据',
  offers: '机场转达'
};

function inferSection(url: string): string {
  const seg = url.replace(/^\/+/, '').split('/')[0];
  return sectionNameMap[seg] || '全站内容';
}

export function usePagefind() {
  const query = ref('');
  const loading = ref(false);
  const ready = ref(false);
  const error = ref('');
  const hits = ref<SearchHit[]>([]);
  let pagefindInstance: {
    init?: () => Promise<void>;
    search: (term: string) => Promise<{
      results: Array<{
        data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }>;
      }>;
    }>;
  } | null = null;

  async function ensureLoaded() {
    if (pagefindInstance || typeof window === 'undefined') return;
    try {
      const pfUrl = `${window.location.origin}/pagefind/pagefind.js`;
      // Dynamic runtime import bypassed from Vite static bundling
      const importer = new Function('u', 'return import(u)');
      const mod = await importer(pfUrl);
      if (mod && typeof mod.init === 'function') {
        await mod.init();
      }
      pagefindInstance = mod;
      ready.value = true;
    } catch {
      error.value = '本地全文索引仅在构建产物（npm run build && npm run preview）下加载；开发热更新模式请先执行构建。';
    }
  }

  async function runSearch(term: string) {
    query.value = term;
    const clean = term.trim();
    if (!clean) {
      hits.value = [];
      return;
    }
    loading.value = true;
    error.value = '';
    await ensureLoaded();
    if (!pagefindInstance) {
      loading.value = false;
      return;
    }
    const fallbackSegments = clean.replace(/([\u4e00-\u9fff]{2})(?=[\u4e00-\u9fff]{2})/g, '$1 ').trim();

    async function fetchLoaded(q: string) {
      const res = await pagefindInstance!.search(q);
      const top = res.results.slice(0, 18);
      return Promise.all(top.map((r) => r.data()));
    }

    try {
      let loaded: Array<{ url: string; meta?: { title?: string }; excerpt?: string }> = [];
      try {
        loaded = await fetchLoaded(clean);
      } catch {
        loaded = [];
      }
      if (loaded.length === 0 && fallbackSegments && fallbackSegments !== clean) {
        loaded = await fetchLoaded(fallbackSegments);
      }
      hits.value = loaded.map((d) => ({
        url: d.url,
        title: (d.meta && d.meta.title) || d.url,
        excerpt: d.excerpt || '',
        section: inferSection(d.url)
      }));
    } catch {
      error.value = '搜索执行异常，请重试或刷新页面。';
    } finally {
      loading.value = false;
    }
  }

  return { query, loading, ready, error, hits, runSearch, ensureLoaded };
}
