<script lang="ts" setup>
import { ref } from 'vue';
import ChatLayout from '../../ChatLayout/index.vue';
import { ChatMessage } from '@/utils/Chat';

const chatMessageList = ref<ChatMessage[]>([]);
const defaultInput = '我希望要阊门历史文化街区附近并且有肯德基的空闲地块';
</script>
<template>
	<ChatLayout v-model:-chat-message-list="chatMessageList" :default-input="defaultInput" :show-online="false"
		:api-url="'/site-seek'" />
</template>
<style lang="scss" scoped></style>
