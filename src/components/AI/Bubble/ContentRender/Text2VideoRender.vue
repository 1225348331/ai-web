<script lang="ts" setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import Plyr from 'plyr';

const props = defineProps<{
  content: { video_url: string, actual_prompt: string }
}>()

const videoUrl = computed(() => {
  return props.content.video_url
    ? import.meta.env.VITE_APP_IMAGE_BASE_URL + props.content.video_url
    : null;
})

const player = ref<Plyr | null>(null);
const videoElement = ref<HTMLVideoElement | null>(null);

// 初始化播放器
const initPlayer = () => {
  if (player.value) {
    player.value.destroy();
  }

  if (videoElement.value && videoUrl.value) {
    player.value = new Plyr(videoElement.value, {
      // 可添加自定义配置
      controls: ['play-large', 'play', 'progress', 'current-time', 'fullscreen'],
    });
  }
};

// 监听videoUrl变化
watch(videoUrl, (newUrl) => {
  if (newUrl) {
    nextTick(() => {
      initPlayer();
    })

  }
});

onMounted(() => {
  initPlayer();
});

// 组件卸载时销毁播放器
onUnmounted(() => {
  if (player.value) {
    player.value.destroy();
  }
});
</script>

<template>
  <div class="text2video-container">
    <div v-show="!content.video_url">
      <a-skeleton-image :active="true" />
      <p>正在生成视频中...</p>
    </div>
    <div v-show="content.video_url">
      <p>{{ content.actual_prompt }}</p>
      <div class="video-container">
        <!-- 强制重新渲染当URL变化 -->
        <video ref="videoElement" id="player" playsinline controls :key="videoUrl">
          <source :src="videoUrl" type="video/mp4" />
          你的浏览器不支持视频播放！
        </video>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.text2video-container {
  .video-container {
    border-radius: 8px;
    overflow: hidden;
    width: 60%;

    /* 确保视频自适应容器 */
    video {
      width: 100%;
      height: auto;
      display: block;
    }
  }
}
</style>