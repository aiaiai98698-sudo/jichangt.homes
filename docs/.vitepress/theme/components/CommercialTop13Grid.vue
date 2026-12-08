<script setup lang="ts">
import { commercialTop13Brands, getAffiliateByBrand, getPlansByBrand } from '@data/index';
import { formatPriceCny, formatTrafficGb } from '../utils/formatters';

function getEntrySummary(slug: string) {
  const plans = getPlansByBrand(slug);
  if (plans.length === 0) return '规格待核实';
  const monthly = plans.find((p) => p.billingCycle === 'monthly');
  if (monthly) {
    return `月付 ${formatPriceCny(monthly.priceCny)} / ${formatTrafficGb(monthly.trafficGb)}`;
  }
  const refPlan = plans[0];
  return `${refPlan.billingLabel} ${formatPriceCny(refPlan.priceCny)} / ${formatTrafficGb(refPlan.trafficGb)}`;
}
</script>

<template>
  <section aria-label="13 家重点商业推荐" style="margin:2.25rem 0">
    <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem">
      <div>
        <span class="mono-num" style="color:var(--st-amber);font-size:0.8rem;font-weight:700">COMMERCIAL DIRECTORY · 固定展示顺序 01–13</span>
        <h2 style="margin:0.2rem 0 0;border:none;padding:0">13 家重点商业推荐品牌</h2>
      </div>
      <a href="/offers/" style="font-size:0.88rem;font-weight:600">进入「机场转达」商业介绍中心 →</a>
    </div>

    <p style="font-size:0.86rem;color:var(--st-text-secondary);margin:0 0 1rem">
      披露说明：以下 01–13 序列为机场塔固定商业编辑展示顺序（极连云位于第 7 位），<strong>不代表客观速度、延迟或稳定性排名</strong>。查看全部 33 家品牌请前往 <a href="/brands/">完整机场品牌档案库</a>。
    </p>

    <div class="st-grid-3">
      <div
        v-for="b in commercialTop13Brands"
        :key="b.slug"
        class="st-card"
        :style="{ borderLeft: `4px solid ${b.accentColor}` }"
      >
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem">
          <span class="mono-num" style="font-weight:800;color:var(--st-amber-hover)">
            #{{ String(b.commercialRank).padStart(2, '0') }}
          </span>
          <span class="st-badge st-badge--vendor_reported">
            {{ b.routeTypes[0] || '线路待核' }}
          </span>
        </div>

        <h3 style="margin:0 0 0.35rem;font-size:1.1rem;color:var(--st-deep-ink)">
          <a :href="`/brands/${b.slug}/`" style="color:inherit">{{ b.name }}</a>
        </h3>
        <div class="mono-num" style="font-size:0.86rem;font-weight:700;color:var(--st-steel-grey);margin-bottom:0.4rem">
          {{ getEntrySummary(b.slug) }}
        </div>
        <p style="font-size:0.83rem;color:var(--st-text-secondary);margin:0 0 0.75rem">{{ b.tagline }}</p>

        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;font-size:0.8rem">
          <a :href="`/reviews/${b.slug}/`" class="st-btn-secondary" style="padding:0.28rem 0.6rem">独立评测</a>
          <a :href="`/offers/${b.slug}/`" class="st-btn-secondary" style="padding:0.28rem 0.6rem">机场转达</a>
          <a
            v-if="getAffiliateByBrand(b.slug)"
            :href="getAffiliateByBrand(b.slug).primaryUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            style="padding:0.28rem 0.55rem;color:var(--st-amber-hover);font-weight:600"
          >
            官网入口↗
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
