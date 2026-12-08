<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  brandName: string;
  brandSlug: string;
  registerUrl: string;
  coupons?: string[];
  reviewUrl?: string;
  offerUrl?: string;
  note?: string;
  isHistorical?: boolean;
}>();

const copiedCode = ref('');

async function copyCode(code: string) {
  const clean = code.split('(')[0].trim();
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(clean);
      copiedCode.value = clean;
      setTimeout(() => (copiedCode.value = ''), 2200);
    } catch {
      copiedCode.value = clean;
    }
  }
}
</script>

<template>
  <div class="st-cta-box" data-pagefind-ignore>
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.85rem">
      <div>
        <strong style="font-size:1.05rem;color:var(--st-deep-ink)">
          {{ brandName }} · {{ isHistorical ? '历史存档参考入口（暂不默认当前有效）' : '官方直达注册入口' }}
        </strong>
        <div v-if="coupons && coupons.length > 0" style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.5rem;align-items:center">
          <span style="font-size:0.82rem;color:var(--st-text-secondary)">资料记载优惠码：</span>
          <button
            v-for="c in coupons"
            :key="c"
            type="button"
            class="st-coupon-btn"
            @click="copyCode(c)"
          >
            <span>{{ c }}</span>
            <span style="font-size:0.74rem;color:var(--st-amber-hover)">{{ copiedCode === c.split('(')[0].trim() ? '已复制' : '点击复制' }}</span>
          </button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.55rem">
        <a
          v-if="registerUrl && !isHistorical"
          :href="registerUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="st-btn-primary"
        >
          前往 {{ brandName }} 注册 ↗
        </a>
        <a v-if="offerUrl" :href="offerUrl" class="st-btn-secondary">机场转达页</a>
        <a v-if="reviewUrl" :href="reviewUrl" class="st-btn-secondary">查看完整评测</a>
      </div>
    </div>

    <div class="st-disclosure-note">
      含推广链接，通过链接注册可能为本站带来佣金。机场塔独立于各品牌运营，不代表官方客服或提供永久可用承诺。
      <template v-if="note"> {{ note }}</template>
    </div>
  </div>
</template>
