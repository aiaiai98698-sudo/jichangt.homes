<script setup lang="ts">
import { ref } from 'vue';
import { brands, plans, evidence, clients } from '@data/index';

const tiltX = ref(0);
const tiltY = ref(0);

function onMouseMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement;
  const rect = el.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  tiltX.value = Math.round(nx * 10 * 10) / 10;
  tiltY.value = Math.round(ny * 8 * 10) / 10;
}

function resetTilt() {
  tiltX.value = 0;
  tiltY.value = 0;
}
</script>

<template>
  <section
    class="st-hero"
    aria-label="机场塔 Signal Tower 观测首屏"
    @mousemove="onMouseMove"
    @mouseleave="resetTilt"
  >
    <div class="st-hero-top">
      <span class="mono-num" style="color:var(--st-amber);font-weight:700">SIGNAL TOWER · 网络观测塔</span>
      <span>中文机场推荐门户 · 线路技术研究 · 真实性能证据档案</span>
    </div>

    <div class="st-hero-headline">
      <h1>机场推荐与网络性能研究，站得更高，看得更清。</h1>
      <p>
        从稳定机场、IEPL / IPLC 专线架构到套餐价格、第三方客户端与原始测速截图证据，为不同预算与使用场景提供可核验的网络服务选择依据。
      </p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;margin-top:1.15rem">
        <a href="/recommend/" class="st-btn-primary">进入 2026 机场推荐指南</a>
        <a href="/reviews/guangsuyun/" class="st-btn-secondary">光速云万字旗舰评测</a>
        <a href="/observatory/" class="st-btn-secondary">查看历史性能观测证据</a>
      </div>
    </div>

    <div class="st-hero-stage">
      <!-- Left Observatory Research Column -->
      <div class="st-hero-col">
        <div class="st-hero-col-head">左侧观测研究入口</div>
        <a href="/routes/" class="st-hero-link">
          <strong>IEPL / IPLC / BGP 线路研究</strong>
          <span>拆解跨境专线与公网中转的真实物理边界</span>
        </a>
        <a href="/recommend/stable/" class="st-hero-link">
          <strong>稳定机场筛选逻辑</strong>
          <span>区分单次峰值跑分与跨日稳定性判断</span>
        </a>
        <a href="/observatory/peak-hours/" class="st-hero-link">
          <strong>20:00–23:00 晚高峰观测</strong>
          <span>仅凭带完整时间戳的实测样本归类讨论</span>
        </a>
        <a href="/observatory/isp-research/" class="st-hero-link">
          <strong>电信 / 联通 / 移动三网差异</strong>
          <span>实拍对比跨省运营商延迟与速率波动</span>
        </a>
      </div>

      <!-- Center Architectural Signal Tower SVG -->
      <div class="st-hero-tower-wrap">
        <div
          class="st-hero-tower-canvas"
          :style="{ transform: `translate3d(${tiltX * 0.45}px, ${tiltY * 0.45}px, 0)` }"
        >
          <svg viewBox="0 0 360 390" width="360" height="390" fill="none" role="img" aria-label="信号观测塔品牌概念架构图（非真实物理监控面板）">
            <defs>
              <radialGradient id="heroBeacon" cx="50%" cy="18%" r="45%">
                <stop offset="0%" stop-color="#D98B36" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#D98B36" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="180" cy="68" r="118" fill="url(#heroBeacon)" />
            <path d="M24 345H336M46 290H314M68 235H292M94 180H266M122 125H238" stroke="#DDDED9" stroke-width="1" stroke-dasharray="4 4" />
            <path class="st-wave st-wave-1" d="M138 52C158 34 202 34 222 52" stroke="#D98B36" stroke-width="2" stroke-linecap="round" />
            <path class="st-wave st-wave-2" d="M114 35C148 7 212 7 246 35" stroke="#D98B36" stroke-width="1.5" stroke-opacity="0.7" stroke-linecap="round" />
            <path class="st-wave st-wave-3" d="M90 18C136 -14 224 -14 270 18" stroke="#30373E" stroke-width="1.2" stroke-opacity="0.4" stroke-linecap="round" />
            <rect x="108" y="92" width="144" height="12" rx="2" fill="#17232D" />
            <path d="M116 98H244" stroke="#D98B36" stroke-width="2" />
            <path d="M180 65V92" stroke="#17232D" stroke-width="3" />
            <circle cx="180" cy="61" r="5.5" fill="#D98B36" />
            <circle class="st-pulse-ring" cx="180" cy="61" r="12" stroke="#D98B36" stroke-width="1.4" />
            <path d="M160 104L130 345M200 104L230 345M180 104V345" stroke="#17232D" stroke-width="2.4" />
            <path d="M155 150H205M149 200H211M142 250H218M136 300H224" stroke="#30373E" stroke-width="1.6" />
            <path d="M155 150L211 200M205 150L149 200M149 200L218 250M211 200L142 250M142 250L224 300M218 250L136 300M136 300L230 345M224 300L130 345" stroke="#646D74" stroke-width="1.15" />
            <line class="st-scan-line" x1="70" y1="160" x2="290" y2="160" stroke="#D98B36" stroke-opacity="0.55" stroke-width="1.5" />
            <rect x="96" y="345" width="168" height="12" rx="2" fill="#30373E" />
            <rect x="76" y="357" width="208" height="8" rx="1" fill="#17232D" />
          </svg>
        </div>
        <div class="st-hero-caption">
          品牌概念架构插图 · 非真实物理设施或实时在线率监控面板
        </div>
      </div>

      <!-- Right Real Corpus Statistics Column -->
      <div class="st-hero-col">
        <div class="st-hero-col-head">右侧真实数据资产概览</div>
        <a href="/brands/" class="st-hero-stat">
          <strong class="mono-num">{{ brands.length }} 家</strong>
          <span>已建档机场品牌（含 13 家商业排序 + 20 家完整库）</span>
        </a>
        <a href="/pricing/" class="st-hero-stat">
          <strong class="mono-num">{{ plans.length }} 条</strong>
          <span>结构化在档套餐及参考规格（另存 100 条历史档案）</span>
        </a>
        <a href="/evidence/" class="st-hero-stat">
          <strong class="mono-num">{{ evidence.length }} 份</strong>
          <span>原始测试截图证据（含 8/11、7/18-19 及光速云 MiaoKo）</span>
        </a>
        <a href="/clients/" class="st-hero-stat">
          <strong class="mono-num">{{ clients.length }} 款</strong>
          <span>六大操作系统第三方代理客户端核实档案</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.st-hero {
  background: var(--st-bg-surface);
  border: 1px solid var(--st-border);
  border-radius: var(--st-radius-lg);
  padding: 1.5rem 1.75rem 1.75rem;
  margin-bottom: 2rem;
  box-shadow: var(--st-shadow-sm);
}
.st-hero-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--st-text-secondary);
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--st-border);
}
.st-hero-headline {
  text-align: center;
  max-width: 820px;
  margin: 1.5rem auto 1.25rem;
}
.st-hero-headline h1 {
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  line-height: 1.22;
  margin: 0 0 0.75rem;
  color: var(--st-deep-ink);
  font-weight: 800;
}
.st-hero-headline p {
  font-size: 1rem;
  color: var(--st-steel-grey);
  margin: 0;
}
.st-hero-stage {
  display: grid;
  grid-template-columns: 1fr 340px 1fr;
  gap: 1.5rem;
  align-items: center;
  margin-top: 1.5rem;
}
.st-hero-col {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.st-hero-col-head {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--st-text-secondary);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.st-hero-link,
.st-hero-stat {
  display: block;
  padding: 0.75rem 0.9rem;
  background: var(--st-bg-canvas);
  border: 1px solid var(--st-border);
  border-radius: var(--st-radius-sm);
  transition: border-color 0.16s ease;
}
.st-hero-link:hover,
.st-hero-stat:hover {
  border-color: var(--st-amber);
}
.st-hero-link strong,
.st-hero-stat strong {
  display: block;
  color: var(--st-deep-ink);
  font-size: 0.93rem;
}
.st-hero-stat strong {
  font-size: 1.25rem;
  color: var(--st-amber-hover);
}
.st-hero-link span,
.st-hero-stat span {
  display: block;
  font-size: 0.8rem;
  color: var(--st-text-secondary);
  margin-top: 0.15rem;
}
.st-hero-tower-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.st-hero-tower-canvas {
  transition: transform 0.2s ease-out;
  width: 100%;
  max-width: 320px;
}
.st-hero-caption {
  font-size: 0.75rem;
  color: var(--st-text-secondary);
  text-align: center;
  margin-top: 0.45rem;
}
@keyframes wavePulse {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}
@keyframes towerScan {
  0% { transform: translateY(-20px); opacity: 0; }
  30%, 70% { opacity: 0.6; }
  100% { transform: translateY(150px); opacity: 0; }
}
.st-wave-1 { animation: wavePulse 3.2s infinite ease-in-out; }
.st-wave-2 { animation: wavePulse 3.2s 0.4s infinite ease-in-out; }
.st-wave-3 { animation: wavePulse 3.2s 0.8s infinite ease-in-out; }
.st-scan-line { animation: towerScan 5.5s infinite linear; }

@media (max-width: 1024px) {
  .st-hero-stage {
    grid-template-columns: 1fr;
  }
  .st-hero-tower-wrap {
    order: -1;
  }
}
@media (max-width: 640px) {
  .st-hero {
    padding: 1.1rem;
  }
}
</style>
