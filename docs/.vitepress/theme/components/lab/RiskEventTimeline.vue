<script setup lang="ts">
import { computed } from 'vue';
import { riskEvents } from '@data/index';

const props = defineProps<{ brandSlug?: string }>();
const items = computed(() =>
  props.brandSlug ? riskEvents.filter((e) => e.brandId === props.brandSlug) : riskEvents
);
</script>

<template>
  <section class="st-lab" aria-label="Risk Event Timeline">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Risk Event Timeline · 有据风险与资料冲突时间轴</h3>
        <div class="st-lab-sub">只记录具备原始文档来源的价格冲突、归档状态与日期复核事件，绝不臆测品牌负面</div>
      </div>
      <span class="st-lab-pill">{{ items.length }} DOCUMENTED EVENTS</span>
    </div>

    <div style="display:flex;flex-direction:column;gap:0.65rem">
      <div
        v-for="ev in items"
        :key="ev.eventId"
        style="padding:0.75rem 0.9rem;background:var(--st-lab-surface);border-left:3px solid #D98B36;border-radius:4px"
      >
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.25rem">
          <strong style="color:#FAFAF7">{{ ev.brandName }} · {{ ev.eventType }}</strong>
          <span class="mono-num" style="font-size:0.76rem;color:#D98B36">{{ ev.eventDate }} · {{ ev.currentStatus }}</span>
        </div>
        <p style="margin:0;font-size:0.84rem;color:#D9DEE2">{{ ev.description }}</p>
      </div>
    </div>
  </section>
</template>
