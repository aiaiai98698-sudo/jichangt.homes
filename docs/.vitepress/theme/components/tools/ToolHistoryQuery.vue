<script setup lang="ts">
import { ref, computed } from 'vue';
import { evidence, brands } from '@data/index';
import EvidenceBadge from '../EvidenceBadge.vue';

const brandFilter = ref('all');
const batchFilter = ref('all');
const slotFilter = ref('all');

const brandMap = Object.fromEntries(brands.map((b) => [b.slug, b.name]));

const results = computed(() => {
  return evidence.filter((e) => {
    if (brandFilter.value !== 'all' && e.brandSlug !== brandFilter.value) return false;
    if (batchFilter.value !== 'all' && e.batchId !== batchFilter.value) return false;
    if (slotFilter.value !== 'all' && e.timeSlot !== slotFilter.value) return false;
    return true;
  });
});
</script>

<template>
  <div id="history-query" class="st-tool-panel">
    <h3 style="margin-top:0">19.3 历史性能截图与测试条件查询</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="hq-brand">按品牌筛选</label>
        <select id="hq-brand" v-model="brandFilter">
          <option value="all">全部品牌 (含截图档案)</option>
          <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
        </select>
      </div>
      <div class="st-field">
        <label for="hq-batch">按测试批次</label>
        <select id="hq-batch" v-model="batchFilter">
          <option value="all">全部批次</option>
          <option value="batch-2026-08-11">2026-08-11 16 机场批次</option>
          <option value="batch-2026-07-18-19">2026-07-18/19 补充批次</option>
          <option value="guangsuyun-miaoko-2026-08-19">光速云 MiaoKo 5 图档案</option>
        </select>
      </div>
      <div class="st-field">
        <label for="hq-slot">按时段条件</label>
        <select id="hq-slot" v-model="slotFilter">
          <option value="all">全部时段</option>
          <option value="peak_hours">已印晚高峰 (20:00–23:00 CST)</option>
          <option value="daytime_or_evening">白天 / 傍晚</option>
          <option value="early_morning">凌晨</option>
          <option value="unknown">图内未印时间戳</option>
        </select>
      </div>
    </div>

    <div v-if="results.length === 0" class="st-card" style="text-align:center">
      当前组合下无对应原始截图记录。
    </div>

    <div v-else style="display:flex;flex-direction:column;gap:0.65rem">
      <div v-for="ev in results" :key="ev.id" class="st-card" style="padding:0.85rem 1rem">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.35rem">
          <strong>{{ brandMap[ev.brandSlug] || ev.brandSlug }} · {{ ev.originalFile }}</strong>
          <EvidenceBadge :status="ev.dataStatus" :review-status="ev.reviewStatus" />
        </div>
        <div class="mono-num" style="font-size:0.78rem;color:var(--st-text-secondary);margin-bottom:0.3rem">
          时间：{{ ev.testedAt ? ev.testedAt.slice(0, 19).replace('T', ' ') + ' CST' : '图内未印时间' }} · 协议：{{ ev.protocolDisplayed }} · 工具：{{ ev.toolFamily }}
        </div>
        <p style="margin:0 0 0.35rem;font-size:0.86rem">{{ ev.observedHighlights }}</p>
        <a :href="ev.originalUrl" target="_blank" rel="noopener" style="font-size:0.82rem;font-weight:600">打开未改动原图 ↗</a>
      </div>
    </div>
  </div>
</template>
