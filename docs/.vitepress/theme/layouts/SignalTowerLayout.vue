<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useData, useRoute } from 'vitepress';
import { getSectionSidebar } from '../../config/sidebar';
import { useReadingProgress } from '../composables/useReadingProgress';
import SiteHeader from '../components/SiteHeader.vue';
import SiteFooter from '../components/SiteFooter.vue';
import PagefindSearchModal from '../components/PagefindSearchModal.vue';

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

const { frontmatter, page } = useData();
const route = useRoute();
const searchOpen = ref(false);
const { progress, showBackTop, scrollToTop } = useReadingProgress();

const articleRef = ref<HTMLElement | null>(null);
const tocItems = ref<TocItem[]>([]);
const activeHeadingId = ref<string>('');
const articleChars = ref<number>(0);
let observer: IntersectionObserver | null = null;

const isHome = computed(() => frontmatter.value.layout === 'home' || route.path === '/');
const is404 = computed(() => Boolean(frontmatter.value.is404) || route.path.endsWith('/404.html') || page.value.isNotFound);
const sidebarGroups = computed(() => getSectionSidebar(route.path));
const hasSidebar = computed(() => !isHome.value && !is404.value && sidebarGroups.value.length > 0);

function formatDate(val: unknown): string {
  if (!val) return '2026-12-08';
  if (val instanceof Date) return val.toISOString().slice(0, 10);
  const s = String(val).trim();
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : s;
}

const readingMinutes = computed(() => Math.max(1, Math.round(articleChars.value / 420)));

function refreshArticleMeta() {
  if (typeof window === 'undefined' || !articleRef.value) return;
  if (observer) {
    observer.disconnect();
    observer = null;
  }

  const text = articleRef.value.innerText || '';
  const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  articleChars.value = cjk;

  const headings = Array.from(articleRef.value.querySelectorAll('h2[id], h3[id]')) as HTMLElement[];
  tocItems.value = headings
    .map((h) => ({
      id: h.id,
      text: (h.textContent || '').replace(/#$/, '').trim(),
      level: (h.tagName === 'H3' ? 3 : 2) as 2 | 3
    }))
    .filter((item) => item.id && item.text);

  activeHeadingId.value = tocItems.value[0]?.id || '';

  if (headings.length > 0 && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeHeadingId.value = entry.target.id;
            break;
          }
        }
      },
      { rootMargin: '-84px 0px -65% 0px', threshold: 0.05 }
    );
    headings.forEach((h) => observer?.observe(h));
  }
}

onMounted(async () => {
  await nextTick();
  refreshArticleMeta();
});

watch(
  () => route.path,
  async () => {
    await nextTick();
    setTimeout(refreshArticleMeta, 60);
  }
);

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
});

const breadcrumbs = computed(() => {
  const parts = route.path.split('/').filter(Boolean);
  const labelMap: Record<string, string> = {
    recommend: '机场推荐',
    observatory: '性能观测',
    routes: '线路研究',
    brands: '品牌档案',
    reviews: '深度评测',
    pricing: '套餐价格',
    clients: '客户端百科',
    academy: '网络学院',
    intel: '风险情报',
    ai: 'AI网络专区',
    scenarios: '流媒体场景',
    compare: '品牌比较',
    tools: '消费工具',
    evidence: '事实证据中心',
    offers: '机场转达',
    methodology: '评测方法',
    about: '关于机场塔',
    disclosure: '商业披露',
    'editorial-policy': '编辑原则',
    privacy: '隐私政策',
    terms: '使用条款',
    contact: '联系我们',
    changelog: '更新记录',
    sitemap: '网站地图'
  };
  const crumbs = [{ label: '首页', href: '/' }];
  let acc = '';
  parts.forEach((p, idx) => {
    acc += `/${p}`;
    const isLast = idx === parts.length - 1;
    crumbs.push({
      label: isLast ? (frontmatter.value.shortTitle || frontmatter.value.title?.split('｜')[0] || labelMap[p] || p) : (labelMap[p] || p),
      href: `${acc}/`
    });
  });
  return crumbs;
});
</script>

