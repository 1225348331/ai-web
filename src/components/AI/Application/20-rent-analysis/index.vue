<script lang="ts" setup>
import { ref } from 'vue';
import ChatLayout from '../../ChatLayout/index.vue';
import { ChatMessage } from '@/utils/Chat';

const chatMessageList = ref<ChatMessage[]>([]);
const defaultInput = '出租新元路8好坐落的资产，面积20平，用途商业，结合周边10公里的资产租赁情况，输出资产租金评估报告 ';
</script>
<template>
	<ChatLayout v-model:-chat-message-list="chatMessageList" :default-input="defaultInput" :show-online="false"
		:show-think="false" :show-context="false" :api-url="'/rent-analysis'" />
</template>
<style lang="scss" scoped></style>
