import { ref, onMounted, onUnmounted } from 'vue';

export function useReadingProgress() {
  const progress = ref(0);
  const showBackTop = ref(false);

  function update() {
    if (typeof window === 'undefined') return;
    const docEl = document.documentElement;
    const scrollTop = window.scrollY || docEl.scrollTop;
    const scrollHeight = docEl.scrollHeight - docEl.clientHeight;
    progress.value = scrollHeight > 0 ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100)) : 0;
    showBackTop.value = scrollTop > 420;
  }

  onMounted(() => {
    update();
    window.addEventListener('scroll', update, { passive: true });
  });

  onUnmounted(() => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', update);
    }
  });

  function scrollToTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return { progress, showBackTop, scrollToTop };
}
