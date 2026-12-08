<script setup lang="ts">
import { formatDataStatusLabel } from '../utils/formatters';

defineProps<{
  status: string;
  reviewStatus?: string;
}>();
</script>

<template>
  <span style="display:inline-flex;flex-wrap:wrap;gap:0.35rem">
    <span class="st-badge" :class="`st-badge--${status}`">{{ formatDataStatusLabel(status) }}</span>
    <span v-if="reviewStatus === 'review-required'" class="st-badge st-badge--review">review-required</span>
  </span>
</template>
