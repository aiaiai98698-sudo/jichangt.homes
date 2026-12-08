<script setup lang="ts">
import { ref, computed } from 'vue';
import { plans, brands } from '@data/index';
import { formatPriceCny, formatTrafficGb, formatResetLabel } from '../utils/formatters';

const props = defineProps<{
  defaultMode?: 'monthly' | 'yearly_actual' | 'yearly_equiv' | 'one_time' | 'unit_cost';
}>();

const mode = ref<'monthly' | 'yearly_actual' | 'yearly_equiv' | 'one_time' | 'unit_cost'>(props.defaultMode || 'monthly');

const brandMap = Object.fromEntries(brands.map((b) => [b.slug, b]));

const rows = computed(() => {
  if (mode.value === 'monthly') {
    return plans
      .filter((p) => p.billingCycle === 'monthly' && p.status !== 'historical' && p.priceCny !== null)
      .sort((a, b) => (a.priceCny || 0) - (b.priceCny || 0))
      .slice(0, 25);
  }
  if (mode.value === 'yearly_actual') {
    return plans
      .filter((p) => p.billingCycle === 'yearly' && p.status !== 'historical' && p.priceCny !== null)
      .sort((a, b) => (a.priceCny || 0) - (b.priceCny || 0));
  }
  if (mode.value === 'yearly_equiv') {
    return plans
      .filter((p) => (p.billingCycle === 'yearly' || p.billingCycle === 'yearly_monthly_equiv_ref') && p.status !== 'historical' && p.priceCny !== null)
      .map((p) => ({
        ...p,
        equivMonthly: p.billingCycle === 'yearly' ? (p.priceCny || 0) / 12 : (p.priceCny || 0)
      }))
      .sort((a, b) => a.equivMonthly - b.equivMonthly);
  }
  if (mode.value === 'one_time') {
    return plans
      .filter((p) => p.billingCycle === 'one_time' && p.status !== 'historical' && p.priceCny !== null)
      .sort((a, b) => (a.priceCny || 0) - (b.priceCny || 0));
  }
  // unit_cost (monthly_reset periodic plans with trafficGb > 0)
  return plans
    .filter((p) => p.billingCycle === 'monthly' && p.trafficReset === 'monthly_reset' && p.priceCny && p.trafficGb)
    .map((p) => ({
      ...p,
      unitPrice: (p.priceCny || 0) / (p.trafficGb || 1)
    }))
    .sort((a, b) => a.unitPrice - b.unitPrice)
    .slice(0, 25);
});
</script>

<template>
  <div class="st-tool-panel">
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.85rem">
      <button
        v-for="tab in [
          { k: 'monthly', l: '月付价格榜' },
          { k: 'yearly_actual', l: '年付实付榜' },
          { k: 'yearly_equiv', l: '年付折合月价榜' },
          { k: 'one_time', l: '不限时一次性榜' },
          { k: 'unit_cost', l: '月付单位流量成本榜' }
        ]"
        :key="tab.k"
        type="button"
        :class="mode === tab.k ? 'st-btn-primary' : 'st-btn-secondary'"
        style="padding:0.35rem 0.75rem;font-size:0.83rem"
        @click="mode = tab.k as any"
      >
        {{ tab.l }}
      </button>
    </div>

    <p style="font-size:0.82rem;color:var(--st-text-secondary);margin:0 0 0.75rem">
      客观参数排序规则：严格按实际在档价格/折算公式计算，<strong>不因商业推广顺序改变客观数值排序</strong>；历史归档品牌及缺完整表的仅入门参考单独标示。
    </p>

    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>计费方式</th>
            <th>实际标价</th>
            <th v-if="mode === 'yearly_equiv'">折合月价</th>
            <th v-if="mode === 'unit_cost'">单位成本(元/GB)</th>
            <th>流量 / 周期</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, idx) in rows" :key="r.planId">
            <td class="mono-num">{{ idx + 1 }}</td>
            <td>
              <a :href="`/brands/${r.brandId}/`" style="font-weight:700">{{ brandMap[r.brandId]?.name || r.brandName }}</a>
            </td>
            <td>{{ r.name }}</td>
            <td>{{ r.billingLabel }}</td>
            <td class="mono-num" style="font-weight:700;color:var(--st-amber-hover)">{{ formatPriceCny(r.priceCny) }}</td>
            <td v-if="mode === 'yearly_equiv'" class="mono-num">¥{{ (r as any).equivMonthly.toFixed(2) }}/月</td>
            <td v-if="mode === 'unit_cost'" class="mono-num">¥{{ (r as any).unitPrice.toFixed(3) }}/GB</td>
            <td>{{ formatTrafficGb(r.trafficGb) }} · {{ formatResetLabel(r.trafficReset) }}</td>
            <td>
              <span class="st-badge" :class="r.status === 'limited' ? 'st-badge--historical' : 'st-badge--vendor_reported'">
                {{ r.status === 'limited' ? '限时/限量' : (r.status === 'entry_reference_only' ? '缺完整表参考' : '在档') }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
