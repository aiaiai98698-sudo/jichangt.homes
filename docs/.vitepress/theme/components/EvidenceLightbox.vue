<script setup lang="ts">
import { ref, computed } from 'vue';
import { getEvidenceByBrand, evidence as allEvidence } from '@data/index';
import EvidenceBadge from './EvidenceBadge.vue';

const props = defineProps<{
  brandSlug?: string;
  evidenceIds?: string[];
  limit?: number;
}>();

const activeOriginal = ref<string | null>(null);

const items = computed(() => {
  let list = allEvidence;
  if (props.evidenceIds && props.evidenceIds.length > 0) {
    list = allEvidence.filter((e) => props.evidenceIds!.includes(e.id));
  } else if (props.brandSlug) {
    list = getEvidenceByBrand(props.brandSlug);
  }
  return props.limit ? list.slice(0, props.limit) : list;
});
</script>

<template>
  <div v-if="items.length > 0" style="margin:1.25rem 0">
    <div class="st-grid-2">
      <figure
        v-for="ev in items"
        :key="ev.id"
        class="st-card"
        style="margin:0;display:flex;flex-direction:column;justify-content:space-between"
      >
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.55rem">
            <EvidenceBadge :status="ev.dataStatus" :review-status="ev.reviewStatus" />
            <span class="mono-num" style="font-size:0.75rem;color:var(--st-text-secondary)">
              {{ ev.testedAt ? ev.testedAt.slice(0, 19).replace('T', ' ') + ' CST' : '未印时间戳（文件 ' + (ev as any).fileModifiedAt?.slice(0, 10) + '）' }}
            </span>
          </div>

          <a :href="ev.originalUrl" target="_blank" rel="noopener" @click.prevent="activeOriginal = ev.originalUrl">
            <img
              :src="ev.previewUrl"
              :alt="ev.alt"
              :width="ev.previewWidth"
              :height="ev.previewHeight"
              loading="lazy"
              style="border:1px solid var(--st-border);border-radius:4px;cursor:zoom-in"
            />
          </a>
        </div>

        <figcaption style="margin-top:0.65rem;font-size:0.82rem;color:var(--st-steel-grey)">
          <p style="margin:0 0 0.35rem">{{ ev.caption }}</p>
          <p style="margin:0 0 0.35rem;color:var(--st-text-primary)"><strong>实测摘要：</strong>{{ ev.observedHighlights }}</p>
          <ul style="margin:0.25rem 0 0.5rem;padding-left:1.15rem;color:var(--st-text-secondary);font-size:0.78rem">
            <li v-for="lim in ev.limitations" :key="lim">{{ lim }}</li>
          </ul>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;font-size:0.75rem">
            <span class="mono-num" style="color:var(--st-text-secondary)">SHA-256: {{ ev.sha256.slice(0, 12) }}…</span>
            <a :href="ev.originalUrl" target="_blank" rel="noopener" style="font-weight:600">查看未改动原图 ↗</a>
          </div>
        </figcaption>
      </figure>
    </div>

    <div
      v-if="activeOriginal"
      role="dialog"
      aria-modal="true"
      aria-label="原始证据截图预览"
      style="position:fixed;inset:0;z-index:220;background:rgba(15,24,32,0.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1.5rem"
      @click.self="activeOriginal = null"
    >
      <div style="display:flex;gap:0.75rem;margin-bottom:0.75rem">
        <a :href="activeOriginal" target="_blank" rel="noopener" class="st-btn-primary">新窗口打开原图</a>
        <button type="button" class="st-btn-secondary" @click="activeOriginal = null">关闭预览</button>
      </div>
      <img :src="activeOriginal" alt="未改动原始测速截图" style="max-height:85vh;max-width:95vw;object-fit:contain;border-radius:4px" />
    </div>
  </div>
</template>
