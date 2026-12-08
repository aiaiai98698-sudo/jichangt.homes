<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, getTextPerfByBrand, getEvidenceByBrand } from '@data/index';

const brandA = ref('guangsuyun');
const brandB = ref('twilight');
const metric = ref<'both' | 'latency' | 'download'>('both');

const dataA = computed(() => getTextPerfByBrand(brandA.value));
const dataB = computed(() => getTextPerfByBrand(brandB.value));
const evA = computed(() => getEvidenceByBrand(brandA.value));
const evB = computed(() => getEvidenceByBrand(brandB.value));
const nameA = computed(() => brands.find((b) => b.slug === brandA.value)?.name || '');
const nameB = computed(() => brands.find((b) => b.slug === brandB.value)?.name || '');

const comparabilityNotice = computed(() => {
  if (brandA.value === brandB.value) return '请选择两个不同品牌进行对比。';
  if (dataA.value.length === 0 || dataB.value.length === 0) {
    return '至少一方缺少 2026-10-19 五地区文字测速数据，当前不可直接进行跨地区数值对照，请核对截图档案与缺失字段。';
  }
  return '注意：2026-10-19 为用户提供非晚高峰文字记录且未附原始环境参数；截图批次测试时间与工具后端亦不完全一致，故本工具仅并列展示原始资料，不自动生成“速度赢家”。';
});
</script>

<template>
  <div id="perf-compare" class="st-tool-panel">
    <h3 style="margin-top:0">19.1 品牌性能资料比较</h3>
    <div class="st-tool-controls">
      <div class="st-field">
        <label for="pc-a">品牌 A</label>
        <select id="pc-a" v-model="brandA">
          <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
        </select>
      </div>
      <div class="st-field">
        <label for="pc-b">品牌 B</label>
        <select id="pc-b" v-model="brandB">
          <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
        </select>
      </div>
      <div class="st-field">
        <label for="pc-m">展示指标</label>
        <select id="pc-m" v-model="metric">
          <option value="both">延迟 + 下载速度</option>
          <option value="latency">仅延迟 (ms)</option>
          <option value="download">仅下载速度 (Mbps)</option>
        </select>
      </div>
    </div>

    <blockquote style="margin:0.5rem 0 1rem">{{ comparabilityNotice }}</blockquote>

    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>地区</th>
            <th>{{ nameA }} (10/19记录)</th>
            <th>{{ nameB }} (10/19记录)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="reg in ['香港', '台湾', '新加坡', '日本', '美国']" :key="reg">
            <td><strong>{{ reg }}</strong></td>
            <td class="mono-num">
              <template v-if="dataA.find((r) => r.region === reg)">
                <span v-if="metric !== 'download'">{{ dataA.find((r) => r.region === reg)?.latencyMs ?? '—' }}ms</span>
                <span v-if="metric === 'both'"> · </span>
                <span v-if="metric !== 'latency'">{{ dataA.find((r) => r.region === reg)?.downloadMbps ?? '—' }}Mbps</span>
              </template>
              <span v-else style="color:var(--st-text-secondary)">暂无 10/19 文字数据</span>
            </td>
            <td class="mono-num">
              <template v-if="dataB.find((r) => r.region === reg)">
                <span v-if="metric !== 'download'">{{ dataB.find((r) => r.region === reg)?.latencyMs ?? '—' }}ms</span>
                <span v-if="metric === 'both'"> · </span>
                <span v-if="metric !== 'latency'">{{ dataB.find((r) => r.region === reg)?.downloadMbps ?? '—' }}Mbps</span>
              </template>
              <span v-else style="color:var(--st-text-secondary)">暂无 10/19 文字数据</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p style="font-size:0.82rem;color:var(--st-text-secondary);margin:0.5rem 0 0">
      原始截图数量：{{ nameA }} ({{ evA.length }} 份) vs {{ nameB }} ({{ evB.length }} 份)。
    </p>
  </div>
</template>
