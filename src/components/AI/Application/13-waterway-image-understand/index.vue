<script lang="ts" setup>
import { ref } from 'vue';
import ChatLayout from '../../ChatLayout/index.vue';
import { ChatMessage } from '@/utils/Chat';

const chatMessageList = ref<ChatMessage[]>([]);
const defaultInput = '请帮我理解图片内容';
</script>
<template>
	<ChatLayout v-model:-chat-message-list="chatMessageList" :default-input="defaultInput" :show-online="false"
		:api-url="'/waterway-image-understand'" />
</template>
<style lang="scss" scoped></style>
