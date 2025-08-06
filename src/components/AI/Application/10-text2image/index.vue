<script lang="ts" setup>
import { ref } from 'vue';
import ChatLayout from '../../ChatLayout/index.vue';
import { ChatMessage } from '@/utils/Chat';

const chatMessageList = ref<ChatMessage[]>([]);
const defaultInput = '在日落大道上行驶的汽车';
</script>
<template>
	<ChatLayout v-model:-chat-message-list="chatMessageList" :default-input="defaultInput" :show-online="false"
		:show-upload="false" :api-url="'/text2image'" />
</template>
<style lang="scss" scoped></style>
