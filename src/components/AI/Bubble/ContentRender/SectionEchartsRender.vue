<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps<{
	content: {
		title: string;
		fillArea: number;
		cutArea: number;
		fillVolume: number
		cutVolume: number
		effectiveLength: number
		data: {
			x: string;
			y: string;
			z: number;
			dis: number;
			standardZ: number;
			maintainZ: number;
			maxWaterZ: number
			minWaterZ: number
		}[];
	};
}>();

const echartsContainerRef = ref<HTMLDivElement | null>(null);
let chartInstance: echarts.ECharts | null = null;

const updateChart = () => {
	if (!chartInstance) return;

	const option = {
		title: {
			text: '桩号名称：' + props.content.title,
			subtext: `填方面积:${props.content.fillArea.toFixed(2)}m²  挖方面积:${props.content.cutArea.toFixed(2)}m²`,
			textStyle: {
				color: '#fff',
			},
			left: 'center',
			padding: 15,
		},
		backgroundColor: '#1d1d1d',
		tooltip: {
			trigger: 'axis',
			axisPointer: {
				type: 'cross',
			},
		},
		legend: {
			data: [
				'测量断面',
				'标准断面',
				'维护断面',
				'最高通航水位',
				'最低通航水位'
			],
			textStyle: {
				color: '#fff',
			},
			left: 'right',
			width: '300'
		},
		grid: {
			left: '3%',
			right: '4%',
			bottom: '2%',
			containLabel: true,
		},
		xAxis: {
			type: 'value',
			name: '距离',
			nameTextStyle: {
				color: '#fff',
			},
			min: 'dataMin',
			max: 'dataMax',
			axisLine: {
				lineStyle: {
					color: '#fff',
				},
				onZero: false,
			},
			splitLine: {
				show: false,
			},
			axisLabel: {
				color: '#fff',
			},
		},
		yAxis: {
			type: 'value',
			name: '高程',
			nameTextStyle: {
				color: '#fff',
			},
			axisLine: {
				lineStyle: {
					color: '#fff',
				},
				onZero: false,
			},
			splitLine: {
				lineStyle: {
					opacity: 0.4,
					type: 'dashed',
				},
			},
			axisLabel: {
				color: '#fff',
			},
		},
		series: [
			{
				name: '测量断面',
				type: 'line',
				showSymbol: false,
				data: props.content.data.map((item) => ({
					value: [item.dis, item.z.toFixed(2)],
					name: item.dis.toString(),
				})),
			},
			{
				name: '标准断面',
				type: 'line',
				showSymbol: false,
				data: props.content.data.map((item) => ({
					value: [item.dis, item.standardZ.toFixed(2)],
					name: item.dis.toString(),
				})),
			},
			{
				name: '维护断面',
				type: 'line',
				showSymbol: false,
				data: props.content.data.map((item) => ({
					value: [item.dis, item.maintainZ.toFixed(2)],
					name: item.dis.toString(),
				})),
			},
			{
				name: '最高通航水位',
				type: 'line',
				showSymbol: false,
				data: props.content.data.map((item) => ({
					value: [item.dis, item.maxWaterZ.toFixed(2)],
					name: item.dis.toString(),
				})),
				lineStyle: {
					type: 'dashed'
				}
			},
			{
				name: '最低通航水位',
				type: 'line',
				showSymbol: false,
				data: props.content.data.map((item) => ({
					value: [item.dis, item.minWaterZ.toFixed(2)],
					name: item.dis.toString(),
				})),
				lineStyle: {
					type: 'dashed'
				}
			}
		],
	};

	if (props.content.cutVolume) option.title.subtext += `  有效长度:${props.content.effectiveLength?.toFixed(2)}m  挖方体积:${props.content.cutVolume.toFixed(2)}m³`

	chartInstance.setOption(option);
};

onMounted(() => {
	if (echartsContainerRef.value) {
		chartInstance = echarts.init(echartsContainerRef.value);
		updateChart();

		// 添加窗口大小变化时的响应式调整
		window.addEventListener('resize', () => {
			chartInstance?.resize();
		});
	}
});

// 监听props变化更新图表
watch(() => props.content, updateChart, { deep: true });

</script>

<template>
	<div class="echarts-container" ref="echartsContainerRef"></div>
</template>

<style lang="scss" scoped>
.echarts-container {
	width: 100%;
	height: 400px;
}
</style>
