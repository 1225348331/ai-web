<script lang="ts" setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import {
	MonitorUpIcon as UploadIcon,
	Send as SendIcon,
	EarthIcon as OnlineIcon,
	SparkleIcon as ThinkIcon,
	Cable as ContextIcon
} from 'lucide-vue-next';
import { message, type UploadChangeParam, type UploadFile } from 'ant-design-vue';
import uploadItem from './uploadItem.vue';
import { BASE_URL } from '@/config/ip';

// 定义按钮接口
interface ToolButton {
	id: string;
	text?: string;
	icon?: any;
	tooltip?: string;
	active?: boolean;
	handler?: (item: ToolButton) => void;
	show?: boolean
}

// 定义props
const props = withDefaults(
	defineProps<{
		inputHeight?: string;
		showActionHints?: boolean;
		leftButtons?: ToolButton[];
		rightButtons?: ToolButton[];
		showUpload?: boolean; // 是否显示上传
		showOnline?: boolean; // 是否显示联网搜索
		showThink?: boolean; // 是否显示深度思考
		showContext?: boolean // 是否显示上下文关联
	}>(),
	{
		inputHeight: '60px',
		showActionHints: true,
		showUpload: true,
		showOnline: false,
		showThink: false,
		showContext: true
	}
);

const leftButtons = ref<ToolButton[]>([
	{
		id: 'context-relationship',
		icon: ContextIcon,
		tooltip: '上下文关联',
		active: true,
		handler: (item) => {
			message.success(item.active ? '上下文已关联' : '已取消上下文关联');
		},
		show: props.showContext,
	},
	{
		id: 'web-search',
		icon: OnlineIcon,
		tooltip: '联网搜索',
		active: false,
		handler: () => {
			message.warning('联网搜索暂未开放...');
		},
		show: props.showOnline,
	},
	{
		id: 'deep-think',
		icon: ThinkIcon,
		tooltip: '深度思考',
		active: false,
		show: props.showThink,
	},
]);

const inputText = defineModel<string>('input');

const emit = defineEmits<{
	(e: 'send', params: SenderMessageParams): void;
	(e: 'file-upload', files: FileList): void;
	(e: 'button-click', button: ToolButton): void;
}>();

const textareaRef = ref<HTMLTextAreaElement | null>(null); // 输入框Ref
const fileList = ref<UploadFile[]>([]); // 文件列表

// 调整文本区域高度
const adjustTextareaHeight = () => {
	if (textareaRef.value) {
		textareaRef.value.style.height = 'auto';
		textareaRef.value.style.height = `${textareaRef.value.scrollHeight}px`;
	}
};

// 发送消息
const handleSend = () => {
	if (inputText.value.trim()) {
		emit(
			'send',
			{
				text: inputText.value,
				fileList: fileList.value.map((item) => item.response.files[0].filename),
				params: {
					contextLink: leftButtons.value[0].active,
					online: leftButtons.value[1].active,
					think: leftButtons.value[2].active
				}
			}
		);
		inputText.value = '';
		fileList.value.length = 0;
		adjustTextareaHeight();
	}
};

// 换行
const handleNewLine = () => {
	// if (textareaRef.value) {
	// 	const start = textareaRef.value.selectionStart;
	// 	const end = textareaRef.value.selectionEnd;
	// 	inputText.value = inputText.value.substring(0, start) + '\n' + inputText.value.substring(end);
	// 	nextTick(() => {
	// 		textareaRef.value!.selectionStart = textareaRef.value!.selectionEnd = start + 1;
	// 		adjustTextareaHeight();
	// 	});
	// }
};

// 文件上传事件
const handleFileChange = (info: UploadChangeParam) => { };

// 文件上传前的回调
const beforeUpload = () => { };

// 处理按钮点击
const handleButtonClick = (button: ToolButton) => {
	button.active = !button.active
	emit('button-click', button);
	if (button.handler) {
		button.handler(button);
	}
};

// 删除文件
const handleDeleteFile = (file: UploadFile) => {
	fileList.value = fileList.value.filter((item) => item.uid != file.uid);
};

onMounted(() => {
	adjustTextareaHeight();
});

