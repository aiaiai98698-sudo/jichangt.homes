<script setup lang="ts">
import { evidence, getBrandBySlug } from '@data/index';

const peakItems = evidence.filter((e) => e.timeSlot === 'peak_hours');
</script>

<template>
  <section class="st-lab" aria-label="Peak-hour Comparison">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Peak-hour Comparison · 晚高峰（20:00–23:00 CST）已核实样本</h3>
        <div class="st-lab-sub">仅收录图内明确印有 20:00–23:00 时间戳的档案 · 不以白天截图冒充晚高峰</div>
      </div>
      <span class="st-lab-pill">{{ peakItems.length }} VERIFIED PEAK SNAPSHOTS</span>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:0.85rem">
      <div v-for="ev in peakItems" :key="ev.id" style="background:var(--st-lab-surface);border:1px solid var(--st-lab-grid);padding:0.85rem;border-radius:6px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem">
          <strong style="color:#FAFAF7">{{ getBrandBySlug(ev.brandSlug)?.name || ev.brandSlug }}</strong>
          <span class="mono-num" style="font-size:0.75rem;color:#D98B36">{{ ev.testedAt?.slice(11, 19) }} CST</span>
        </div>
        <div class="mono-num" style="font-size:0.75rem;color:var(--st-lab-muted);margin-bottom:0.4rem">{{ ev.protocolDisplayed }} · {{ ev.toolFamily }}</div>
        <p style="margin:0;font-size:0.82rem;color:#D9DEE2">{{ ev.observedHighlights }}</p>
      </div>
    </div>

    <div class="st-lab-meta">
      <span>方法说明：因各品牌缺乏同节点非高峰与晚高峰成对测试数据，本台账暂不虚构“高峰保留率”百分比。</span>
    </div>

    <details class="st-lab-table-details">
      <summary>查看晚高峰样本静态数据表</summary>
      <table>
        <thead><tr><th>品牌</th><th>测试时刻 (CST)</th><th>协议</th><th>工具后端</th></tr></thead>
        <tbody>
          <tr v-for="ev in peakItems" :key="ev.id">
            <td>{{ getBrandBySlug(ev.brandSlug)?.name }}</td>
            <td class="mono-num">{{ ev.testedAt }}</td>
            <td>{{ ev.protocolDisplayed }}</td>
            <td>{{ ev.toolFamily }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </section>
</template>
