<script setup lang="ts">
import { ref, computed } from 'vue';

const webHoursPerDay = ref<string>('3');
const video4kHoursPerWeek = ref<string>('4');
const aiSessionsPerDay = ref<string>('30');
const multiplier = ref<string>('1');

const result = computed(() => {
  const web = Number(webHoursPerDay.value);
  const vid = Number(video4kHoursPerWeek.value);
  const ai = Number(aiSessionsPerDay.value);
  const mult = Number(multiplier.value);

  if ([web, vid, ai, mult].some((v) => Number.isNaN(v)) || web < 0 || vid < 0 || ai < 0 || mult <= 0 || web > 24 || vid > 168) {
    return { valid: false, msg: '请输入合理范围的非负使用时长及大于 0 的节点流量倍率。' };
  }

  // Transparent explicit estimation assumptions:
  // Web/docs: ~0.18 GB/hr; 4K video streaming: ~6.5 GB/hr; AI chat + coding uploads: ~0.04 GB/session
  const rawMonthlyGb = web * 30 * 0.18 + vid * 4.3 * 6.5 + ai * 30 * 0.04;
  const billedMonthlyGb = rawMonthlyGb * mult;
  return {
    valid: true,
    raw: rawMonthlyGb.toFixed(1),
    billed: billedMonthlyGb.toFixed(1),
    tierHint:
      billedMonthlyGb <= 65
        ? '约 60–70GB/月轻量档位'
        : billedMonthlyGb <= 160
          ? '约 100–200GB/月日常主力档位'
          : billedMonthlyGb <= 550
            ? '约 300–600GB/月中重度视频或工作档位'
            : '800GB–1.5TB+ 大流量重度档位'
  };
});
</script>

<template>
  <div id="traffic-estimator" class="st-tool-panel">
    <h3 style="margin-top:0">19.8 流量需求估算计算器</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="te-web">每日网页/资料检索 (小时)</label>
        <input id="te-web" v-model="webHoursPerDay" type="number" min="0" max="24" step="0.5" />
      </div>
      <div class="st-field">
        <label for="te-vid">每周 4K 流媒体时长 (小时)</label>
        <input id="te-vid" v-model="video4kHoursPerWeek" type="number" min="0" max="168" step="0.5" />
      </div>
      <div class="st-field">
        <label for="te-ai">每日 AI 对话/编程交互 (次)</label>
        <input id="te-ai" v-model="aiSessionsPerDay" type="number" min="0" max="1000" step="5" />
      </div>
      <div class="st-field">
        <label for="te-mult">节点流量倍率 (如 1 或 2)</label>
        <input id="te-mult" v-model="multiplier" type="number" min="0.1" max="10" step="0.5" />
      </div>
    </div>

    <div v-if="!result.valid" style="color:var(--st-danger)">{{ result.msg }}</div>
    <div v-else class="st-card">
      <div>实际下行估算：<strong class="mono-num">{{ result.raw }} GB/月</strong> · 乘以倍率后扣费估算：<strong class="mono-num" style="color:var(--st-amber-hover);font-size:1.2rem">{{ result.billed }} GB/月</strong></div>
      <div style="font-size:0.86rem;color:var(--st-steel-grey);margin-top:0.35rem">区间参考：{{ result.tierHint }}</div>
      <div style="font-size:0.78rem;color:var(--st-text-secondary);margin-top:0.35rem">
        估算假设：网页资料按 0.18GB/h、4K视频按 6.5GB/h、AI 交互含传图按 0.04GB/次估算；实际消耗受软件后台同步、系统代理规则分流精准度影响较大。
      </div>
    </div>
  </div>
</template>
