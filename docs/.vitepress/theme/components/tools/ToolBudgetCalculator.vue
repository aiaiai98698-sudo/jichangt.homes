<script setup lang="ts">
import { ref, computed } from 'vue';
import { plans, brands } from '@data/index';

const selectedBrand = ref('guangsuyun');
const customPrice = ref<string>('25');
const customMonths = ref<string>('12');
const discountRate = ref<string>('1');

const brandPlans = computed(() => plans.filter((p) => p.brandId === selectedBrand.value && p.priceCny !== null));

function pickPlan(price: number | null, cycle: string) {
  if (price === null) return;
  customPrice.value = String(price);
  if (cycle === 'yearly') customMonths.value = '12';
  else if (cycle === 'monthly') customMonths.value = '1';
  else if (cycle === 'quarterly') customMonths.value = '3';
  else if (cycle === 'semi_annual') customMonths.value = '6';
}

const calc = computed(() => {
  const p = Number(customPrice.value);
  const m = Number(customMonths.value);
  const d = Number(discountRate.value);
  if (customPrice.value === '' || customMonths.value === '' || Number.isNaN(p) || Number.isNaN(m) || p <= 0 || m <= 0 || Number.isNaN(d) || d <= 0 || d > 1) {
    return { valid: false, msg: '请输入大于 0 的有效标价、月数及合理折扣系数 (0 < d ≤ 1)。' };
  }
  const actualPay = p * d;
  const equivMonthly = actualPay / m;
  const estAnnual = equivMonthly * 12;
  return {
    valid: true,
    actualPay: actualPay.toFixed(2),
    equivMonthly: equivMonthly.toFixed(2),
    estAnnual: estAnnual.toFixed(2)
  };
});
</script>

<template>
  <div id="budget-calculator" class="st-tool-panel">
    <h3 style="margin-top:0">19.7 套餐预算计算器</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="bc-brand">快速带入品牌在档套餐</label>
        <select id="bc-brand" v-model="selectedBrand">
          <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
        </select>
      </div>
      <div class="st-field">
        <label for="bc-price">套餐周期标价 (¥)</label>
        <input id="bc-price" v-model="customPrice" type="number" min="0.01" step="0.1" />
      </div>
      <div class="st-field">
        <label for="bc-months">单次覆盖月数 (月)</label>
        <input id="bc-months" v-model="customMonths" type="number" min="1" max="60" step="1" />
      </div>
      <div class="st-field">
        <label for="bc-disc">优惠折扣系数 (1=无折, 0.8=8折)</label>
        <input id="bc-disc" v-model="discountRate" type="number" min="0.1" max="1" step="0.05" />
      </div>
    </div>

    <div v-if="brandPlans.length > 0" style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.85rem">
      <button
        v-for="p in brandPlans.slice(0, 6)"
        :key="p.planId"
        type="button"
        class="st-btn-secondary"
        style="padding:0.25rem 0.6rem;font-size:0.78rem"
        @click="pickPlan(p.priceCny, p.billingCycle)"
      >
        带入 {{ p.name }} (¥{{ p.priceCny }})
      </button>
    </div>

    <div v-if="!calc.valid" style="color:var(--st-danger)">{{ calc.msg }}</div>
    <div v-else class="st-grid-3">
      <div class="st-card">
        <span style="font-size:0.8rem;color:var(--st-text-secondary)">单次实际付款总额</span>
        <div class="mono-num" style="font-size:1.35rem;font-weight:800;color:var(--st-amber-hover)">¥{{ calc.actualPay }}</div>
      </div>
      <div class="st-card">
        <span style="font-size:0.8rem;color:var(--st-text-secondary)">折合月均费用</span>
        <div class="mono-num" style="font-size:1.35rem;font-weight:800;color:var(--st-deep-ink)">¥{{ calc.equivMonthly }} / 月</div>
      </div>
      <div class="st-card">
        <span style="font-size:0.8rem;color:var(--st-text-secondary)">预计全年支出参考</span>
        <div class="mono-num" style="font-size:1.35rem;font-weight:800;color:var(--st-steel-grey)">¥{{ calc.estAnnual }} / 年</div>
      </div>
    </div>
    <p style="font-size:0.78rem;color:var(--st-text-secondary);margin:0.6rem 0 0">
      提示：折合月价不等于支持按月分期付款（例如光速云轻量版实付 ¥99/年且不参与优惠码折扣）。
    </p>
  </div>
</template>
