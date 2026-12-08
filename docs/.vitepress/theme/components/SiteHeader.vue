<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vitepress';
import { primaryNav } from '../../config/nav';

const emit = defineEmits<{ (e: 'open-search'): void }>();
const route = useRoute();

const openKey = ref<string | null>(null);
const mobileOpen = ref(false);
const mobileExpanded = ref<Record<string, boolean>>({});
let closeTimer: ReturnType<typeof setTimeout> | null = null;

function isCurrentSection(link: string) {
  return route.path.startsWith(link);
}

function handleEnter(key: string) {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
  openKey.value = key;
}

function handleLeave() {
  if (closeTimer) clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    openKey.value = null;
  }, 160);
}

function toggleClick(key: string) {
  openKey.value = openKey.value === key ? null : key;
}

function closeAll() {
  openKey.value = null;
  mobileOpen.value = false;
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    closeAll();
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    emit('open-search');
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeyDown);
  }
});
</script>

<template>
  <header class="st-header" data-pagefind-ignore>
    <div class="st-header-inner">
      <a class="st-brand-link" href="/" aria-label="机场塔 JichangT 首页" @click="closeAll">
        <img src="/brand/horizontal-logo.svg" alt="机场塔 JichangT Logo" width="210" height="36" />
      </a>

      <nav aria-label="主导航">
        <ul class="st-nav-list">
          <li
            v-for="item in primaryNav"
            :key="item.key"
            class="st-nav-item"
            @mouseenter="handleEnter(item.key)"
            @mouseleave="handleLeave"
          >
            <a
              :href="item.link"
              class="st-nav-trigger"
              :class="{ 'is-active': isCurrentSection(item.link) || openKey === item.key }"
              :aria-expanded="openKey === item.key"
              @focus="handleEnter(item.key)"
              @click="closeAll"
            >
              <span>{{ item.label }}</span>
            </a>

            <div
              v-if="openKey === item.key"
              class="st-megamenu"
              role="region"
              :aria-label="`${item.label} 子栏目`"
              @mouseenter="handleEnter(item.key)"
              @mouseleave="handleLeave"
            >
              <div class="st-megamenu-head">
                <span>
                  <strong class="mono-num" style="color: var(--st-amber)">{{ item.floorTag }}</strong>
                  · {{ item.description }}
                </span>
                <button
                  type="button"
                  style="background:none;border:none;color:var(--st-text-secondary);cursor:pointer;font-size:0.8rem"
                  @click="toggleClick(item.key)"
                >
                  关闭
                </button>
              </div>
              <div class="st-megamenu-grid">
                <div v-for="grp in item.groups" :key="grp.heading" class="st-megamenu-group">
                  <h4>{{ grp.heading }}</h4>
                  <a
                    v-for="lnk in grp.links"
                    :key="lnk.link"
                    :href="lnk.link"
                    @click="closeAll"
                  >
                    {{ lnk.label }}
                  </a>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </nav>

      <div class="st-header-actions">
        <button
          type="button"
          class="st-search-btn"
          aria-label="全站搜索"
          @click="emit('open-search')"
        >
          <span>搜索</span>
          <span class="st-kbd">⌘K</span>
        </button>

        <button
          type="button"
          class="st-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="切换导航菜单"
          @click="mobileOpen = !mobileOpen"
        >
          {{ mobileOpen ? '关闭' : '菜单' }}
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="st-mobile-drawer" aria-label="移动端导航">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
        <strong style="color:var(--st-deep-ink)">全站栏目导航</strong>
        <a href="/tools/" class="st-btn-secondary" style="padding:0.3rem 0.7rem" @click="closeAll">消费工具</a>
      </div>
      <div v-for="item in primaryNav" :key="item.key" style="border-bottom:1px solid var(--st-border);padding:0.55rem 0;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <a :href="item.link" style="font-weight:700;color:var(--st-deep-ink);font-size:1rem" @click="closeAll">
            <span class="mono-num" style="color:var(--st-amber);margin-right:0.35rem">{{ item.floorTag }}</span>{{ item.label }}
          </a>
          <button
            type="button"
            style="padding:0.25rem 0.6rem;border:1px solid var(--st-border);background:var(--st-bg-surface);border-radius:4px;cursor:pointer"
            @click="mobileExpanded[item.key] = !mobileExpanded[item.key]"
          >
            {{ mobileExpanded[item.key] ? '收起' : '展开' }}
          </button>
        </div>
        <div v-if="mobileExpanded[item.key]" style="padding:0.65rem 0 0.25rem 0.85rem;">
          <div v-for="grp in item.groups" :key="grp.heading" style="margin-bottom:0.6rem">
            <div style="font-size:0.78rem;color:var(--st-text-secondary);margin-bottom:0.25rem">{{ grp.heading }}</div>
            <a
              v-for="lnk in grp.links"
              :key="lnk.link"
              :href="lnk.link"
              style="display:block;padding:0.28rem 0;color:var(--st-steel-grey);font-size:0.9rem"
              @click="closeAll"
            >
              {{ lnk.label }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
