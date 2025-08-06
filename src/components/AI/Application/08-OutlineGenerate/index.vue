<script lang="ts" setup>
	import { ref } from 'vue';
	import ChatLayout from '../../ChatLayout/index.vue';
	import { ChatMessage } from '@/utils/Chat';

	const chatMessageList = ref<ChatMessage[]>([]);
	const defaultInput = '请帮我生成“中国人工智能情况”这篇文章的大纲';
</script>
<template>
	<ChatLayout
		v-model:-chat-message-list="chatMessageList"
		:default-input="defaultInput"
		:show-online="false"
		:api-url="'/chat-outline-generate'"
	/>
</template>
<style lang="scss" scoped></style>
