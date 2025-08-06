<script lang="ts" setup>
import useMap from "@/hooks/useMap";
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import Graphic from '@arcgis/core/Graphic.js';
import Point from '@arcgis/core/geometry/Point.js';
import SimpleMarkerSymbol from "@arcgis/core/symbols/SimpleMarkerSymbol.js";

const props = defineProps<{
  content: { sz2000X: number, sz2000Y: number }[]
}>()

const mapContainerRef = useTemplateRef("mapContainer")
const { map, view, waitView, destroyMap, addBaseLayer } = useMap()

onMounted(() => {
  view.container = mapContainerRef.value

  addBaseLayer()

  waitView().then(() => {
    props.content.forEach(item => {
      view.graphics.add(new Graphic({
        geometry: new Point({
          x: item.sz2000X,
          y: item.sz2000Y,
          spatialReference: view.spatialReference
        }),
        symbol: new SimpleMarkerSymbol({
          color: 'red',
        })
      }))
    })
  })

})
onUnmounted(() => {
  destroyMap()
})


</script>
<template>
  <div ref="mapContainer" class="map-container"></div>
</template>
<style lang="scss" scoped>
.map-container {
  width: 100%;
  height: 500px;
}
</style>