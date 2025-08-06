<script lang="ts" setup>
import { ref } from 'vue';
import ChatLayout from '../../ChatLayout/index.vue';
import { ChatMessage } from '@/utils/Chat';

const chatMessageList = ref<ChatMessage[]>([]);
const defaultInput =
	`中线采样间隔100m,横切面采样间隔1m；标准断面：底宽45米，面宽60米，底标高-2.8米，坡比1：5；请生成桩号为k2+300的剖面图`;
// 横切面采样间隔1m，最高水位-2m，生成剖面图
</script>
<template>
	<ChatLayout v-model:-chat-message-list="chatMessageList" :default-input="defaultInput" :show-online="false"
		:api-url="'/cross-section'">
		<template #content-display>
			<div class="upload-container"></div>
		</template>
	</ChatLayout>
</template>
<style lang="scss" scoped></style>
