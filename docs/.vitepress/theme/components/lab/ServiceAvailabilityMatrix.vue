<script setup lang="ts">
import { computed } from 'vue';
import { availability } from '@data/index';

const props = defineProps<{ brandSlug?: string; limit?: number }>();

const rows = computed(() => {
  if (props.brandSlug) return availability.filter((a) => a.brandId === props.brandSlug);
  return props.limit ? availability.slice(0, props.limit) : availability;
});

const statusLabel: Record<string, { text: string; color: string }> = {
  measured_partial: { text: '实拍部分可用(含限制)', color: '#D98B36' },
  vendor_reported: { text: '品牌资料宣称', color: '#8FB4D1' },
  conditional: { text: '视节点/地区而定', color: '#E2B46D' },
  historical_partial: { text: '历史测试部分可用', color: '#9AA5AE' },
  historical_fail_mostly: { text: '历史测试多失败', color: '#E57373' },
  not_tested: { text: '未统一实测', color: '#78848E' },
  unknown: { text: '未知/待核', color: '#78848E' }
};

const platforms = ['ChatGPT', 'Claude', 'Gemini', 'Netflix', 'Disney+', 'YouTube', 'TikTok'] as const;
</script>

<template>
  <section class="st-lab" aria-label="Service Availability Matrix">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Service Availability Matrix · AI 与流媒体可用性矩阵</h3>
        <div class="st-lab-sub">严格区分：实拍部分可用 vs 品牌资料宣称 vs 视节点而定 vs 未测试（绝不生成虚假全绿矩阵）</div>
      </div>
      <span class="st-lab-pill">NO FAKE GREEN MATRIX</span>
    </div>

    <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:0.82rem">
        <thead>
          <tr style="border-bottom:1px solid var(--st-lab-grid);color:#D98B36">
            <th style="padding:0.45rem;text-align:left">品牌</th>
            <th v-for="p in platforms" :key="p" style="padding:0.45rem;text-align:left">{{ p }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in rows" :key="r.brandId" style="border-bottom:1px solid var(--st-lab-grid)">
            <td style="padding:0.45rem;font-weight:700">{{ r.brandName }}</td>
            <td
              v-for="p in platforms"
              :key="p"
              style="padding:0.45rem"
              :style="{ color: statusLabel[(r as any)[p]]?.color || '#9AA5AE' }"
            >
              {{ statusLabel[(r as any)[p]]?.text || (r as any)[p] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-for="r in rows" :key="`note-${r.brandId}`" style="font-size:0.78rem;color:var(--st-lab-muted);margin-top:0.5rem">
      <strong style="color:#FAFAF7">{{ r.brandName }} 证据备注：</strong>{{ r.evidenceNote }}
    </div>
  </section>
</template>
