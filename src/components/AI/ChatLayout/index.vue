<script lang="ts" setup>
import { onUnmounted, ref, watch, nextTick, onMounted } from 'vue';
import Bubble from '../Bubble/index.vue';
import Sender from '../Sender/index.vue';
import { message } from 'ant-design-vue';
import streamRequest from '@/api/streamRequest';
import { ChatMessage, MessageContent, MessageRole, AIChatMessage } from '@/utils/Chat';
import { useRoute, useRouter } from 'vue-router';
import backsvg from '@/assets/back.svg';
import { getMessageList } from '@/api';
import { BASE_URL } from '@/config/ip';

const route = useRoute();
const router = useRouter()

// 请求控制
let requestControl: { abort: () => void } | null = null;

const props = withDefaults(
	defineProps<
		Partial<{
			defaultInput: string; // input框默认值
			apiUrl: string; // 接口请求地址
			showUpload: boolean; // 是否显示上传
			showOnline: boolean; // 是否显示联网搜索
			showThink: boolean; // 是否显示深度思考
			showContext: boolean // 是否显示上下文关联
			showHeader: boolean // 是否显示头部的返回
			withParmas: Record<string, any>
		}>
	>(),
	{
		apiUrl: '/chat',
		showUpload: true,
		showOnline: false,
		showThink: false,
		showHeader: true,
		showContext: true
	}
);

const ChatMessageList = defineModel<ChatMessage[]>('ChatMessageList', {
	required: true,
});

const bubbleRefs = ref<InstanceType<typeof Bubble>[]>([]); // 获取Bubble组件的引用
const inputValue = ref(props.defaultInput || ''); // 输入框内容
const contentContainer = ref<HTMLElement | null>(null); // 内容容器引用
const isUserScrolling = ref(false); // 用户是否正在手动滚动
let scrollTimeout: number | null = null; // 滚动超时定时器
let lastScrollPosition = 0; // 记录上次滚动位置

/** 滚动到底部 */
const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
	if (contentContainer.value) {
		contentContainer.value.scrollTo({
			top: contentContainer.value.scrollHeight,
			behavior,
		});
	}
};

/** 处理用户滚动事件 */
const handleUserScroll = () => {
	if (!contentContainer.value) return;

	// 判断用户是否在向上滚动
	const currentScrollTop = contentContainer.value.scrollTop;
	const isScrollingUp = currentScrollTop < lastScrollPosition;
	lastScrollPosition = currentScrollTop;

	// 如果用户向上滚动，暂停自动滚动
	if (isScrollingUp) {
		isUserScrolling.value = true;

		// // 清除之前的定时器
		// if (scrollTimeout) {
		// 	clearTimeout(scrollTimeout);
		// }

		// // 2秒后如果没有新的用户交互，恢复自动滚动
		// scrollTimeout = window.setTimeout(() => {
		// 	isUserScrolling.value = false;
		// 	// 检查是否已经接近底部
		// 	if (contentContainer.value) {
		// 		const { scrollTop, scrollHeight, clientHeight } = contentContainer.value;
		// 		const distanceToBottom = scrollHeight - (scrollTop + clientHeight);
		// 		// 如果距离底部小于100px，自动滚动到底部
		// 		if (distanceToBottom < 100) {
		// 			scrollToBottom();
		// 		}
		// 	}
		// }, 2000);
	}
};

/** 处理流式消息 */
const handleStream = (result: MessageContent) => {
	// 获取最后一条AI消息，如果没有则创建一条新的
	let lastMessage = ChatMessageList.value[ChatMessageList.value.length - 1] as AIChatMessage;

	// 如果最后一条消息不是AI的或者不存在，则创建一条新的AI消息
	if (!lastMessage || lastMessage.role !== MessageRole.AI) {
		const newMessage: AIChatMessage = {
			id: Date.now().toString(),
			timestamp: Date.now(),
			role: MessageRole.AI,
			content: [],
		};
		ChatMessageList.value.push(newMessage);
		lastMessage = newMessage;
	}

	// 查找是否已有该步骤的内容
	const stepIndex = lastMessage.content.findIndex((item) => item.stepName === result.stepName);
	// 开始状态 - status
	if (result.status === 'start') {
		// 检查是否已存在相同stepName的内容，避免重复添加
		if (stepIndex === -1) {
			lastMessage.content.push({ ...result });
		} else {
			// 如果已存在，则更新该步骤
			lastMessage.content[stepIndex] = { ...result };
		}
	}
	// 处理状态 - 更新数据
	else if (result.status === 'process') {
		if (lastMessage.content[stepIndex].status != 'process') {
			lastMessage.content[stepIndex] = { ...result };
		} else {
			switch (lastMessage.content[stepIndex].data.type) {
				case 'string':
					lastMessage.content[stepIndex].data.data += result.data.data;
					break;
				case 'think-string':
					if (result.data.data.thinkMessage) lastMessage.content[stepIndex].data.data.thinkMessage += result.data.data.thinkMessage;
					if (result.data.data.message) lastMessage.content[stepIndex].data.data.message += result.data.data.message;
					break;
				// 如果需要处理其他类型的数据，可以在这里添加更多的 case
				default:
					lastMessage.content[stepIndex].data.data = result.data.data
					break;
			}
		}
	}
	// 成功/错误状态 - 直接复制结果
	else {
		if (stepIndex === -1) {
			// 如果没有找到步骤，可能是消息顺序问题，创建一个新步骤
			lastMessage.content.push({ ...result });
		} else {
			lastMessage.content[stepIndex] = { ...result };
		}
	}

	// 如果不是用户手动滚动，则自动滚动到底部
	nextTick(() => {
		if (!isUserScrolling.value) {
			scrollToBottom();
		}
	});
};

