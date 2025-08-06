<script lang="ts" setup>
import ContentRender from './ContentRender/index.vue';
import userPng from '@/assets/user.svg';
import { AIChatMessage, UserChatMessage } from '@/utils/Chat';
import { SlackOutlined, SyncOutlined, CheckCircleTwoTone, CloseCircleFilled } from '@ant-design/icons-vue';
import { ref, watch } from 'vue';
import FileItem from './FileItem.vue';


const chatRobotPng = import.meta.env.VITE_APP_DEFAULT_IMAGE

const props = withDefaults(
	defineProps<{
		placement?: 'start' | 'end';
		message?: AIChatMessage | UserChatMessage;
		loading?: boolean;
		avatarImg?: string;
	}>(),
	{
		placement: 'start',
		loading: false,
	}
);

const activeKey = ref([]);

/** 关闭折叠 */
const closeCollapse = () => {
	activeKey.value.length = 0;
};

/** 键盘按键 */
const handleKeydown = (event: KeyboardEvent) => {
	if (event.key === 'q' || event.key === 'Q') {
		closeCollapse()
	}
}

watch(
	() => props.message,
	() => {
		activeKey.value = (props.message as AIChatMessage).content.map((item) => item.stepName);
	},
	{
		deep: true,
	}
);

defineExpose({
	closeCollapse,
});
</script>
<template>
	<div class="bubble-container" :class="placement">
		<div class="bubble-avatar">
			<img class="bubble-avatar-img" :src="placement == 'start' ? chatRobotPng : userPng" alt="" />
		</div>
		<div class="bubble-content loading" v-show="loading">
			<SlackOutlined spin size="small" />
			思考中...
		</div>
		<!-- 用户问题 -->
		<div class="user-content" v-if="!loading && placement == 'end' && message && message.content">
			<div class="file-content">
				<div class="file-content-item"
					v-if="(message as UserChatMessage).content[1].value && (message as UserChatMessage).content[1].value.length"
					v-for="item in (message as UserChatMessage).content[1].value">
					<FileItem :file="item" />
				</div>
			</div>
			<div class="bubble-content " v-html="(message as UserChatMessage).content[0].value"></div>
		</div>
		<!-- AI回复 -->
		<div class="bubble-content ai-content" v-else-if="!loading && placement == 'start'" tabindex="0"
			@keydown="handleKeydown">
			<a-collapse v-model:activeKey="activeKey" expand-icon-position="start">
				<a-collapse-panel v-for="(item) in (message as AIChatMessage).content" :key="item.stepName">
					<!-- 渲染内容 -->
					<ContentRender v-if="item.data" :content="item.data" />
					<!-- 头部状态 -->
					<template #header>
						<!-- 步骤名称 -->
						{{ item.stepName }}
						<!-- 状态图标 -->
						<div :style="{ marginLeft: '15px' }">
							<SyncOutlined spin v-show="['start', 'process'].includes(item.status)" />
							<CheckCircleTwoTone two-tone-color="#52c41a" v-show="item.status == 'success'" />
							<CloseCircleFilled :style="{ color: 'red' }" v-show="item.status == 'error'" />
						</div>
					</template>
					<!-- 尾部时间 -->
					<template #extra>
						<span v-show="item.duration">{{ item.duration }}s</span>
					</template>
				</a-collapse-panel>
			</a-collapse>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.bubble-container {
	width: 100%;
	display: flex;
	margin: 15px 0px;

	.bubble-content {
		position: relative;
		box-sizing: border-box;
		min-width: 0;
		max-width: 80%;
		color: #fff;
		background: #26262c;
		font-size: 16px;
		word-break: break-word;
		padding: 16px;
		border-radius: 8px;
		line-height: 1.2rem;

		:deep(.ant-collapse) {
			width: 100%;
			border-radius: 8px;
			overflow: hidden;

			.ant-collapse-item {
				border-bottom-style: dashed;

				.ant-collapse-header {
					color: #fff;
					background: #1d1d1d;

					.ant-collapse-header-text {
						font-weight: bolder;
						display: flex;
						align-items: center;
					}
				}

				.ant-collapse-content {
					color: #fff;
					border-top: 1px solid rgba(0, 0, 0, 0.4);
					background: transparent;
				}
			}
		}
	}

	.user-content {
		display: flex;
		flex-flow: column nowrap;
		justify-content: flex-end;
		align-items: flex-end;
		max-width: 50%;
		gap: 5px;

		.bubble-content {
			max-width: 100%;
		}

		.file-content {
			display: flex;
			flex-flow: row wrap;
			align-items: center;
			gap: 20px;
		}
	}

	.ai-content {
		width: 75%;
	}

	.loading {
		display: flex;
		align-items: center;
	}

	.bubble-avatar-img {
		width: 42px;
		height: 42px;
		border-radius: 50%;
		margin: 0px 15px;
	}
}

.start {
	justify-content: start;
}

.end {
	justify-content: end;
	flex-direction: row-reverse;
}
</style>
