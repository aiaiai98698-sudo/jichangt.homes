<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '@data/index';

const props = defineProps<{ brandSlug: string }>();
const brand = computed(() => getBrandBySlug(props.brandSlug));
</script>

<template>
  <section v-if="brand" class="st-lab" aria-label="Infrastructure Snapshot">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Infrastructure Snapshot · {{ brand.name }} 基础设施与参数快照</h3>
        <div class="st-lab-sub">来源：品牌公开资料整理（vendor_reported / user_supplied）· 核实日期：{{ brand.verifiedAt }}</div>
      </div>
      <span class="st-lab-pill">{{ brand.operationStatus === 'historical' ? 'HISTORICAL ARCHIVE' : 'VENDOR SNAPSHOT' }}</span>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0.75rem">
      <div style="padding:0.75rem;background:var(--st-lab-surface);border:1px solid var(--st-lab-grid);border-radius:4px">
        <div style="font-size:0.74rem;color:var(--st-lab-muted)">资料记载开业时间</div>
        <strong class="mono-num" style="color:#FAFAF7">{{ brand.foundedYear || '未提供' }}</strong>
      </div>
      <div style="padding:0.75rem;background:var(--st-lab-surface);border:1px solid var(--st-lab-grid);border-radius:4px">
        <div style="font-size:0.74rem;color:var(--st-lab-muted)">标称线路架构</div>
        <strong style="color:#D98B36">{{ brand.routeTypes.join(' / ') || '未标明' }}</strong>
      </div>
      <div style="padding:0.75rem;background:var(--st-lab-surface);border:1px solid var(--st-lab-grid);border-radius:4px">
        <div style="font-size:0.74rem;color:var(--st-lab-muted)">公开协议</div>
        <strong class="mono-num" style="color:#FAFAF7">{{ brand.protocols.join(' / ') || '原文未标' }}</strong>
      </div>
      <div style="padding:0.75rem;background:var(--st-lab-surface);border:1px solid var(--st-lab-grid);border-radius:4px">
        <div style="font-size:0.74rem;color:var(--st-lab-muted)">设备限制 / 倍率</div>
        <strong style="color:#FAFAF7">{{ brand.deviceLimit || '待核' }} · {{ brand.trafficMultiplier || '倍率未标' }}</strong>
      </div>
    </div>

    <div class="st-lab-meta">
      <span>地区资料：{{ brand.regions.join('、') || '未详列' }}</span>
      <span>标称带宽：{{ brand.nominalBandwidth || '未标明' }}</span>
    </div>
  </section>
</template>
