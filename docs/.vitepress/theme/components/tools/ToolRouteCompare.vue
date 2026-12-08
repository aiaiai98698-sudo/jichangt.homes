<script setup lang="ts">
import { ref, computed } from 'vue';
import { routes } from '@data/index';

const routeA = ref('iepl');
const routeB = ref('iplc');

const detailMap: Record<string, { arch: string; cost: string; risk: string; bestFor: string }> = {
  iepl: { arch: '二层以太网跨境专线，易弹性扩容', cost: '中高成本', risk: '若入口BGP拥塞或过度超售仍会卡顿', bestFor: '主力高频、AI与日常稳定需求' },
  iplc: { arch: '点对点跨境内网租用电路，路径固定', cost: '较高成本', risk: '单条故障切换余地小，带宽扩容成本高', bestFor: '对路径确定性与低抖动要求较高场景' },
  bgp: { arch: '国内多运营商入口智能选路对接', cost: '中等成本', risk: '仅解决国内接入段，跨境段仍依赖专线或中转质量', bestFor: '跨省跨运营商混合网络环境' },
  relay: { arch: '国内高带宽服务器加密转发至海外落地', cost: '中低成本', risk: '跨境段经公网国际出口，晚高峰易受拥塞和QoS波及', bestFor: '性价比与一般流量消费' },
  direct: { arch: '客户端直连海外服务器端口', cost: '最低成本', risk: '高晚高峰丢包、高阻断概率与三网波动剧烈', bestFor: '轻度备用或自有高质优化线路VPS' }
};

const pair = computed(() => [
  { meta: routes.find((r) => r.id === routeA.value), extra: detailMap[routeA.value] },
  { meta: routes.find((r) => r.id === routeB.value), extra: detailMap[routeB.value] }
]);
</script>

<template>
  <div id="route-compare" class="st-tool-panel">
    <h3 style="margin-top:0">19.4 线路技术比较</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="rc-a">线路类型 A</label>
        <select id="rc-a" v-model="routeA">
          <option v-for="r in routes" :key="r.id" :value="r.id">{{ r.name }}</option>
        </select>
      </div>
      <div class="st-field">
        <label for="rc-b">线路类型 B</label>
        <select id="rc-b" v-model="routeB">
          <option v-for="r in routes" :key="r.id" :value="r.id">{{ r.name }}</option>
        </select>
      </div>
    </div>

    <div class="st-grid-2">
      <div v-for="(item, idx) in pair" :key="idx" class="st-card">
        <h4 style="margin:0 0 0.4rem;color:var(--st-deep-ink)">{{ item.meta?.name }}</h4>
        <p style="font-size:0.86rem;color:var(--st-text-secondary);margin:0 0 0.6rem">{{ item.meta?.summary }}</p>
        <ul style="margin:0;padding-left:1.1rem;font-size:0.85rem">
          <li><strong>架构特征：</strong>{{ item.extra.arch }}</li>
          <li><strong>典型成本：</strong>{{ item.extra.cost }}</li>
          <li><strong>主要限制：</strong>{{ item.extra.risk }}</li>
          <li><strong>适用参考：</strong>{{ item.extra.bestFor }}</li>
        </ul>
      </div>
    </div>
    <p style="font-size:0.8rem;color:var(--st-text-secondary);margin:0.65rem 0 0">
      方法提示：线路名称仅代表技术原理与商家标称，不自动判定某种线路在所有品牌上绝对最佳。
    </p>
  </div>
</template>