<template>
  <div class="st-shell">
    <div class="st-progress-bar" :style="{ width: `${progress}%` }" aria-hidden="true" />
    <SiteHeader @open-search="searchOpen = true" />

    <main class="st-main">
      <div v-if="is404" class="st-article-card st-prose" data-pagefind-ignore>
        <h1>404 · 未找到该观测页面</h1>
        <p>请求的路由 <code>{{ route.path }}</code> 不存在或已归档。机场塔不会将失效链接强制跳转到首页，您可通过下方入口检索有效档案：</p>
        <ul>
          <li><a href="/">返回机场塔首页</a></li>
          <li><a href="/brands/">浏览 33 家机场品牌档案库</a></li>
          <li><a href="/recommend/">查看 2026 综合机场推荐指南</a></li>
          <li><a href="/sitemap/">查看 HTML 全站地图</a></li>
        </ul>
      </div>

      <div v-else-if="isHome" data-pagefind-body>
        <Content />
      </div>

      <div v-else class="st-doc-grid" :class="{ 'no-sidebar': !hasSidebar }">
        <aside v-if="hasSidebar" class="st-sidebar" data-pagefind-ignore aria-label="本栏目导航">
          <div v-for="grp in sidebarGroups" :key="grp.heading" class="st-sidebar-group">
            <div class="st-sidebar-title">{{ grp.heading }}</div>
            <a
              v-for="lnk in grp.links"
              :key="lnk.link"
              :href="lnk.link"
              class="st-sidebar-link"
              :class="{ 'is-current': route.path === lnk.link }"
            >
              {{ lnk.label }}
            </a>
          </div>
        </aside>

        <article ref="articleRef" class="st-article-card st-prose" data-pagefind-body>
          <nav class="st-breadcrumb" aria-label="面包屑导航" data-pagefind-ignore>
            <template v-for="(c, idx) in breadcrumbs" :key="c.href">
              <span v-if="idx > 0">/</span>
              <a v-if="idx < breadcrumbs.length - 1" :href="c.href">{{ c.label }}</a>
              <span v-else style="color:var(--st-deep-ink);font-weight:600">{{ c.label }}</span>
            </template>
          </nav>

          <div v-if="frontmatter.updatedAt || frontmatter.dataStatus" class="st-meta-bar" data-pagefind-ignore>
            <span>发布：{{ formatDate(frontmatter.publishedAt) }}</span>
            <span>更新：{{ formatDate(frontmatter.updatedAt) }}</span>
            <span v-if="frontmatter.verifiedAt">资料核实：{{ formatDate(frontmatter.verifiedAt) }}</span>
            <span v-if="articleChars > 0" class="mono-num">正文约 {{ articleChars }} 字 · 预计 {{ readingMinutes }} 分钟</span>
            <span>责任主体：机场塔 JichangT 编辑部</span>
          </div>

          <Content />
        </article>

        <aside class="st-toc" data-pagefind-ignore aria-label="本页章节目录与快捷工具">
          <div v-if="tocItems.length > 0" style="margin-bottom:1.1rem;padding-bottom:0.9rem;border-bottom:1px solid var(--st-border)">
            <div class="st-sidebar-title">本页章节目录</div>
            <nav class="st-toc-list">
              <a
                v-for="item in tocItems"
                :key="item.id"
                :href="`#${item.id}`"
                class="st-toc-link"
                :class="{ 'is-h3': item.level === 3, 'is-active': activeHeadingId === item.id }"
              >
                {{ item.text }}
              </a>
            </nav>
          </div>

          <div class="st-sidebar-title">观测塔快捷工具</div>
          <a href="/tools/" class="st-sidebar-link">10 大消费决策工具</a>
          <a href="/evidence/" class="st-sidebar-link">24 份原始测试证据</a>
          <a href="/pricing/ranking/" class="st-sidebar-link">客观参数价格榜</a>
          <a href="/reviews/guangsuyun/" class="st-sidebar-link">光速云万字旗舰评测</a>
          <a href="/disclosure/" class="st-sidebar-link">商业合作透明披露</a>
          <div style="margin-top:1rem;padding-top:0.85rem;border-top:1px solid var(--st-border);font-size:0.78rem;color:var(--st-text-secondary)">
            遇到价格过期或链接失效？请通过
            <a href="/contact/">内容纠错通道</a> 反馈。
          </div>
        </aside>
      </div>
    </main>

    <SiteFooter />
    <PagefindSearchModal :open="searchOpen" @close="searchOpen = false" />

    <button
      v-if="showBackTop"
      type="button"
      aria-label="返回顶部"
      data-pagefind-ignore
      style="position:fixed;right:1.25rem;bottom:1.25rem;z-index:80;padding:0.55rem 0.85rem;background:var(--st-deep-ink);color:#FAFAF7;border:1px solid var(--st-amber);border-radius:6px;cursor:pointer;font-size:0.82rem;box-shadow:var(--st-shadow-md)"
      @click="scrollToTop"
    >
      ↑ 顶部
    </button>
  </div>
</template>
