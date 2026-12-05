import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import './tokens.css'
import './custom.css'

import AtlasLogo from '../components/AtlasLogo.vue'
import DataStatusBadge from '../components/DataStatusBadge.vue'
import PagefindSearch from '../components/PagefindSearch.vue'
import RegionAtlasMap from '../components/RegionAtlasMap.vue'
import GuangsuyunSpotlight from '../components/GuangsuyunSpotlight.vue'
import NetworkPerformanceReport from '../components/NetworkPerformanceReport.vue'
import StreamingAvailabilityMatrix from '../components/StreamingAvailabilityMatrix.vue'
import NetworkTopology from '../components/NetworkTopology.vue'
import BrandDatabaseView from '../components/BrandDatabaseView.vue'
import BrandDossierHeader from '../components/BrandDossierHeader.vue'
import BrandPackageTable from '../components/BrandPackageTable.vue'
import ClientHubView from '../components/ClientHubView.vue'
import HomeAtlas from '../components/HomeAtlas.vue'
import DocNextSteps from '../components/DocNextSteps.vue'
import PageFaqAccordion from '../components/PageFaqAccordion.vue'

import NodeSelectorTool from '../components/tools/NodeSelectorTool.vue'
import PackageComparatorTool from '../components/tools/PackageComparatorTool.vue'
import TrafficCalculatorTool from '../components/tools/TrafficCalculatorTool.vue'
import PerformanceUtilityTool from '../components/tools/PerformanceUtilityTool.vue'
import ClientCompatTool from '../components/tools/ClientCompatTool.vue'
import BrandFilterTool from '../components/tools/BrandFilterTool.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AtlasLogo', AtlasLogo)
    app.component('DataStatusBadge', DataStatusBadge)
    app.component('PagefindSearch', PagefindSearch)
    app.component('RegionAtlasMap', RegionAtlasMap)
    app.component('GuangsuyunSpotlight', GuangsuyunSpotlight)
    app.component('NetworkPerformanceReport', NetworkPerformanceReport)
    app.component('StreamingAvailabilityMatrix', StreamingAvailabilityMatrix)
    app.component('NetworkTopology', NetworkTopology)
    app.component('BrandDatabaseView', BrandDatabaseView)
    app.component('BrandDossierHeader', BrandDossierHeader)
    app.component('BrandPackageTable', BrandPackageTable)
    app.component('ClientHubView', ClientHubView)
    app.component('HomeAtlas', HomeAtlas)
    app.component('DocNextSteps', DocNextSteps)
    app.component('PageFaqAccordion', PageFaqAccordion)

    app.component('NodeSelectorTool', NodeSelectorTool)
    app.component('PackageComparatorTool', PackageComparatorTool)
    app.component('TrafficCalculatorTool', TrafficCalculatorTool)
    app.component('PerformanceUtilityTool', PerformanceUtilityTool)
    app.component('ClientCompatTool', ClientCompatTool)
    app.component('BrandFilterTool', BrandFilterTool)
  },
} satisfies Theme
