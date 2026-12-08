<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue';
import { usePagefind } from '../composables/usePagefind';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: 'close'): void }>();

const inputEl = ref<HTMLInputElement | null>(null);
const selectedSection = ref('全部');
const { query, loading, error, hits, runSearch, ensureLoaded } = usePagefind();

const quickTerms = ['光速云', '极连云', 'IEPL', 'IPLC', '晚高峰', '延迟', '丢包率', '节点超时', '机场价格', 'Clash Verge Rev'];

const sections = computed(() => {
  const s = new Set<string>(['全部']);
  hits.value.forEach((h) => s.add(h.section));
  return Array.from(s);
});

const filteredHits = computed(() => {
  if (selectedSection.value === '全部') return hits.value;
  return hits.value.filter((h) => h.section === selectedSection.value);
});

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await ensureLoaded();
      await nextTick();
      inputEl.value?.focus();
    }
  }
);

function pickQuick(term: string) {
  selectedSection.value = '全部';
  runSearch(term);
}
</script>

<template>
  <div
    v-if="open"
    role="dialog"
    aria-modal="true"
    aria-label="站内全文搜索"
    style="position:fixed;inset:0;z-index:200;background:rgba(23,35,45,0.62);display:flex;justify-content:center;align-items:flex-start;padding:6vh 1rem"
    @click.self="emit('close')"
  >
    <div style="width:min(760px,100%);background:var(--st-bg-surface);border:1px solid var(--st-border-strong);border-radius:10px;box-shadow:var(--st-shadow-md);overflow:hidden;max-height:84vh;display:flex;flex-direction:column;">
      <div style="display:flex;align-items:center;gap:0.65rem;padding:0.9rem 1.1rem;border-bottom:1px solid var(--st-border);background:var(--st-bg-canvas)">
        <span class="mono-num" style="color:var(--st-amber);font-weight:700">SEARCH</span>
        <input
          ref="inputEl"
          type="search"
          :value="query"
          placeholder="搜索机场品牌、客户端、IEPL、晚高峰、丢包率或套餐价格…"
          aria-label="输入搜索关键词"
          style="flex:1;border:none;background:transparent;font-size:1rem;color:var(--st-deep-ink);outline:none"
          @input="runSearch(($event.target as HTMLInputElement).value)"
        />
        <button type="button" class="st-btn-secondary" style="padding:0.3rem 0.65rem" @click="emit('close')">ESC</button>
      </div>

      <div style="padding:0.75rem 1.1rem;border-bottom:1px solid var(--st-border);display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center">
        <span style="font-size:0.78rem;color:var(--st-text-secondary)">高频观测词：</span>
        <button
          v-for="t in quickTerms"
          :key="t"
          type="button"
          style="font-size:0.78rem;padding:0.2rem 0.5rem;border:1px solid var(--st-border);background:var(--st-bg-subtle);border-radius:3px;cursor:pointer;color:var(--st-steel-grey)"
          @click="pickQuick(t)"
        >
          {{ t }}
        </button>
      </div>

      <div v-if="hits.length > 0" style="padding:0.5rem 1.1rem;border-bottom:1px solid var(--st-border);display:flex;flex-wrap:wrap;gap:0.35rem">
        <button
          v-for="sec in sections"
          :key="sec"
          type="button"
          :style="{
            fontSize: '0.76rem',
            padding: '0.2rem 0.55rem',
            borderRadius: '3px',
            cursor: 'pointer',
            border: '1px solid var(--st-border)',
            background: selectedSection === sec ? 'var(--st-deep-ink)' : 'var(--st-bg-surface)',
            color: selectedSection === sec ? '#FAFAF7' : 'var(--st-steel-grey)'
          }"
          @click="selectedSection = sec"
        >
          {{ sec }}
        </button>
      </div>

      <div style="padding:1rem 1.1rem;overflow-y:auto;flex:1">
        <p v-if="error" style="color:var(--st-warn);margin:0">{{ error }}</p>
        <p v-else-if="loading" style="color:var(--st-text-secondary);margin:0">正在检索全站静态索引…</p>
        <p v-else-if="query.trim() && filteredHits.length === 0" style="color:var(--st-text-secondary);margin:0">
          未找到与「{{ query }}」匹配的页面。可尝试缩短关键词，或前往 <a href="/brands/" @click="emit('close')">33 家品牌档案库</a> / <a href="/sitemap/" @click="emit('close')">全站地图</a>。
        </p>
        <p v-else-if="!query.trim()" style="color:var(--st-text-secondary);margin:0;font-size:0.9rem">
          支持中文分词、英文客户端名（Clash Verge Rev / Shadowrocket）、协议与故障关键词检索。
        </p>

        <div v-else style="display:flex;flex-direction:column;gap:0.75rem">
          <a
            v-for="hit in filteredHits"
            :key="hit.url"
            :href="hit.url"
            class="st-card"
            style="display:block;padding:0.85rem 1rem"
            @click="emit('close')"
          >
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.25rem">
              <strong style="color:var(--st-deep-ink)">{{ hit.title }}</strong>
              <span class="st-badge st-badge--vendor_reported">{{ hit.section }}</span>
            </div>
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div style="font-size:0.85rem;color:var(--st-text-secondary)" v-html="hit.excerpt" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
