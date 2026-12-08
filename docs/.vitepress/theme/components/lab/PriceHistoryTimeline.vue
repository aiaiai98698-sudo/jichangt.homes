<script setup lang="ts">
import { computed } from 'vue';
import { priceHistory } from '@data/index';
import { formatPriceCny, formatTrafficGb } from '../../utils/formatters';

const props = defineProps<{ brandSlug?: string }>();
const items = computed(() =>
  props.brandSlug ? priceHistory.filter((p) => p.brandId === props.brandSlug) : priceHistory.slice(0, 18)
);
</script>

<template>
  <section class="st-lab" aria-label="Price History Timeline">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Price History Timeline · 历史价格与版本差异档案</h3>
        <div class="st-lab-sub">保留旧摘要价格、2026-08-09 历史多周期表与已归档品牌价格，绝不篡改或静默覆盖</div>
      </div>
      <span class="st-lab-pill">HISTORICAL RECORDS</span>
    </div>

    <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:0.82rem">
        <thead>
          <tr style="border-bottom:1px solid var(--st-lab-grid);color:#D98B36">
            <th style="padding:0.4rem;text-align:left">品牌</th>
            <th style="padding:0.4rem;text-align:left">历史套餐名</th>
            <th style="padding:0.4rem;text-align:left">周期</th>
            <th style="padding:0.4rem;text-align:left">历史标价</th>
            <th style="padding:0.4rem;text-align:left">流量</th>
            <th style="padding:0.4rem;text-align:left">说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in items" :key="p.planId" style="border-bottom:1px solid var(--st-lab-grid)">
            <td style="padding:0.4rem">{{ p.brandName }}</td>
            <td style="padding:0.4rem">{{ p.name }}</td>
            <td style="padding:0.4rem">{{ p.billingLabel }}</td>
            <td class="mono-num" style="padding:0.4rem;color:#D98B36">{{ formatPriceCny(p.priceCny) }}</td>
            <td class="mono-num" style="padding:0.4rem">{{ formatTrafficGb(p.trafficGb) }}</td>
            <td style="padding:0.4rem;color:var(--st-lab-muted)">{{ (p as any).note || '历史归档，不自动视为当前在售' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
