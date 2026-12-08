<script setup lang="ts">
import siteConfig from '@data/site-config.json';
</script>

<template>
  <footer class="st-footer" data-pagefind-ignore>
    <div class="st-footer-inner">
      <div>
        <img src="/brand/logo-dark.svg" alt="机场塔 JichangT" width="230" height="40" style="margin-bottom:0.85rem" />
        <p style="font-size:0.9rem;line-height:1.65;color:#C3CCD3;margin:0 0 0.75rem">
          <strong>{{ siteConfig.slogan }}</strong><br />
          机场塔（JichangT）是面向中文用户的原创网络观测科技门户，专注机场推荐、历史测速证据档案、IEPL/IPLC/BGP 线路技术研究、第三方客户端百科与透明消费决策计算。
        </p>
        <p style="font-size:0.8rem;color:#9AA5AE;margin:0">
          Telegram 编辑部与纠错联系：
          <a :href="siteConfig.telegramUrl" target="_blank" rel="nofollow noopener">{{ siteConfig.telegramHandle }}</a>
          （仅本站编辑部联系通道，非光速云或其他被评测品牌官方客服）。
        </p>
      </div>

      <div>
        <h4>快捷栏目导航</h4>
        <div class="st-footer-links">
          <a href="/recommend/">机场推荐</a>
          <a href="/observatory/">性能观测</a>
          <a href="/routes/">线路研究</a>
          <a href="/brands/">品牌档案</a>
          <a href="/pricing/">套餐价格</a>
          <a href="/clients/">客户端百科</a>
          <a href="/academy/">网络学院</a>
          <a href="/intel/">风险情报</a>
          <a href="/ai/">AI 网络专区</a>
          <a href="/tools/">消费决策工具</a>
          <a href="/evidence/">事实证据中心</a>
          <a href="/offers/">机场转达</a>
        </div>
      </div>

      <div>
        <h4>关于与可信度</h4>
        <div class="st-footer-links">
          <a href="/about/">关于机场塔</a>
          <a href="/editorial-policy/">编辑原则</a>
          <a href="/methodology/">评测方法论</a>
          <a href="/methodology/performance/">性能测试规范</a>
          <a href="/disclosure/">商业推广披露</a>
          <a href="/privacy/">隐私政策</a>
          <a href="/terms/">使用条款</a>
          <a href="/changelog/">更新记录</a>
          <a href="/contact/">内容纠错与联系</a>
          <a href="/sitemap/">HTML 网站地图</a>
        </div>
      </div>
    </div>

    <div class="st-footer-bottom">
      <span>{{ siteConfig.copyright }} · jichangt.homes</span>
      <span>商业披露：部分推荐入口含合作推广链接，商业展示顺序不代表客观速度、价格或稳定性排名。</span>
    </div>
  </footer>
</template>
