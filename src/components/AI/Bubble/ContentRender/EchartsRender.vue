<script lang="ts" setup>
	import { onMounted, ref } from 'vue';
	import * as echarts from 'echarts';

	const props = defineProps<{
		content: { x: string; y: string; z: string }[];
	}>();

	// 定义 ref 并指定类型为 HTMLDivElement 或者 null
	const echartsContainerRef = ref<HTMLDivElement | null>(null);

	onMounted(() => {
		// 确保 DOM 元素已经被正确挂载
		if (echartsContainerRef.value) {
			// 使用 echarts 初始化图表
			const chartInstance = echarts.init(echartsContainerRef.value);
			// 设置图表的选项
			const option = {
				backgroundColor: '#1d1d1d',
				tooltip: {
					trigger: 'axis',
				},
				textStyle: {
					color: '#fff',
				},
				xAxis: {
					data: props.content.map((item, index) => index),
				},
				yAxis: {
					name: '高度',
				},
				series: [
					{
						name: '高度',
						type: 'line',
						data: props.content.map((item) => item.z),
					},
				],
			};
			// 应用图表的选项
			chartInstance.setOption(option);
		}
	});
</script>
<template>
	<div class="echarts-container" ref="echartsContainerRef"></div>
</template>
<style lang="scss" scoped>
	.echarts-container {
		width: 100%;
		height: 400px; // 确保容器有固定的高度
	}
</style>