/** 处理成功消息 */
const handleSuccess = () => {
	message.success('AI消息体回复完成...');
	// 确保最后滚动到底部
	nextTick(() => {
		scrollToBottom();
	});
};

/** 处理失败消息 */
const handleError = () => {
	message.error('AI发生了意外错误...');
};

/** 重置请求参数 */
const resetParams = () => {
	inputValue.value = '';
};

/** 发送消息 */
const sendMessage = ({ text, fileList, params }: SenderMessageParams) => {
	if (requestControl) requestControl.abort();

	// 在添加新消息前，折叠所有现有的消息
	bubbleRefs.value.forEach((bubble) => {
		if (bubble && bubble.closeCollapse) {
			bubble.closeCollapse();
		}
	});

	// 添加用户消息
	ChatMessageList.value.push({
		id: Date.now().toString(),
		content: [
			{
				type: 'string',
				value: text,
			},
			{
				type: 'file',
				value: fileList,
			},
		],
		role: MessageRole.User,
		timestamp: Date.now(),
	});

	// 添加AI消息
	ChatMessageList.value.push({
		id: Date.now().toString(),
		content: [],
		role: MessageRole.AI,
		timestamp: Date.now(),
	});

	// 发送消息后立即滚动到底部
	nextTick(() => {
		scrollToBottom('auto'); // 使用auto而不是smooth，让滚动立即发生
		isUserScrolling.value = false; // 重置滚动状态
	});

	// 发送请求
	requestControl = streamRequest(BASE_URL + props.apiUrl, {
		data: {
			id: route.query.id,
			userContent: [
				{
					type: 'string',
					value: text,
				},
				{
					type: 'file',
					value: fileList,
				},
			],
			params: {
				...params,
				...props.withParmas
			},
			application_type: route.name,

		},
		callbacks: {
			streamCallback: handleStream,
			errorCallback: handleError,
			successCallback: handleSuccess,
		},
	});
	// 重置参数
	resetParams();
};

/** 刷新列表数据 */
const refreshMessageListData = () => {
	if (route.query.id) {
		getMessageList(+route.query.id).then((res) => {
			ChatMessageList.value = res.data || [];
		});
	}
};

// 监听消息列表变化
watch(
	ChatMessageList,
	() => {
		if (!isUserScrolling.value) {
			nextTick(() => {
				scrollToBottom();
			});
		}
	},
	{ deep: true }
);

// 监听路由变化
watch(
	() => route.query.id,
	() => {
		refreshMessageListData();
	}
);

onMounted(() => {
	refreshMessageListData();
});

onUnmounted(() => {
	if (requestControl) requestControl.abort();
	if (scrollTimeout) {
		clearTimeout(scrollTimeout);
	}
});
</script>

<template>
	<div class="chat-container">
		<div class="header-container" v-show="showHeader">
			<a-image class="header-icon" :preview="false" height="20px" :src="backsvg" @click="router.push('/home')" />
			{{ route.meta.name }}
		</div>

		<div class="content-container" ref="contentContainer" @scroll="handleUserScroll">
			<slot name="content-display" v-if="!ChatMessageList || !ChatMessageList.length">
			</slot>
			<slot name="content-bubble" v-else>
				<transition-group enter-active-class="animate__animated animate__fadeInUp my-custom-duration" mode="out-in"
					tag="div">
					<Bubble v-for="(item, index) in ChatMessageList" :key="item.id"
						:ref="(el) => bubbleRefs[index] = el as InstanceType<typeof Bubble>"
						:placement="item.role == MessageRole.AI ? 'start' : 'end'" :message="item"
						:loading="true && item.role == MessageRole.AI && Boolean(item.content.length == 0)" />
				</transition-group>
			</slot>
		</div>

		<div class="bottom-container">
			<slot name="bottom">
				<Sender v-model:input="inputValue" @send="sendMessage" :show-online="showOnline" :show-think="showThink"
					:show-context="showContext" :show-upload="showUpload" />
			</slot>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.chat-container {
	flex-grow: 1;
	height: 100%;
	display: flex;
	flex-flow: column nowrap;
	background: var(--ai-bg);

	.header-container {
		padding: 13px 20px;
		font-size: 18px;
		display: flex;
		align-items: center;
		border-bottom: 1px solid gray;

		:deep(.ant-image) {
			border-radius: 50%;
			overflow: hidden;
			margin-right: 7px;
			cursor: pointer;
		}
	}

	.content-container {
		flex-grow: 1;
		margin-bottom: 15px;
		padding: 15px 0px;
		overflow-y: auto;
		scroll-behavior: smooth; // 添加平滑滚动效果

		&::-webkit-scrollbar {
			display: none;
		}

		.my-custom-duration {
			--animate-duration: 0.5s;
			/* 单独设置淡入动画时间为 0.3s */
		}
	}

	.bottom-container {
		border-top: 1px solid #494949;
		padding: 20px;

		.bottom-function {
			margin: 5px 0px;
			display: flex;

			.function-item {
				display: flex;
				align-items: center;

				.title {
					margin-right: 5px;
					font-size: 12px;
				}
			}
		}

		:deep(.ant-input) {
			color: var(--ai-text-color);
		}
	}
}
</style>
