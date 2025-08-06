<script lang="ts" setup>
import { ref } from 'vue';
import ChatLayout from '../../ChatLayout/index.vue';
import { ChatMessage } from '@/utils/Chat';

const chatMessageList = ref<ChatMessage[]>([]);
const defaultInput = '请列出历史城区关于宋代的特色资源,包括图片、视频';
</script>
<template>
	<ChatLayout v-model:-chat-message-list="chatMessageList" :default-input="defaultInput" :show-online="false"
		:api-url="'/cim-chat'" />
</template>
<style lang="scss" scoped></style>
