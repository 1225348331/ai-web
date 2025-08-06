<script lang="ts" setup>
	import { ref } from 'vue';
	import ChatLayout from '../../ChatLayout/index.vue';
	import { ChatMessage } from '@/utils/Chat';

	const chatMessageList = ref<ChatMessage[]>([]);
	const defaultInput = '请帮我生成一个“Linux 助手”的提示词';
</script>
<template>
	<ChatLayout
		v-model:-chat-message-list="chatMessageList"
		:default-input="defaultInput"
		:show-online="false"
		:show-upload="false"
		:api-url="'/chat-prompt-generate'"
	/>
</template>
<style lang="scss" scoped></style>
