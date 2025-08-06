<script lang="ts" setup>
import { Modal, UploadFile } from 'ant-design-vue';
import { filesize } from 'filesize';
import { computed } from 'vue';
import closesvg from '@/assets/close.svg'

const emit = defineEmits<{
	(e: 'deleteFile'): void
}>()


const props = withDefaults(defineProps<{
	file: UploadFile;
	showClose?: boolean
}>(), {
	showClose: true
});

const loading = computed(() => {
	return props.file.percent !== undefined && props.file.status == 'uploading'
})

// 使用 Vite glob 导入所有图标
const iconModules = import.meta.glob('@/assets/filesvg/*.svg', { eager: true, query: '?url', import: 'default' });

// 图标映射函数
const getFileIcon = (filename: string) => {
	const extension = filename.split('.').pop()?.toLowerCase() || '';

	// 尝试直接匹配扩展名
	const directMatch = Object.keys(iconModules).find(path =>
		path.includes(`/${extension}.svg`)
	);


	if (directMatch) {
		return iconModules[directMatch];
	}

	// 分类匹配
	const typeMap: Record<string, string[]> = {
		jpg: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'],
		doc: ['doc', 'docx', 'pdf'],
		xls: ['xls', 'xlsx', 'csv'],
		ppt: ['ppt', 'pptx']
		// 添加更多分类...
	};

	for (const [type, exts] of Object.entries(typeMap)) {
		if (exts.includes(extension)) {
			const typeMatch = Object.keys(iconModules).find(path =>
				path.includes(`/${type}.svg`)
			);
			if (typeMatch) return iconModules[typeMatch];
		}
	}

	// 默认图标
	return iconModules[Object.keys(iconModules).find(path =>
		path.includes('/txt.svg')
	)!];
};
/** 文件图标 */
const fileIcon = computed(() => getFileIcon(props.file.name || ''));

/** 文件删除 */
const handleDelete = () => {
	Modal.confirm({
		title: '确认删除该文件?',
		okText: '确认',
		cancelText: '取消',
		onOk() {
			emit('deleteFile')
		}
	})
}

</script>

<template>
	<div class="upload-item" v-show="file.status !== 'error'">
		<div class="upload-info-container" v-if="!loading">
			<a-image :width="40" :preview="false" :src="fileIcon" />
			<div class="info">
				<a-tooltip>
					<template #title>{{ file.name }}</template>
					<div class="file-name">{{ file.name }}</div>
				</a-tooltip>
				<div class="file-size" v-if="file.status == 'done'">{{ filesize(file.size) }}</div>
				<div class="file-size" v-if="loading">等待中...</div>
			</div>
			<div class="close" @click="handleDelete" v-show="showClose">
				<a-image :width="20" :preview="false" :src="closesvg" />
			</div>
		</div>
		<div class="upload-progress-container" v-if="loading">
			<a-tooltip>
				<template #title>{{ file.name }}</template>
				<div class="file-name">{{ file.name }}</div>
			</a-tooltip>
			<a-progress :percent="file.percent" :show-info="false" size="small" />
		</div>
	</div>
</template>

<style lang="scss" scoped>
.upload-item {
	box-sizing: border-box;
	width: 250px;
	position: relative;
	flex-shrink: 0;
	border-radius: 10px;
	user-select: none;
	cursor: pointer;
	background: #37373a;
	transition: all 0.3s ease;
	margin: 5px 0px;
	max-height: 70px;


	.upload-info-container {
		position: relative;
		box-sizing: border-box;
		width: 100%;
		display: flex;
		flex-wrap: nowrap;
		align-items: center;
		gap: 8px;
		padding: 10px 30px 10px 10px;

		:deep(.ant-image) {
			flex-shrink: 0;
		}

		.info {
			flex-grow: 1;
			overflow: hidden;
			color: var(--ai-text);
			line-height: 24px;

			.file-name {
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
				font-size: 14px;
			}

			.file-size {
				color: #8c8c93;
				font-size: 12px;
			}
		}

		.close {
			position: absolute;
			top: -5px;
			right: -5px;
		}

	}

	.upload-progress-container {
		box-sizing: border-box;
		width: 100%;
		padding: 5px 15px;
		display: flex;
		flex-flow: column;
		align-items: center;
		justify-content: center;
		overflow: hidden;

		:deep(.file-name) {
			width: 100%;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		:deep(.ant-progress) {
			margin-bottom: 0px;
		}
	}
}
</style>