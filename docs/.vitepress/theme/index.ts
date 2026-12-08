import type { Theme } from 'vitepress';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/lab-charts.css';

import SignalTowerLayout from './layouts/SignalTowerLayout.vue';
import SignalTowerHero from './components/SignalTowerHero.vue';
import TowerFloorsNav from './components/TowerFloorsNav.vue';
import GuangsuyunFixedPlans from './components/GuangsuyunFixedPlans.vue';
import CommercialTop13Grid from './components/CommercialTop13Grid.vue';
import BrandDirectory from './components/BrandDirectory.vue';
import BrandOfferCard from './components/BrandOfferCard.vue';
import AffiliateCta from './components/AffiliateCta.vue';
import EvidenceBadge from './components/EvidenceBadge.vue';
import EvidenceLightbox from './components/EvidenceLightbox.vue';
import RankingTable from './components/RankingTable.vue';
import FaqAccordion from './components/FaqAccordion.vue';

import PerformanceMonitoringChart from './components/lab/PerformanceMonitoringChart.vue';
import HistoricalMeasurementChart from './components/lab/HistoricalMeasurementChart.vue';
import PeakHourComparisonChart from './components/lab/PeakHourComparisonChart.vue';
import LatencyDistributionChart from './components/lab/LatencyDistributionChart.vue';
import ServiceAvailabilityMatrix from './components/lab/ServiceAvailabilityMatrix.vue';
import NetworkPathObservatory from './components/lab/NetworkPathObservatory.vue';
import InfrastructureSnapshot from './components/lab/InfrastructureSnapshot.vue';
import PriceHistoryTimeline from './components/lab/PriceHistoryTimeline.vue';
import EvidenceCoverageReport from './components/lab/EvidenceCoverageReport.vue';
import RiskEventTimeline from './components/lab/RiskEventTimeline.vue';

import ToolPerformanceCompare from './components/tools/ToolPerformanceCompare.vue';
import ToolMetricExplainer from './components/tools/ToolMetricExplainer.vue';
import ToolHistoryQuery from './components/tools/ToolHistoryQuery.vue';
import ToolRouteCompare from './components/tools/ToolRouteCompare.vue';
import ToolEvidenceLookup from './components/tools/ToolEvidenceLookup.vue';
import ToolBrandCompare from './components/tools/ToolBrandCompare.vue';
import ToolBudgetCalculator from './components/tools/ToolBudgetCalculator.vue';
import ToolTrafficEstimator from './components/tools/ToolTrafficEstimator.vue';
import ToolUnitCostCalculator from './components/tools/ToolUnitCostCalculator.vue';
import ToolClientCompatibility from './components/tools/ToolClientCompatibility.vue';

export default {
  Layout: SignalTowerLayout,
  enhanceApp({ app }) {
    app.component('SignalTowerHero', SignalTowerHero);
    app.component('TowerFloorsNav', TowerFloorsNav);
    app.component('GuangsuyunFixedPlans', GuangsuyunFixedPlans);
    app.component('CommercialTop13Grid', CommercialTop13Grid);
    app.component('BrandDirectory', BrandDirectory);
    app.component('BrandOfferCard', BrandOfferCard);
    app.component('AffiliateCta', AffiliateCta);
    app.component('EvidenceBadge', EvidenceBadge);
    app.component('EvidenceLightbox', EvidenceLightbox);
    app.component('RankingTable', RankingTable);
    app.component('FaqAccordion', FaqAccordion);

    app.component('PerformanceMonitoringChart', PerformanceMonitoringChart);
    app.component('HistoricalMeasurementChart', HistoricalMeasurementChart);
    app.component('PeakHourComparisonChart', PeakHourComparisonChart);
    app.component('LatencyDistributionChart', LatencyDistributionChart);
    app.component('ServiceAvailabilityMatrix', ServiceAvailabilityMatrix);
    app.component('NetworkPathObservatory', NetworkPathObservatory);
    app.component('InfrastructureSnapshot', InfrastructureSnapshot);
    app.component('PriceHistoryTimeline', PriceHistoryTimeline);
    app.component('EvidenceCoverageReport', EvidenceCoverageReport);
    app.component('RiskEventTimeline', RiskEventTimeline);

    app.component('ToolPerformanceCompare', ToolPerformanceCompare);
    app.component('ToolMetricExplainer', ToolMetricExplainer);
    app.component('ToolHistoryQuery', ToolHistoryQuery);
    app.component('ToolRouteCompare', ToolRouteCompare);
    app.component('ToolEvidenceLookup', ToolEvidenceLookup);
    app.component('ToolBrandCompare', ToolBrandCompare);
    app.component('ToolBudgetCalculator', ToolBudgetCalculator);
    app.component('ToolTrafficEstimator', ToolTrafficEstimator);
    app.component('ToolUnitCostCalculator', ToolUnitCostCalculator);
    app.component('ToolClientCompatibility', ToolClientCompatibility);
  }
} satisfies Theme;
