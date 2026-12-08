<script setup lang="ts">
const floors = [
  {
    code: 'F01',
    name: '机场选择层',
    desc: '综合机场推荐、33 家品牌全库、13 家商业筛选与消费决策起点。',
    links: [
      { label: '综合推荐支柱', href: '/recommend/' },
      { label: '33 家品牌库', href: '/brands/' },
      { label: '机场转达入口', href: '/offers/' }
    ]
  },
  {
    code: 'F02',
    name: '套餐价格层',
    desc: '月付、年付实付、折合月价、一次性总流量包与单位流量成本比较。',
    links: [
      { label: '客观价格排行榜', href: '/pricing/ranking/' },
      { label: '光速云 7 档价格', href: '/pricing/guangsuyun/' },
      { label: '成本计算工具', href: '/tools/' }
    ]
  },
  {
    code: 'F03',
    name: '性能观测层',
    desc: '历史测速截图档案、晚高峰边界、三网运营商对比与证据可信度。',
    links: [
      { label: '性能观测中心', href: '/observatory/' },
      { label: '24 份原始证据', href: '/evidence/' },
      { label: '光速云三源档案', href: '/observatory/guangsuyun/' }
    ]
  },
  {
    code: 'F04',
    name: '网络技术层',
    desc: 'IEPL / IPLC / BGP 线路原理、6 大 OS 客户端百科与 30 篇学院知识。',
    links: [
      { label: '线路研究中心', href: '/routes/' },
      { label: '24 款客户端百科', href: '/clients/' },
      { label: '网络学院与 AI', href: '/academy/' }
    ]
  },
  {
    code: 'F05',
    name: '风险情报层',
    desc: '历史价格冲突、归档状态记录、跑路风险模型与虚假测速识别。',
    links: [
      { label: '风险情报档案', href: '/intel/' },
      { label: '评测方法规范', href: '/methodology/performance/' },
      { label: '商业披露声明', href: '/disclosure/' }
    ]
  }
];
</script>

<template>
  <section aria-label="五层观测塔内容结构" style="margin:2rem 0">
    <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem">
      <h2 style="margin:0;border:none;padding:0">五层观测塔内容结构（F01–F05）</h2>
      <span style="font-size:0.84rem;color:var(--st-text-secondary)">楼层编号用于全站信息组织导航，不代表任何品牌评分或性能等级</span>
    </div>

    <div style="display:flex;flex-direction:column;gap:0.7rem">
      <div
        v-for="fl in floors"
        :key="fl.code"
        class="st-card"
        style="display:grid;grid-template-columns:92px 1fr auto;gap:1rem;align-items:center;padding:1rem 1.25rem"
      >
        <div class="mono-num" style="font-size:1.35rem;font-weight:800;color:var(--st-amber);border-right:1px solid var(--st-border);padding-right:0.75rem">
          {{ fl.code }}
        </div>
        <div>
          <strong style="color:var(--st-deep-ink);font-size:1.02rem">{{ fl.name }}</strong>
          <p style="margin:0.2rem 0 0;font-size:0.88rem;color:var(--st-text-secondary)">{{ fl.desc }}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem">
          <a
            v-for="l in fl.links"
            :key="l.href"
            :href="l.href"
            class="st-btn-secondary"
            style="padding:0.32rem 0.65rem;font-size:0.82rem"
          >
            {{ l.label }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@media (max-width: 820px) {
  .st-card {
    grid-template-columns: 1fr !important;
    gap: 0.65rem !important;
  }
  .mono-num {
    border-right: none !important;
    border-bottom: 1px solid var(--st-border);
    padding-bottom: 0.35rem;
  }
}
</style>
