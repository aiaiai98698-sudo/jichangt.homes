<script setup lang="ts">
import { computed } from 'vue';
import { measurements, getBrandBySlug } from '@data/index';

const props = defineProps<{ brandSlug?: string }>();
const items = computed(() =>
  props.brandSlug ? measurements.filter((m) => m.brandId === props.brandSlug) : measurements
);
</script>

<template>
  <section class="st-lab" aria-label="Historical Measurement">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Historical Measurement · 原始截图抽样档案对比</h3>
        <div class="st-lab-sub">来源：MiaoKo / 喵速 原始截图直接可读字段 · 完整保留 0B 与 KB 级异常样本</div>
      </div>
      <span class="st-lab-pill">SCREENSHOT SAMPLED</span>
    </div>

    <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:0.84rem">
        <thead>
          <tr style="border-bottom:1px solid var(--st-lab-grid);color:#D98B36">
            <th style="padding:0.45rem;text-align:left">品牌</th>
            <th style="padding:0.45rem;text-align:left">测试后端 / 运营商</th>
            <th style="padding:0.45rem;text-align:left">地区样本</th>
            <th style="padding:0.45rem;text-align:left">TLS RTT</th>
            <th style="padding:0.45rem;text-align:left">HTTPS 延迟</th>
            <th style="padding:0.45rem;text-align:left">平均速度范围</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in items" :key="m.id" style="border-bottom:1px solid var(--st-lab-grid)">
            <td style="padding:0.45rem">{{ getBrandBySlug(m.brandId)?.name || m.brandId }}</td>
            <td style="padding:0.45rem">{{ m.isp }}</td>
            <td style="padding:0.45rem">{{ m.region }}</td>
            <td class="mono-num" style="padding:0.45rem">{{ m.tlsRttRangeMs[0] }}–{{ m.tlsRttRangeMs[1] }} ms</td>
            <td class="mono-num" style="padding:0.45rem">{{ m.httpsLatencyRangeMs[0] }}–{{ m.httpsLatencyRangeMs[1] }} ms</td>
            <td class="mono-num" style="padding:0.45rem;color:#D98B36">{{ m.avgSpeedRange }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="st-lab-meta">
      <span>限制：各样本测试后端带宽（2Gbps vs 9Gbps）、协议（SS vs VLESS）与线程数不同，不可直接混排名次。</span>
    </div>
  </section>
</template>
