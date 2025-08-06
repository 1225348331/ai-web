<script lang="ts" setup>
import useMap from "@/hooks/useMap";
import { onMounted, ref, useTemplateRef } from "vue";
import Graphic from '@arcgis/core/Graphic.js';
import Point from '@arcgis/core/geometry/Point.js';
import SimpleMarkerSymbol from "@arcgis/core/symbols/SimpleMarkerSymbol.js";
import HeatMapRenderer from '@arcgis/core/renderers/HeatmapRenderer'
import FeatureLayer from '@arcgis/core/layers/FeatureLayer'

const props = defineProps<{
  content: { sz2000X: number, sz2000Y: number }[]
}>()

const mapContainerRef = useTemplateRef("mapContainer")
const { map, view, waitView, destroyMap, addBaseLayer } = useMap()

const renderer = new HeatMapRenderer({
	colorStops: [
		{ color: [133, 193, 200, 0], ratio: 0 },
		{ color: [133, 193, 200, 0], ratio: 0.01 },
		{ color: [133, 193, 200, 255], ratio: 0.01 },
		{ color: [133, 193, 200, 255], ratio: 0.01 },
		{ color: [144, 161, 190, 255], ratio: 0.0925 },
		{ color: [156, 129, 132, 255], ratio: 0.175 },
		{ color: [167, 97, 170, 255], ratio: 0.2575 },
		{ color: [175, 73, 128, 255], ratio: 0.34 },
		{ color: [184, 48, 85, 255], ratio: 0.4225 },
		{ color: [192, 24, 42, 255], ratio: 0.505 },
		{ color: [200, 0, 0, 255], ratio: 0.5875 },
		{ color: [211, 51, 0, 255], ratio: 0.67 },
		{ color: [222, 102, 0, 255], ratio: 0.7525 },
		{ color: [233, 153, 0, 255], ratio: 0.835 },
		{ color: [244, 204, 0, 255], ratio: 0.9175 },
		{ color: [255, 255, 0, 255], ratio: 1 }
	],
	field: 'num',
	maxDensity: 0.1,
	minDensity: 0,
	radius: 35,
	valueExpression: '$feature.num'
});

let heatMapLayer: FeatureLayer | null

const addHeatMap = (pointArr: { sz2000X: number, sz2000Y: number }[]) => {
	if (heatMapLayer) map.remove(heatMapLayer)
	const graphicArr = []
	pointArr.forEach(item => {
		if (item.sz2000X) {
			const graphic = new Graphic({
				geometry: new Point({ longitude: item.sz2000X, latitude: item.sz2000Y, spatialReference: view.spatialReference }),
				attributes: {
					num: 10
				}
			});
			graphicArr.push(graphic)
		}
	})

	heatMapLayer = new FeatureLayer({
		source: graphicArr,
		renderer,
		objectIdField: "OBJECTID",
		fields: [{
			name: "OBJECTID",
			type: "oid"
		}, {
			name: "num",
			type: "integer"
		}],
		spatialReference: view.spatialReference,
		opacity: 0.5
	})

	map.add(heatMapLayer)
	view.goTo(heatMapLayer.fullExtent)
}


onMounted(() => {
  view.container = mapContainerRef.value

  addBaseLayer()

  waitView().then(() => {
    addHeatMap(props.content)
  })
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