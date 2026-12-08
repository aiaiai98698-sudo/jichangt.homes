<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, clients, platforms, protocols, compatibility } from '@data/index';

const selectedPlatform = ref('windows');
const selectedBrand = ref('guangsuyun');
const selectedProtocol = ref('VLESS');

const brandCompat = computed(() => compatibility.find((c) => c.brandId === selectedBrand.value));
const brandObj = computed(() => brands.find((b) => b.slug === selectedBrand.value));

const matchedClients = computed(() => {
  return clients.filter(
    (c) =>
      c.platforms.includes(selectedPlatform.value) &&
      c.protocols.includes(selectedProtocol.value)
  );
});

const verdict = computed(() => {
  if (!brandObj.value || !brandCompat.value) return '';
  if (brandObj.value.supportsThirdPartySub === false) {
    return `注意：${brandObj.value.name} 在品牌档案中标明仅提供专属客户端（不提供第三方订阅链接），因此即使下列开源客户端支持 ${selectedProtocol.value} 协议，也无法直接导入该品牌订阅。`;
  }
  if (brandObj.value.supportsThirdPartySub === null) {
    return `未知状态：${brandObj.value.name} 的当前第三方订阅开放政策未明确核实，未知数据不得自动显示为确认支持。`;
  }
  if (brandObj.value.slug === 'kuaili') {
    return `条件限制：快狸资料标明 Clash 与 Shadowrocket 第三方订阅仅限一次性订阅，常规周期套餐请核对自研客户端说明。`;
  }
  return `品牌资料记载支持第三方订阅。请同步核实该品牌实际下发的协议列表（当前记录：${brandObj.value.protocols.join('/') || '原文未标'}）。`;
});
</script>

<template>
  <div id="client-compat" class="st-tool-panel">
    <h3 style="margin-top:0">19.10 客户端兼容性查询</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="cc-os">操作系统</label>
        <select id="cc-os" v-model="selectedPlatform">
          <option v-for="p in platforms" :key="p.id" :value="p.id">{{ p.name }}</option>
        </select>
      </div>
      <div class="st-field">
        <label for="cc-brand">目标机场品牌</label>
        <select id="cc-brand" v-model="selectedBrand">
          <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
        </select>
      </div>
      <div class="st-field">
        <label for="cc-proto">协议类型</label>
        <select id="cc-proto" v-model="selectedProtocol">
          <option v-for="pr in protocols" :key="pr.id" :value="pr.id">{{ pr.name }}</option>
        </select>
      </div>
    </div>

    <blockquote style="margin:0.5rem 0 1rem">{{ verdict }}</blockquote>

    <div v-if="matchedClients.length === 0" class="st-card">
      未查询到同时覆盖所选系统与协议的已登记通用客户端。
    </div>
    <div v-else class="st-grid-2">
      <div v-for="c in matchedClients" :key="c.slug" class="st-card" style="padding:0.85rem 1rem">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem">
          <a :href="`/clients/${c.slug}/`" style="font-weight:700;color:var(--st-deep-ink)">{{ c.name }}</a>
          <span class="st-badge" :class="c.maintenanceStatus === 'active' ? 'st-badge--measured' : 'st-badge--historical'">
            {{ c.maintenanceStatus === 'active' ? '活跃维护' : '需关注维护' }}
          </span>
        </div>
        <div style="font-size:0.8rem;color:var(--st-text-secondary);margin-top:0.25rem">
          内核：{{ c.cores.join('/') }} · 渠道：{{ c.channel }}
        </div>
        <p v-if="(c as any).warningNote" style="margin:0.35rem 0 0;font-size:0.78rem;color:var(--st-warn)">
          {{ (c as any).warningNote }}
        </p>
      </div>
    </div>
  </div>
</template>
