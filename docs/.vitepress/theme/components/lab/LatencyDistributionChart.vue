<script setup lang="ts">
import { performance, getBrandBySlug } from '@data/index';

const regions = ['香港', '台湾', '新加坡', '日本', '美国'];
const byRegion = regions.map((reg) => {
  const vals = performance.filter((p) => p.region === reg && p.latencyMs !== null).map((p) => p.latencyMs as number);
  const min = vals.length ? Math.min(...vals) : null;
  const max = vals.length ? Math.max(...vals) : null;
  const avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  return { region: reg, count: vals.length, min, max, avg };
});
</script>

<template>
  <section class="st-lab" aria-label="Latency Distribution">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Latency Distribution · 2026-10-19 五地区文字延迟分布区间</h3>
        <div class="st-lab-sub">统计来源：用户提供 12 品牌 2026-10-19 非晚高峰文字表 · 单位：ms</div>
      </div>
      <span class="st-lab-pill">DISTANCE & ROUTING</span>
    </div>

    <div class="st-lab-bars">
      <div v-for="r in byRegion" :key="r.region" class="st-lab-bar-row">
        <strong>{{ r.region }}</strong>
        <div class="st-lab-track">
          <div class="st-lab-fill" :style="{ width: `${Math.min(100, Math.round(((r.avg || 0) / 200) * 100))}%` }" />
        </div>
        <span class="mono-num" style="text-align:right">{{ r.min }}–{{ r.max }} ms (均 {{ r.avg }}ms)</span>
      </div>
    </div>

    <div class="st-lab-meta">
      <span>物理提示：香港(21–27ms)与美国(123–180ms)的区间差距主要由跨太平洋海缆物理距离决定，不可等同于线路拥塞故障。</span>
    </div>

    <details class="st-lab-table-details">
      <summary>查看地区延迟统计表</summary>
      <table>
        <thead><tr><th>地区</th><th>样本品牌数</th><th>最低 (ms)</th><th>最高 (ms)</th><th>算术均值 (ms)</th></tr></thead>
        <tbody>
          <tr v-for="r in byRegion" :key="r.region">
            <td>{{ r.region }}</td><td class="mono-num">{{ r.count }}</td><td class="mono-num">{{ r.min }}</td><td class="mono-num">{{ r.max }}</td><td class="mono-num">{{ r.avg }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </section>
</template>
