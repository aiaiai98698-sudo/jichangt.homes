<script setup lang="ts">
defineProps<{
  title?: string;
  routeKind?: 'IEPL' | 'IPLC' | 'BGP';
  upstreamNote?: string;
}>();
</script>

<template>
  <section class="st-lab" aria-label="Network Path Observatory">
    <div class="st-lab-header">
      <div>
        <h3 class="st-lab-title">Network Path Observatory · {{ title || '跨境专线架构网络原理示意图' }}</h3>
        <div class="st-lab-sub">重要声明：本图为通用{{ routeKind || 'IEPL/IPLC' }}网络原理示意图，不代表真实物理机房拓扑测绘或路由所有权验证</div>
      </div>
      <span class="st-lab-pill">CONCEPTUAL ARCHITECTURE</span>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.75rem;align-items:center;text-align:center;margin:0.75rem 0">
      <div style="padding:0.85rem;background:var(--st-lab-surface);border:1px solid var(--st-lab-grid);border-radius:6px">
        <div class="mono-num" style="font-size:0.72rem;color:#D98B36">NODE 01 · CLIENT</div>
        <strong>用户端与本地宽带</strong>
        <div style="font-size:0.76rem;color:var(--st-lab-muted);margin-top:0.2rem">电信 / 联通 / 移动接入</div>
      </div>
      <div style="padding:0.85rem;background:var(--st-lab-surface);border:1px solid #3A5F7D;border-radius:6px">
        <div class="mono-num" style="font-size:0.72rem;color:#8FB4D1">NODE 02 · INGRESS</div>
        <strong>国内中转入口 (BGP)</strong>
        <div style="font-size:0.76rem;color:var(--st-lab-muted);margin-top:0.2rem">入口容量与三网调度决定初段稳定</div>
      </div>
      <div style="padding:0.85rem;background:var(--st-lab-surface);border:1px solid #D98B36;border-radius:6px">
        <div class="mono-num" style="font-size:0.72rem;color:#D98B36">NODE 03 · CROSS-BORDER</div>
        <strong>{{ routeKind || 'IEPL / IPLC' }} 内网跨境段</strong>
        <div style="font-size:0.76rem;color:var(--st-lab-muted);margin-top:0.2rem">避开公网国际出口拥塞（仍受总带宽限制）</div>
      </div>
      <div style="padding:0.85rem;background:var(--st-lab-surface);border:1px solid var(--st-lab-grid);border-radius:6px">
        <div class="mono-num" style="font-size:0.72rem;color:#8FB4D1">NODE 04 · EGRESS</div>
        <strong>海外落地机房节点</strong>
        <div style="font-size:0.76rem;color:var(--st-lab-muted);margin-top:0.2rem">{{ upstreamNote || 'IP 归属与 ASN 决定 AI / 流媒体风控结果' }}</div>
      </div>
    </div>

    <div class="st-lab-meta">
      <span>边界提示：若第 2 段入口超售或第 4 段落地 IP 被风控，标称专线亦可能出现晚高峰高延迟或无法解锁。</span>
    </div>
  </section>
</template>
