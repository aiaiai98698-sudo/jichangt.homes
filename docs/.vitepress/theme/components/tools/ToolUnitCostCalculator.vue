<script setup lang="ts">
import { ref, computed } from 'vue';
import { plans, brands } from '@data/index';

const mode = ref<'periodic' | 'one_time'>('periodic');
const customPrice = ref<string>('25');
const customGb = ref<string>('168');

const brandMap = Object.fromEntries(brands.map((b) => [b.slug, b.name]));

const calcUnit = computed(() => {
  const p = Number(customPrice.value);
  const g = Number(customGb.value);
  if (customPrice.value === '' || customGb.value === '' || Number.isNaN(p) || Number.isNaN(g) || p <= 0 || g <= 0) {
    return { valid: false, msg: '价格与流量必须均大于 0。' };
  }
  return { valid: true, perGb: (p / g).toFixed(4), per100Gb: ((p / g) * 100).toFixed(2) };
});

const referenceList = computed(() => {
  if (mode.value === 'periodic') {
    return plans
      .filter((p) => p.billingCycle === 'monthly' && p.trafficReset === 'monthly_reset' && p.priceCny && p.trafficGb)
      .map((p) => ({ ...p, unit: (p.priceCny as number) / (p.trafficGb as number) }))
      .sort((a, b) => a.unit - b.unit)
      .slice(0, 12);
  }
  return plans
    .filter((p) => p.billingCycle === 'one_time' && p.trafficReset === 'total_one_time' && p.priceCny && p.trafficGb)
    .map((p) => ({ ...p, unit: (p.priceCny as number) / (p.trafficGb as number) }))
    .sort((a, b) => a.unit - b.unit)
    .slice(0, 12);
});
</script>

<template>
  <div id="unit-cost" class="st-tool-panel">
    <h3 style="margin-top:0">19.9 单位流量成本计算器（周期与一次性严格分离）</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="uc-mode">计费模式分类</label>
        <select id="uc-mode" v-model="mode">
          <option value="periodic">周期性月重置套餐</option>
          <option value="one_time">一次性总流量包（不限时）</option>
        </select>
      </div>
      <div class="st-field">
        <label for="uc-price">实际支付金额 (¥)</label>
        <input id="uc-price" v-model="customPrice" type="number" min="0.01" step="0.1" />
      </div>
      <div class="st-field">
        <label for="uc-gb">对应有效流量 (GB)</label>
        <input id="uc-gb" v-model="customGb" type="number" min="0.1" step="1" />
      </div>
    </div>

    <div v-if="!calcUnit.valid" style="color:var(--st-danger);margin-bottom:0.85rem">{{ calcUnit.msg }}</div>
    <div v-else class="st-card" style="margin-bottom:1rem">
      当前测算单价：<strong class="mono-num" style="color:var(--st-amber-hover)">¥{{ calcUnit.perGb }} / GB</strong>
      （约 <strong class="mono-num">¥{{ calcUnit.per100Gb }} / 100GB</strong>）
    </div>

    <p style="font-size:0.82rem;color:var(--st-text-secondary);margin:0 0 0.5rem">
      {{ mode === 'periodic' ? '在档月付套餐按元/GB客观对照（前12项）：' : '在档一次性总流量包按元/GB客观对照（不可与月重置套餐直接混排）：' }}
    </p>
    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr><th>品牌</th><th>套餐</th><th>标价</th><th>流量</th><th>单位成本 (元/GB)</th></tr>
        </thead>
        <tbody>
          <tr v-for="r in referenceList" :key="r.planId">
            <td>{{ brandMap[r.brandId] || r.brandName }}</td>
            <td>{{ r.name }}</td>
            <td class="mono-num">¥{{ r.priceCny }}</td>
            <td class="mono-num">{{ r.trafficGb }}GB</td>
            <td class="mono-num" style="font-weight:700;color:var(--st-amber-hover)">¥{{ r.unit.toFixed(3) }}/GB</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
