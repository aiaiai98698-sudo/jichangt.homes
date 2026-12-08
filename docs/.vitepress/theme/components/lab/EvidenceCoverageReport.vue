<script setup lang="ts">
import { brands } from '@data/index';

const total = brands.length;
const withScreenshots = brands.filter((b) => b.screenshotEvidenceIds.length > 0).length;
const withText = brands.filter((b) => b.hasTextSpeedRecord).length;
const withFullPlans = brands.filter((b) => b.hasFullPlanTable).length;
const historicalCount = brands.filter((b) => b.operationStatus === 'historical').length;

const metrics = [
  { label: '含原始测速/解锁截图档案', count: withScreenshots, total },
  { label: '含 2026-10-19 文字测速记录', count: withText, total },
  { label: '含完整多档在档套餐表', count: withFullPlans, total },
  { label: '历史归档状态品牌', count: historicalCount, total }
];
</script>

<template>
  <section class="st-lab" aria-label="Evidence Coverage Report">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Evidence Coverage Report · 全库 33 家品牌证据覆盖度报告</h3>
        <div class="st-lab-sub">透明披露已知数据与缺失字段分布，拒绝以“待核实”冒充实测覆盖</div>
      </div>
      <span class="st-lab-pill">TRANSPARENCY AUDIT</span>
    </div>

    <div class="st-lab-bars">
      <div v-for="m in metrics" :key="m.label" class="st-lab-bar-row">
        <span style="grid-column:1 / 2">{{ m.label }}</span>
        <div class="st-lab-track">
          <div class="st-lab-fill" :style="{ width: `${Math.round((m.count / m.total) * 100)}%` }" />
        </div>
        <span class="mono-num" style="text-align:right">
          <strong style="color:#D98B36">{{ m.count }}</strong> / {{ m.total }} ({{ Math.round((m.count / m.total) * 100) }}%)
        </span>
      </div>
    </div>

    <details class="st-lab-table-details">
      <summary>查看证据覆盖度明细表</summary>
      <table>
        <thead><tr><th>核查维度</th><th>达标品牌数</th><th>总品牌数</th><th>覆盖比例</th></tr></thead>
        <tbody>
          <tr v-for="m in metrics" :key="m.label">
            <td>{{ m.label }}</td><td class="mono-num">{{ m.count }}</td><td class="mono-num">{{ m.total }}</td><td class="mono-num">{{ Math.round((m.count / m.total) * 100) }}%</td>
          </tr>
        </tbody>
      </table>
    </details>
  </section>
</template>
