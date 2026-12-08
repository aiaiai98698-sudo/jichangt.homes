<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug, getTextPerfByBrand, getEvidenceByBrand } from '@data/index';

const props = defineProps<{ brandSlug?: string }>();
const slug = computed(() => props.brandSlug || 'guangsuyun');
const brand = computed(() => getBrandBySlug(slug.value));
const rows = computed(() => getTextPerfByBrand(slug.value));
const evs = computed(() => getEvidenceByBrand(slug.value));

const maxMbps = computed(() => {
  const vals = rows.value.map((r) => r.downloadMbps || 0);
  return Math.max(100, ...vals);
});
</script>

<template>
  <section class="st-lab" aria-label="Performance Monitoring Report">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Performance Monitoring Report · {{ brand?.name || slug }} 性能研究报告</h3>
        <div class="st-lab-sub">日期：2026-10-19（非晚高峰文字记录）· 原始截图档案：{{ evs.length }} 份 · 指标：下载(Mbps) / 延迟(ms)</div>
      </div>
      <span class="st-lab-pill">{{ rows.length > 0 ? 'USER_SUPPLIED TEXT + ARCHIVE' : 'NO TEXT SPEED RECORD' }}</span>
    </div>

    <div v-if="rows.length > 0" class="st-lab-bars">
      <div v-for="r in rows" :key="r.region" class="st-lab-bar-row">
        <span style="font-weight:700">{{ r.region }}</span>
        <div class="st-lab-track">
          <div class="st-lab-fill" :style="{ width: `${Math.round(((r.downloadMbps || 0) / maxMbps) * 100)}%` }" />
        </div>
        <span class="mono-num" style="text-align:right">
          <strong style="color:#D98B36">{{ r.downloadMbps ?? '—' }} Mbps</strong> · {{ r.latencyMs ?? '—' }}ms
        </span>
      </div>
    </div>
    <p v-else style="color:var(--st-lab-muted);margin:0">
      该品牌在 2026-10-19 资料中未提供逐地区延迟与下载数值（见缺失字段说明），不生成虚构速度条。
    </p>

    <div class="st-lab-meta">
      <span>来源：用户提供历史文字记录（非机场塔连续实测）</span>
      <span>限制：未注明测试客户端与运营商基础带宽，不作跨品牌绝对排名依据</span>
    </div>

    <details v-if="rows.length > 0" class="st-lab-table-details">
      <summary>展开静态 HTML 数据表（无障碍可读）</summary>
      <table>
        <thead>
          <tr><th>地区</th><th>延迟 (ms)</th><th>下载 (Mbps)</th><th>时段标注</th><th>数据状态</th></tr>
        </thead>
        <tbody>
          <tr v-for="r in rows" :key="r.region">
            <td>{{ r.region }}</td>
            <td class="mono-num">{{ r.latencyMs ?? '—' }}</td>
            <td class="mono-num">{{ r.downloadMbps ?? '—' }}</td>
            <td>2026-10-19 非晚高峰</td>
            <td>{{ r.dataStatus }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </section>
</template>
