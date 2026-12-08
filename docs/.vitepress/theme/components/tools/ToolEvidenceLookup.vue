<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, getEvidenceByBrand, getTextPerfByBrand, getRiskEventsByBrand, getPlansByBrand } from '@data/index';
import EvidenceBadge from '../EvidenceBadge.vue';

const selected = ref('guangsuyun');

const b = computed(() => brands.find((x) => x.slug === selected.value));
const evs = computed(() => getEvidenceByBrand(selected.value));
const textPerf = computed(() => getTextPerfByBrand(selected.value));
const risks = computed(() => getRiskEventsByBrand(selected.value));
const bPlans = computed(() => getPlansByBrand(selected.value));

const missingFields = computed(() => {
  if (!b.value) return [];
  const miss: string[] = [];
  if (!b.value.hasFullPlanTable) miss.push('缺少完整多档套餐价格表（仅含入门参考或历史表）');
  if (evs.value.length === 0) miss.push('缺少原始节点测速/解锁截图');
  if (textPerf.value.length === 0) miss.push('缺少 2026-10-19 五地区文字延迟/下载表');
  if (b.value.protocols.length === 0) miss.push('协议类型原文未标明');
  if (!b.value.deviceLimit) miss.push('设备同时在线数量限制未详列');
  if (!b.value.foundedYear) miss.push('开业年份未提供');
  return miss;
});
</script>

<template>
  <div id="evidence-lookup" class="st-tool-panel">
    <h3 style="margin-top:0">19.5 品牌证据与缺失字段查询</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="el-brand">选择品牌档案（全部 33 家）</label>
        <select id="el-brand" v-model="selected">
          <option v-for="item in brands" :key="item.slug" :value="item.slug">{{ item.name }}</option>
        </select>
      </div>
    </div>

    <div v-if="b" class="st-grid-2">
      <div class="st-card">
        <h4 style="margin-top:0">已有资料与证据</h4>
        <ul style="padding-left:1.1rem;font-size:0.86rem;margin:0">
          <li>档案状态：<EvidenceBadge :status="b.dataStatus" /></li>
          <li>在档套餐/参考条目：<strong class="mono-num">{{ bPlans.length }}</strong> 条</li>
          <li>原始截图证据：<strong class="mono-num">{{ evs.length }}</strong> 张</li>
          <li>2026-10-19 文字测速：<strong class="mono-num">{{ textPerf.length }}</strong> 个地区</li>
          <li>已知冲突/风险记录：<strong class="mono-num">{{ risks.length }}</strong> 条</li>
        </ul>
      </div>

      <div class="st-card">
        <h4 style="margin-top:0">明确缺失 / 待核实字段</h4>
        <ul v-if="missingFields.length > 0" style="padding-left:1.1rem;font-size:0.86rem;margin:0;color:var(--st-warn)">
          <li v-for="m in missingFields" :key="m">{{ m }}</li>
        </ul>
        <p v-else style="margin:0;color:var(--st-ok);font-size:0.88rem">基础档案、完整套餐与截图均已有原始记录（仍受单次测试条件限制）。</p>
      </div>
    </div>
  </div>
</template>
