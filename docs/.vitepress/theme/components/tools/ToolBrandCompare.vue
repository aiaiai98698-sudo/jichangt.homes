<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, getPlansByBrand, getCompatibilityByBrand, getRiskEventsByBrand } from '@data/index';
import { formatPriceCny, formatTrafficGb } from '../../utils/formatters';

const chosen = ref<string[]>(['guangsuyun', 'twilight', 'jilianyun']);

function toggleBrand(slug: string) {
  if (chosen.value.includes(slug)) {
    if (chosen.value.length > 1) chosen.value = chosen.value.filter((s) => s !== slug);
  } else if (chosen.value.length < 4) {
    chosen.value = [...chosen.value, slug];
  }
}

const rows = computed(() =>
  chosen.value
    .map((s) => brands.find((b) => b.slug === s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
);

function entrySummary(slug: string) {
  const ps = getPlansByBrand(slug);
  if (!ps.length) return '仅历史归档';
  const m = ps.find((p) => p.billingCycle === 'monthly') || ps[0];
  return `${m.billingLabel} ${formatPriceCny(m.priceCny)} / ${formatTrafficGb(m.trafficGb)}`;
}
</script>

<template>
  <div id="brand-compare" class="st-tool-panel">
    <h3 style="margin-top:0">19.6 多品牌横向对比（最多同时选择 4 家）</h3>
    <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:1rem">
      <button
        v-for="b in brands"
        :key="b.slug"
        type="button"
        :style="{
          padding: '0.25rem 0.55rem',
          fontSize: '0.78rem',
          borderRadius: '3px',
          cursor: 'pointer',
          border: '1px solid var(--st-border-strong)',
          background: chosen.includes(b.slug) ? 'var(--st-deep-ink)' : 'var(--st-bg-surface)',
          color: chosen.includes(b.slug) ? '#FAFAF7' : 'var(--st-steel-grey)'
        }"
        @click="toggleBrand(b.slug)"
      >
        {{ b.name }}
      </button>
    </div>

    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in rows" :key="b.slug">{{ b.name }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>运营状态</strong></td>
            <td v-for="b in rows" :key="b.slug">{{ b.operationStatus === 'historical' ? '历史归档' : '资料在档' }}（{{ b.foundedYear || '年份未标' }}）</td>
          </tr>
          <tr>
            <td><strong>入门规格参考</strong></td>
            <td v-for="b in rows" :key="b.slug" class="mono-num">{{ entrySummary(b.slug) }}</td>
          </tr>
          <tr>
            <td><strong>标称线路 / 协议</strong></td>
            <td v-for="b in rows" :key="b.slug">{{ b.routeTypes.join(' / ') }} · {{ b.protocols.join('/') || '未标' }}</td>
          </tr>
          <tr>
            <td><strong>客户端模式</strong></td>
            <td v-for="b in rows" :key="b.slug">{{ getCompatibilityByBrand(b.slug)?.note || '待核' }}</td>
          </tr>
          <tr>
            <td><strong>设备 / 倍率</strong></td>
            <td v-for="b in rows" :key="b.slug">{{ b.deviceLimit || '未标' }} · {{ b.trafficMultiplier || '未标' }}</td>
          </tr>
          <tr>
            <td><strong>实测截图 / 风险事件</strong></td>
            <td v-for="b in rows" :key="b.slug" class="mono-num">
              {{ b.screenshotEvidenceIds.length }} 图 / {{ getRiskEventsByBrand(b.slug).length }} 事件
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
