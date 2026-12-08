<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, getPlansByBrand } from '@data/index';
import { formatPriceCny, formatTrafficGb, formatDataStatusLabel } from '../utils/formatters';

const searchQuery = ref('');
const statusFilter = ref<'all' | 'commercial' | 'non_commercial' | 'historical'>('all');
const subFilter = ref<'all' | 'third_party' | 'proprietary_only'>('all');
const evidenceFilter = ref<'all' | 'has_screenshot'>('all');
const sortBy = ref<'archive' | 'commercial'>('archive');

const filteredBrands = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  const list = brands.filter((b) => {
    if (q) {
      const hay = `${b.name} ${b.nameEn} ${b.slug} ${b.tagline} ${b.routeTypes.join(' ')} ${b.protocols.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (statusFilter.value === 'commercial' && b.commercialRank === null) return false;
    if (statusFilter.value === 'non_commercial' && (b.commercialRank !== null || b.operationStatus === 'historical')) return false;
    if (statusFilter.value === 'historical' && b.operationStatus !== 'historical') return false;

    if (subFilter.value === 'third_party' && b.supportsThirdPartySub !== true) return false;
    if (subFilter.value === 'proprietary_only' && b.supportsThirdPartySub !== false) return false;

    if (evidenceFilter.value === 'has_screenshot' && b.screenshotEvidenceIds.length === 0) return false;
    return true;
  });

  if (sortBy.value === 'commercial') {
    return [...list].sort((a, b) => (a.commercialRank ?? 999) - (b.commercialRank ?? 999));
  }
  return list;
});

function entryText(slug: string) {
  const ps = getPlansByBrand(slug);
  if (!ps.length) return '仅历史归档记录';
  const m = ps.find((p) => p.billingCycle === 'monthly') || ps[0];
  return `${m.billingLabel} ${formatPriceCny(m.priceCny)} / ${formatTrafficGb(m.trafficGb)}`;
}
</script>

<template>
  <div class="st-tool-panel" data-pagefind-ignore>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="brand-search">搜索品牌名 / 协议 / 线路</label>
        <input id="brand-search" v-model="searchQuery" type="search" placeholder="如：光速云、极连云、IEPL、VLESS…" />
      </div>
      <div class="st-field">
        <label for="brand-status">品牌分类</label>
        <select id="brand-status" v-model="statusFilter">
          <option value="all">全部 33 家品牌</option>
          <option value="commercial">顶部 13 家商业推荐</option>
          <option value="non_commercial">其他在档非商业库品牌</option>
          <option value="historical">仅历史档案品牌 (4家)</option>
        </select>
      </div>
      <div class="st-field">
        <label for="brand-sub">订阅方式</label>
        <select id="brand-sub" v-model="subFilter">
          <option value="all">全部订阅形态</option>
          <option value="third_party">支持第三方订阅 (Clash等)</option>
          <option value="proprietary_only">仅专属客户端 (不提供订阅)</option>
        </select>
      </div>
      <div class="st-field">
        <label for="brand-ev">截图证据 / 排序</label>
        <select id="brand-ev" v-model="evidenceFilter">
          <option value="all">全部证据状态</option>
          <option value="has_screenshot">仅含实测截图档案 (19家)</option>
        </select>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;font-size:0.85rem;color:var(--st-text-secondary)">
      <span>当前匹配：<strong class="mono-num" style="color:var(--st-deep-ink)">{{ filteredBrands.length }}</strong> 家品牌</span>
      <div style="display:flex;gap:0.5rem">
        <button type="button" class="st-btn-secondary" style="padding:0.25rem 0.65rem;font-size:0.8rem" @click="sortBy = sortBy === 'archive' ? 'commercial' : 'archive'">
          当前排序：{{ sortBy === 'archive' ? '按原始档案序号' : '按商业展示顺序优先' }}
        </button>
        <button
          v-if="searchQuery || statusFilter !== 'all' || subFilter !== 'all' || evidenceFilter !== 'all'"
          type="button"
          class="st-btn-secondary"
          style="padding:0.25rem 0.65rem;font-size:0.8rem"
          @click="searchQuery = ''; statusFilter = 'all'; subFilter = 'all'; evidenceFilter = 'all'"
        >
          重置筛选
        </button>
      </div>
    </div>

    <div v-if="filteredBrands.length === 0" class="st-card" style="text-align:center;padding:2rem">
      <p style="margin:0 0 0.75rem;color:var(--st-steel-grey)">未找到符合当前筛选条件的品牌记录。</p>
      <button type="button" class="st-btn-primary" @click="searchQuery = ''; statusFilter = 'all'; subFilter = 'all'; evidenceFilter = 'all'">
        显示全部 33 家品牌
      </button>
    </div>

    <div v-else class="st-grid-2">
      <div
        v-for="b in filteredBrands"
        :key="b.slug"
        class="st-card"
        :style="{ borderLeft: `4px solid ${b.accentColor}` }"
      >
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.45rem">
          <span class="mono-num" style="font-size:0.78rem;color:var(--st-text-secondary)">
            档案 #{{ String(b.archiveOrder).padStart(2, '0') }}
            <template v-if="b.commercialRank"> · 商业 #{{ String(b.commercialRank).padStart(2, '0') }}</template>
          </span>
          <span
            class="st-badge"
            :class="b.operationStatus === 'historical' ? 'st-badge--historical' : 'st-badge--user_supplied'"
          >
            {{ formatDataStatusLabel(b.operationStatus) }}
          </span>
        </div>

        <h3 style="margin:0 0 0.3rem;font-size:1.12rem;color:var(--st-deep-ink)">
          <a :href="`/brands/${b.slug}/`" style="color:inherit">{{ b.name }}</a>
        </h3>
        <div class="mono-num" style="font-size:0.84rem;font-weight:700;color:var(--st-steel-grey);margin-bottom:0.35rem">
          {{ entryText(b.slug) }} · {{ b.routeTypes.join(' / ') }}
        </div>
        <p style="font-size:0.84rem;color:var(--st-text-secondary);margin:0 0 0.65rem">{{ b.tagline }}</p>

        <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:0.75rem">
          <span v-if="b.screenshotEvidenceIds.length > 0" class="st-badge st-badge--measured">含 {{ b.screenshotEvidenceIds.length }} 张实测图</span>
          <span v-if="b.hasTextSpeedRecord" class="st-badge st-badge--user_supplied">含 10/19 文字记录</span>
          <span v-if="b.supportsThirdPartySub === true" class="st-badge st-badge--vendor_reported">第三方订阅</span>
          <span v-else-if="b.supportsThirdPartySub === false" class="st-badge st-badge--historical">仅专属端</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;font-size:0.83rem">
          <a :href="`/brands/${b.slug}/`" class="st-btn-secondary" style="padding:0.28rem 0.65rem">品牌档案</a>
          <a :href="`/reviews/${b.slug}/`" class="st-btn-secondary" style="padding:0.28rem 0.65rem">独立评测</a>
          <a v-if="b.commercialRank" :href="`/offers/${b.slug}/`" class="st-btn-secondary" style="padding:0.28rem 0.65rem">机场转达</a>
        </div>
      </div>
    </div>
  </div>
</template>
