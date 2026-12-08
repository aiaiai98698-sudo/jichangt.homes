<script setup lang="ts">
defineProps<{
  items: Array<{ q: string; a: string }>;
  title?: string;
}>();
</script>

<template>
  <section style="margin:1.75rem 0">
    <h2>{{ title || '常见问题解答（FAQ）' }}</h2>
    <div style="display:flex;flex-direction:column;gap:0.65rem">
      <details v-for="(it, idx) in items" :key="idx" class="st-card" style="padding:0.9rem 1.1rem">
        <summary style="cursor:pointer;font-weight:700;color:var(--st-deep-ink)">{{ it.q }}</summary>
        <p style="margin:0.65rem 0 0;color:var(--st-text-body);font-size:0.94rem">{{ it.a }}</p>
      </details>
    </div>
  </section>
</template>
