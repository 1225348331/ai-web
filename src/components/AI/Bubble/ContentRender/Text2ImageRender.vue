<script lang="ts" setup>
import { computed } from 'vue';

const props = defineProps<{
  content: { url: string, actual_prompt: string }
}>()

const imageUrl = computed(() => {
  return import.meta.env.VITE_APP_IMAGE_BASE_URL + props.content.url
})

</script>
<template>
  <div class="text2image-container">
    <div v-show="!content.url">
      <a-skeleton-image :active="true">
      </a-skeleton-image>
      <p>正在生成图片中...</p>
    </div>
    <div v-show="content.url">
      <p>{{ content.actual_prompt }}</p>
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
    width: 60%;
  }
}
</style>