<script lang="ts" setup>
	import { applicationRoute } from '@/router';
	import emitter from '@/utils/mitt';
	import { RouteRecordRaw, useRouter } from 'vue-router';
	const router = useRouter();

	const gotoRoute = (item: RouteRecordRaw) => {
		router.push({
			name: item.name,
		})
	};
</script>
<template>
	<div class="application-container">
		<div class="title">业务智慧体</div>
		<div class="application-list">
			<div class="application-list-item" v-for="item in applicationRoute" @click="gotoRoute(item)">
				<a-image
					class="application-list-item-icon"
					:preview="false"
					height="50px"
					width="50px"
					:src="item.meta.iconUrl"
				/>
				<div class="info">
					<span>{{ item.meta.name }}</span>
					<span class="description">{{ item.meta.description }}</span>
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
	.application-container {
		width: 100%;
		height: 100%;
		padding: 20px;
		user-select: none;

		* {
			font-family: 'ali-105';
		}

		.title {
			font-size: 22px;
			text-align: center;
			font-weight: bolder;
		}

		.application-list {
			width: 65%;
			margin: 20px auto;
			display: flex;
			flex-flow: row wrap;
			justify-content: flex-start;
			align-items: flex-start;

			.application-list-item {
				box-sizing: border-box;
				width: 28%;
				margin: 15px;
				padding: 20px 13px;
				background: var(--ai-slider-bg);
				border-radius: 7px;
				aspect-ratio: 5.2;
				color: var(--ai-text-color);
				display: flex;
				cursor: pointer;

				:deep(.ant-image) {
					flex-shrink: 0;
					border-radius: 50%;
					overflow: hidden;
				}

				.info {
					display: flex;
					flex-flow: column nowrap;
					margin-left: 15px;
					font-size: 16px;

					.description {
						margin-top: 5px;
						color: #868081;
						font-size: 14px;
					}
				}
			}
		}
	}
</style>
