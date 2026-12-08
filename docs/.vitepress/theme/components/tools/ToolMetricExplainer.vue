<script setup lang="ts">
import { ref, computed } from 'vue';

const latencyInput = ref<string>('48');
const downloadInput = ref<string>('120');
const jitterInput = ref<string>('6');
const lossInput = ref<string>('0');

const analysis = computed(() => {
  const lat = Number(latencyInput.value);
  const spd = Number(downloadInput.value);
  const jit = Number(jitterInput.value);
  const loss = Number(lossInput.value);

  const errors: string[] = [];
  if (latencyInput.value === '' || Number.isNaN(lat) || lat < 0 || lat > 10000) errors.push('延迟须为 0–10000 ms 的有效非负数。');
  if (downloadInput.value === '' || Number.isNaN(spd) || spd < 0 || spd > 100000) errors.push('下载速度须为 0–100000 Mbps 的有效非负数。');
  if (jitterInput.value === '' || Number.isNaN(jit) || jit < 0 || jit > 5000) errors.push('抖动须为 0–5000 ms 的有效非负数。');
  if (lossInput.value === '' || Number.isNaN(loss) || loss < 0 || loss > 100) errors.push('丢包率须位于 0%–100% 之间。');

  if (errors.length > 0) return { valid: false, errors, items: [] };

  const items = [
    {
      label: '延迟解释',
      detail: lat === 0
        ? '输入为 0 ms：现实广域网无法达到零物理延迟，请确认测速工具是否仅测中本地代理回环端口。'
        : lat < 60
          ? `${lat} ms 属亚太近距典型水平，网页首包响应较快，但仍不能单独保证高带宽或跨网不丢包。`
          : lat <= 140
            ? `${lat} ms 多见于日本/新加坡跨省路由或非直连路径，日常网页与 AI 请求通常可接受。`
            : `${lat} ms 多见于美欧远距或绕路场景，交互敲击与语音实时体感延迟会明显增加。`
    },
    {
      label: '吞吐解释',
      detail: spd === 0
        ? '0 Mbps 表示当次测速未能成功建立有效数据流，需排查节点离线、本地时间偏差或防火墙阻断。'
        : `${spd} Mbps 理论约合 ${(spd / 8).toFixed(2)} MB/s；仅代表测量瞬间与当时并发下的可达吞吐，非全天候承诺。`
    },
    {
      label: '抖动与丢包解释',
      detail: loss > 2 || jit > 30
        ? `当前丢包 ${loss}% / 抖动 ${jit}ms 偏高，易触发 TCP 重传、AI 长连接中断或流媒体缓冲降码。`
        : `当前丢包 ${loss}% / 抖动 ${jit}ms 处于较低区间，有助于稳定会话保持。`
    }
  ];
  return { valid: true, errors: [], items };
});
</script>

<template>
  <div id="metric-explainer" class="st-tool-panel">
    <h3 style="margin-top:0">19.2 网络性能指标解释器</h3>
    <p style="font-size:0.86rem;color:var(--st-text-secondary);margin-top:0">
      输入您测得或截图中看到的数值，辅助理解各项指标含义与影响（<strong>本工具仅作原理科普，不能仅凭输入数字代替真实线路故障诊断</strong>）。
    </p>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="me-lat">延迟 (ms)</label>
        <input id="me-lat" v-model="latencyInput" type="number" min="0" step="1" />
      </div>
      <div class="st-field">
        <label for="me-spd">下载速度 (Mbps)</label>
        <input id="me-spd" v-model="downloadInput" type="number" min="0" step="1" />
      </div>
      <div class="st-field">
        <label for="me-jit">网络抖动 (ms)</label>
        <input id="me-jit" v-model="jitterInput" type="number" min="0" step="0.5" />
      </div>
      <div class="st-field">
        <label for="me-loss">丢包率 (%)</label>
        <input id="me-loss" v-model="lossInput" type="number" min="0" max="100" step="0.1" />
      </div>
    </div>

    <div v-if="!analysis.valid" style="color:var(--st-danger);font-size:0.88rem">
      <div v-for="e in analysis.errors" :key="e">{{ e }}</div>
    </div>
    <div v-else style="display:flex;flex-direction:column;gap:0.55rem">
      <div v-for="it in analysis.items" :key="it.label" class="st-card" style="padding:0.75rem 1rem">
        <strong style="color:var(--st-deep-ink)">{{ it.label }}：</strong>
        <span style="font-size:0.9rem">{{ it.detail }}</span>
      </div>
    </div>
  </div>
</template>
