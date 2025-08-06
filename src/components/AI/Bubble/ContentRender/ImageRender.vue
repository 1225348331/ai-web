<script lang="ts" setup>
import { computed } from 'vue';

const props = defineProps<{
  content: string
}>()

const imageUrl = computed(() => {
  return import.meta.env.VITE_APP_IMAGE_BASE_URL + props.content
})

</script>
<template>
  <div class="text2image-container">
    <div v-show="!content">
      <a-skeleton-image :active="true">
      </a-skeleton-image>
      <p>正在生成图片中...</p>
    </div>
    <div v-show="content">
      <div class="img-container">
        <a-image width="100%" :src="imageUrl" />
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.text2image-container {
  .img-container {
    border-radius: 8px;
    overflow: hidden;
    width: 30%;
  }
}
</style>