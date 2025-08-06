<script lang="ts" setup>
import Slider from './Slider/index.vue';
</script>

<template>
	<div class="app-container">
		<div class="ai-container">
			<Slider/>
			<div class="right-container">
				<router-view v-slot="{ Component }">
					<transition name="slide-fade" mode="out-in">
						<component :is="Component" />
					</transition>
				</router-view>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.app-container {
	width: 100vw;
	height: 100vh;
	overflow: hidden;

	.ai-container {
		--ai-slider-width: 16%;
		--ai-slider-bg: #26262c;
		--ai-slider-list-bg: #1e1e1e;
		--ai-slider-text: #bbbbbb;
		--ai-slider-header-text: #fff;
		--ai-bg: #1e1e1e;
		--ai-text-color: #fff;
		--ai-slider-list-hover: #323232;
		--ai-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.05);

		width: 100%;
		height: 100%;
		overflow: hidden;
		display: flex;
		border: 1px solid hsla(0, 0%, 100%, 0.192);
		box-shadow: 50px 50px 100px 10px rgba(0, 0, 0, 0.1);
		color: var(--ai-text-color) !important;
		font-size: 14px;

		.right-container {
			flex-grow: 1;
			height: 100%;
			background: var(--ai-bg);
			overflow: hidden;

			/* 向下滑动淡出效果的样式 */
			.slide-fade-enter-active {
				transition: all 0.1s ease;
			}

			.slide-fade-leave-active {
				transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
			}

			.slide-fade-enter-from,
			.slide-fade-leave-to {
				transform: translateY(-20px);
				opacity: 0;
			}
		}
	}
}
</style>
