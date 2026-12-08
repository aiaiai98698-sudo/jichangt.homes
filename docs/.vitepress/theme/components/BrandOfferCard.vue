<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug, getPlansByBrand, getAffiliateByBrand } from '@data/index';
import { formatPriceCny, formatTrafficGb, formatResetLabel } from '../utils/formatters';
import AffiliateCta from './AffiliateCta.vue';

const props = defineProps<{ slug: string }>();

const brand = computed(() => getBrandBySlug(props.slug));
const affiliate = computed(() => getAffiliateByBrand(props.slug));

// Pick up to 3 representative fixed plans (low / mid / high) — zero smart matching!
const representativePlans = computed(() => {
  const all = getPlansByBrand(props.slug);
  if (all.length <= 3) return all;
  const monthly = all.filter((p) => p.billingCycle === 'monthly').sort((a, b) => (a.priceCny || 0) - (b.priceCny || 0));
  const yearly = all.filter((p) => p.billingCycle === 'yearly');
  const oneTime = all.filter((p) => p.billingCycle === 'one_time');
  const picks = [];
  if (monthly[0]) picks.push(monthly[0]);
  if (monthly[Math.floor(monthly.length / 2)] && monthly[Math.floor(monthly.length / 2)] !== monthly[0]) {
    picks.push(monthly[Math.floor(monthly.length / 2)]);
  }
  if (yearly[0]) picks.push(yearly[0]);
  else if (oneTime[0]) picks.push(oneTime[0]);
  return picks.slice(0, 3);
});
</script>

<template>
  <div v-if="brand" class="st-card" :style="{ borderTop: `4px solid ${brand.accentColor}`, marginBottom: '1.5rem' }">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem">
      <span class="mono-num" :style="{ color: brand.accentColor, fontWeight: 800 }">
        AIRPORT TRANSFER · 机场转达 #{{ String(brand.commercialRank || brand.archiveOrder).padStart(2, '0') }}
      </span>
      <span class="st-badge st-badge--vendor_reported">{{ brand.routeTypes.join(' / ') }}</span>
    </div>

    <h2 style="margin:0 0 0.5rem;border:none;padding:0">{{ brand.name }}（{{ brand.nameEn }}）固定代表套餐</h2>
    <p style="font-size:0.9rem;color:var(--st-text-secondary);margin:0 0 1rem">
      {{ brand.tagline }}。固定展示已知代表性套餐（不提供智能化动态选餐或个性化替换）。
    </p>

    <div class="st-grid-3">
      <div v-for="p in representativePlans" :key="p.planId" class="st-card" style="background:var(--st-bg-canvas)">
        <div class="mono-num" style="font-size:0.75rem;color:var(--st-text-secondary)">{{ p.billingLabel }}</div>
        <strong style="display:block;margin:0.25rem 0;color:var(--st-deep-ink)">{{ p.name }}</strong>
        <div class="mono-num" style="font-size:1.35rem;font-weight:800;color:var(--st-amber-hover)">{{ formatPriceCny(p.priceCny) }}</div>
        <div style="font-size:0.86rem;color:var(--st-steel-grey);margin-top:0.25rem">
          流量：{{ formatTrafficGb(p.trafficGb) }} · {{ formatResetLabel(p.trafficReset) }}
        </div>
      </div>
    </div>

    <AffiliateCta
      :brand-name="brand.name"
      :brand-slug="brand.slug"
      :register-url="affiliate?.primaryUrl || ''"
      :coupons="affiliate?.coupons || []"
      :review-url="`/reviews/${brand.slug}/`"
      :note="affiliate?.note"
    />
  </div>
</template>
