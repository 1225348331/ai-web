<script lang="ts" setup>
import { computed } from 'vue';
import errImg from '@/assets/img-err.svg'


const props = defineProps<{
  file: string;
}>();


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
const fileIcon = computed(() => getFileIcon(props.file || ''));

/** 判断文件是否是图片 */
const boolImage = computed(() => {
  const imgType = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg']
  const extension = props.file.split('.').pop()?.toLowerCase() || '';
  return imgType.includes(extension)
})

const uploadFile = computed(() => {
  return import.meta.env.VITE_APP_IMAGE_BASE_URL + props.file
})

</script>

<template>
  <div class="file-item">
    <div class="file-info-container" v-if="!boolImage">
      <a-image :width="40" :preview="false" :src="fileIcon" />
      <div class="info">
        <a-tooltip>
          <template #title>{{ file }}</template>
          <div class="file-name">{{ file }}</div>
        </a-tooltip>
      </div>
    </div>
    <a-image :height="60" :width="180" :src="uploadFile" :fallback="errImg" v-if="boolImage" />
  </div>
</template>

<style lang="scss" scoped>
.file-item {
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  border-radius: 10px;
  user-select: none;
  cursor: pointer;
  background: #37373a;
  transition: all 0.3s ease;
  margin: 5px 0px;

  .file-info-container {
    position: relative;
    box-sizing: border-box;
    width: 180px;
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
    }
  }

  :deep(.ant-image) {
    border-radius: 5px;
    overflow: hidden;
  }
}
</style>