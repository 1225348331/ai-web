<script lang="ts" setup>
import logoPng from '@/assets/robot.png';
import shipSVG from '@/assets/ship.svg'
import dayjs from 'dayjs';
import { PlusCircleOutlined, AppstoreAddOutlined } from '@ant-design/icons-vue';
import { useRoute, useRouter } from 'vue-router';
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { deleleConveration, getConversationList } from '@/api';
import { Conversation } from '@/utils/Chat';
import closesvg from '@/assets/close.svg';
import { message, Modal } from 'ant-design-vue';
import emitter from '@/utils/mitt';
import { applicationRoute } from '@/router';

const router = useRouter();
const route = useRoute();

// 当前会话ID
const currentConversationId = computed(() => {
	return +route.query.id;
});

// 列表数据
const listData = ref<Conversation[]>([]);

// 导航路由
const gotoRoute = (item: Conversation) => {
	router.push({
		name: item.application_type,
		query: {
			id: item.id,
		},
	});
};

// 前往新聊天界面
const gotoRobotChat = () => {
	router.push({
		name: 'robot-chat',
	});
};

// 删除事件
const confirmDelete = (id: number) => {
	Modal.confirm({
		title: '确认删除该对话吗？',
		onOk: () => {
			deleleConveration(id).then((res) => {
				if (res.code == 200) {
					message.success('会话删除成功');
					refreshSiderData().then(() => {
						gotoRoute(listData.value[0]);
					});
				}
			});
		},
	});
};

/** 刷新数据 */
const refreshSiderData = () => {
	return new Promise((resolve) => {
		getConversationList().then((res) => {
			listData.value = res.data;
			resolve(res.data);
		});
	});
};

/** 获取类型 */
const getApplicationType = (routeName: string) => {
	return applicationRoute.filter((item) => item.name == routeName)[0]?.meta?.name;
};

// 监听刷新侧边栏数据
emitter.on('refreshSiderData', () => {
	refreshSiderData();
});

const liantong = new URL('@/assets/liantong.png', import.meta.url).href
console.log(liantong)

onMounted(() => {
	refreshSiderData();
});

onUnmounted(() => {
	emitter.off('refreshSiderData');
});
</script>
<template>
	<div class="slider-container">
		<div class="slider-header">
			<img :src="liantong" :width="'30px'" :style="{ marginRight: '10px' }" alt="" />
			联通
			<!-- <img :src="logoPng" width="30px" :style="{ marginRight: '10px' }" alt="" /> -->
			<!-- SuMind AI -->
		</div>
		<div class="slider-body">
			<div class="chat-function">
				<div class="chat-function-item" @click="gotoRobotChat">
					<PlusCircleOutlined :style="{ marginRight: '7px' }" />新建聊天
				</div>
				<div class="chat-function-item" @click="router.push('/home')">
					<AppstoreAddOutlined :style="{ marginRight: '7px' }" />智能模组
				</div>
			</div>

			<div class="chat-list-container">
				<div class="chat-list-item" v-for="item in listData" @click="gotoRoute(item)"
					:class="[currentConversationId == item.id ? 'active-item' : '']">
					<div class="chat-list-item-title">
						<span class="title">{{ item.title }}</span>
						<span class="type">{{ getApplicationType(item.application_type) }}</span>
					</div>
					<div class="chat-list-item-info">
						<span>{{ item.message_count }}条对话</span><span>{{ dayjs(item.time).format('YYYY/MM/DD HH:mm:ss') }}</span>
					</div>
					<div class="chat-list-item-close" @click.stop="confirmDelete(item.id)">
						<a-image :width="20" :preview="false" :src="closesvg" />
					</div>
				</div>
			</div>
		</div>
		<div class="slider-bottom"></div>
	</div>
</template>
<style lang="scss" scoped>
.slider-container {
	flex-shrink: 0;
	width: var(--ai-slider-width);
	background: var(--ai-slider-bg);
	display: flex;
	flex-flow: column nowrap;
	overflow: hidden;
	user-select: none;

	.slider-header {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 10px;
		line-height: 20px;
		font-weight: bold;
		font-size: 24px;
		font-family: 'ali-dakai';
		font-weight: 100;
	}

	.slider-body {
		flex-grow: 1;
		display: flex;
		overflow-y: hidden;
		flex-flow: column nowrap;

		.chat-function {
			display: flex;
			justify-content: space-between;
			padding: 5px 18px;

			.chat-function-item {
				box-sizing: border-box;
				width: 48%;
				border-radius: 10px;
				background-color: var(--ai-bg);
				padding: 10px 15px;
				margin-bottom: 20px;
				box-shadow: var(--ai-shadow);
				font-size: 13px;
				text-align: center;
				cursor: pointer;

				&:hover {
					background-color: var(--ai-slider-list-hover);
				}
			}
		}

		.chat-list-container {
			flex-grow: 1;
			padding: 5px 18px 5px;
			overflow-y: auto;

			&::-webkit-scrollbar {
				display: none;
			}

			.chat-list-item {
				border: 2px solid transparent;
				/* 提前占据空间 */
				position: relative;
				border-radius: 10px;
				background-color: var(--ai-bg);
				padding: 10px 15px;
				box-shadow: var(--ai-shadow);
				margin-bottom: 12px;
				transition: all 0.3s;
				cursor: pointer;

				&:hover {
					background-color: var(--ai-slider-list-hover);
					border-color: #315ef8;

					.chat-list-item-close {
						display: block;
					}
				}

				.chat-list-item-title {
					display: flex;
					justify-content: space-between;
					align-items: flex-end;
					font-weight: bold;
					margin-bottom: 12px;

					.title {
						max-width: 60%;
						flex-grow: 1;
						white-space: nowrap; // 防止文本自动换行
						overflow: hidden; // 隐藏溢出的文本
						text-overflow: ellipsis; //使用省略号表示被隐藏的文本
					}

					.type {
						flex-shrink: 0;
						font-size: 12px;
						color: #a9a9a9;
					}
				}

				.chat-list-item-info {
					font-size: 12px;
					color: #a9a9a9;
					display: flex;
					justify-content: space-between;
				}

				.chat-list-item-close {
					display: none;
					position: absolute;
					top: -5px;
					right: -5px;
				}
			}

			.active-item {
				border-color: #315ef8;
			}
		}
	}

	.slider-bottom {
		height: 40px;
	}
}
</style>