watch(() => inputText, adjustTextareaHeight);
</script>

<template>
	<div class="ai-input-container" :style="{ '--input-height': inputHeight }">
		<!-- 文件列表 -->
		<div class="uploadList" v-show="fileList.length">
			<uploadItem v-for="item in fileList" :file="item" @delete-file="handleDeleteFile(item)" />
		</div>

		<!-- 文本输入区域 -->
		<div class="input-area">
			<textarea ref="textareaRef" v-model="inputText" placeholder="按 Enter 发送，Shift + Enter 换行"
				@keydown.enter.exact.prevent="handleSend" @keydown.shift.enter.exact="handleNewLine"
				@input="adjustTextareaHeight"></textarea>
		</div>

		<!-- 底部操作栏 -->
		<div class="action-bar">
			<div class="left-tools">
				<template v-for="(btn, index) in leftButtons" :key="index">
					<button class="tool-button" :class="{ active: btn.active }" :title="btn.tooltip"
						@click="handleButtonClick(btn)" v-show="btn.show">
						<component :is="btn.icon" v-if="btn.icon" :size="14" :style="{ marginRight: '5px' }" />
						<span v-if="btn.tooltip">{{ btn.tooltip }}</span>
					</button>
				</template>
			</div>
			<div class="right-tools">
				<!-- 文件上传按钮 -->
				<div class="send-button" title="上传文件" v-show="showUpload">
					<a-upload v-model:file-list="fileList" name="avatar" list-type="picture-card" class="avatar-uploader"
						:show-upload-list="false" :action="`${BASE_URL}/upload`" :before-upload="beforeUpload"
						@change="handleFileChange" multiple>
						<UploadIcon />
					</a-upload>
				</div>
				<div class="send-button" :disabled="!inputText.trim()" @click="handleSend">
					<SendIcon />
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.ai-input-container {
	--input-height: v-bind(inputHeight);
	--primary-color: #1668dc;
	--primary-hover: #1668dc;
	--border-color: rgba(229, 231, 235, 0.5);
	--border-radius: 0.75rem;
	--button-hover-bg: #f3f4f6;
	--button-active-bg: #e5e7eb;
	--disabled-color: #9ca3af;

	width: 100%;
	display: flex;
	flex-direction: column;
	border: 1px solid var(--border-color);
	border-radius: var(--border-radius);
	background-color: var(--ai-bg);
	box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
	transition: all 0.2s ease;
	overflow: hidden;

	&:focus-within {
		border-color: var(--primary-color);
		box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2);
	}
}

.uploadList {
	display: flex;
	padding: 0.5rem 1rem;
	gap: 15px;
	border-bottom: 1px solid gray;
	overflow: hidden;
}

.input-area {
	padding: 0.75rem 1rem 0rem;

	textarea {
		width: 100%;
		min-height: var(--input-height);
		max-height: var(--input-height);
		border: none;
		resize: none;
		outline: none;
		font-family: inherit;
		font-size: 1rem;
		line-height: 1.5;
		color: var(--text-color);
		background-color: transparent;
		overflow-y: auto;

		&::placeholder {
			color: var(--disabled-color);
		}

		&::-webkit-scrollbar {
			display: none;
		}
	}
}

.action-bar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 0rem 1rem 0.5rem;

	.left-tools,
	.right-tools {
		display: flex;
		align-items: center;
		gap: 1rem;

		.tool-button {
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 0.3rem 1rem;
			background: none;
			border: none;
			border-radius: 0.375rem;
			color: var(--ai-text);
			border: 1px solid gray;
			cursor: pointer;
		}

		.active {
			background: var(--primary-color);
			border-color: transparent;
		}
	}

	.send-button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		border: none;
		border-radius: 50%;
		background-color: var(--primary-color);
		color: white;
		cursor: pointer;
		overflow: hidden;

		:deep(.ant-upload) {
			width: 100%;
			height: 100%;
			border: 0px;
			color: #fff;
			margin-bottom: 0px;
		}

		&:disabled {
			background-color: var(--disabled-color);
			cursor: not-allowed;
			transform: none;
		}

		svg {
			width: 1.25rem;
			height: 1.25rem;
		}
	}
}
</style>
