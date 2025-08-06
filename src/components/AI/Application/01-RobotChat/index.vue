<script lang="ts" setup>
import { ref } from 'vue';
import ChatLayout from '../../ChatLayout/index.vue';
import { ChatMessage } from '@/utils/Chat';

// 聊天记录列表
const ChatMessageList = ref<ChatMessage[]>([])

</script>
<template>
	<ChatLayout v-model:-chat-message-list="ChatMessageList" />
</template>
<style lang="scss" scoped></style>
