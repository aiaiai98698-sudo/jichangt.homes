<script setup lang="ts">
import { guangsuyunHomeFixedPlans, getAffiliateByBrand } from '@data/index';
import AffiliateCta from './AffiliateCta.vue';

const gsyAff = getAffiliateByBrand('guangsuyun');
</script>

<template>
  <section aria-label="光速云首页固定四档套餐" style="margin:2rem 0">
    <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem">
      <div>
        <span class="mono-num" style="color:var(--st-amber);font-size:0.8rem;font-weight:700">PRIMARY COMMERCIAL FEATURE · 第一商业主推</span>
        <h2 style="margin:0.2rem 0 0;border:none;padding:0">光速云固定四档套餐（月付 → 年付 → 一次性）</h2>
      </div>
      <a href="/pricing/guangsuyun/" class="st-btn-secondary" style="font-size:0.84rem">查看全部 7 档完整套餐 →</a>
    </div>

    <div class="st-grid-4">
      <div
        v-for="(plan, idx) in guangsuyunHomeFixedPlans"
        :key="plan.name"
        class="st-card"
        style="display:flex;flex-direction:column;justify-content:space-between;border-top:3px solid var(--st-amber)"
      >
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem">
            <span class="mono-num" style="font-size:0.75rem;color:var(--st-text-secondary)">0{{ idx + 1 }} · {{ plan.billingLabel }}</span>
          </div>
          <h3 style="margin:0 0 0.45rem;color:var(--st-deep-ink);font-size:1.08rem">{{ plan.name }}</h3>
          <div class="mono-num" style="font-size:1.55rem;font-weight:800;color:var(--st-amber-hover);margin-bottom:0.4rem">
            {{ plan.priceLabel }}
          </div>
          <div style="font-weight:700;color:var(--st-steel-grey);margin-bottom:0.5rem">{{ plan.trafficLabel }}</div>
          <p style="font-size:0.83rem;color:var(--st-text-secondary);margin:0 0 0.45rem">{{ plan.resetNote }}</p>
          <p style="font-size:0.8rem;color:var(--st-info);margin:0">{{ plan.discountNote }}</p>
        </div>
      </div>
    </div>

    <AffiliateCta
      brand-name="光速云"
      brand-slug="guangsuyun"
      :register-url="gsyAff?.primaryUrl || ''"
      :coupons="gsyAff?.coupons || []"
      review-url="/reviews/guangsuyun/"
      offer-url="/offers/guangsuyun/"
      note="商业主推不等于独立实测速度第一名；轻量版与147永久套餐资料记载不打折，实际结算条件以官网为准。"
    />
  </section>
</template>
