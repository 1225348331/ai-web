<script lang="ts" setup>
import EchartsRender from "./EchartsRender.vue";
import SectionEchartsRender from "./SectionEchartsRender.vue";
import MDRender from "./MDRender.vue";
import ObjectRender from "./ObjectRender.vue";
import text2imageRender from "./Text2ImageRender.vue";
import Text2VideoRender from "./Text2VideoRender.vue";
import TableRender from "./TableRender.vue";
import SiteSeekTableRender from "./SiteSeekTableRender.vue";
import SiteSeekSqlRender from "./SiteSeekSqlRender .vue";
import SiteSeekChartRender from "./SiteSeekChartRender.vue";
import ImageRender from "./ImageRender.vue";
import PointMapRender from "./PointMapRender.vue";
import HeatmapRender from "./HeatmapRender.vue";
import ThinkMDRender from "./ThinkMDRender.vue";

import type { AIData } from "@/utils/Chat";
import SiteSeekLandSelectRender from "./SiteSeekLandSelectRender.vue";

defineProps<{
  content: AIData
}>()

</script>

<template>
  <div>
    <MDRender v-if="['string', 'siteseek-chart-string'].includes(content.type)" :content="content.data" />
    <ObjectRender v-else-if="content.type === 'object'" :content="content.data" />
    <EchartsRender v-else-if="content.type === 'echarts'" :content="content.data" />
    <EchartsRender v-else-if="content.type === 'echarts-array'" v-for="item in content.data" :content="item" />
    <SectionEchartsRender v-else-if="content.type === 'section-echarts'" :content="content.data" />
    <SectionEchartsRender v-else-if="content.type === 'section-echarts-array'" v-for="item in content.data"
      :content="item" />
    <text2imageRender v-else-if="content.type === 'text2image'" :content="content.data" />
    <Text2VideoRender v-else-if="content.type === 'text2video'" :content="content.data" />
    <TableRender v-else-if="content.type === 'table'" :content="content.data" />
    <SiteSeekSqlRender v-else-if="content.type === 'siteseek-sql-array'" v-for="item in content.data" :content="item" />
    <SiteSeekTableRender v-else-if="content.type === 'siteseek-table-array'" v-for="item in content.data"
      :content="item" />
    <SiteSeekChartRender v-else-if="content.type === 'siteseek-chart-array'" v-for="item in content.data"
      :content="item" />
    <ImageRender v-else-if="content.type === 'image'" :content="content.data" />
    <ImageRender v-else-if="content.type === 'image-array'" v-for="item in content.data" :content="item" />
    <PointMapRender v-else-if="content.type === 'point-map'" :content="content.data" />
    <HeatmapRender v-else-if="content.type === 'heatmap-map'" :content="content.data" />
    <ThinkMDRender v-else-if="content.type === 'think-string'" :content="content.data" />
    <SiteSeekLandSelectRender v-else-if="content.type === 'siteseek-land-select'" :content="content.data" />
    <div v-else>未知的数据类型，渲染组件待扩展...</div>
  </div>
</template>

<style lang="scss" scoped></style>