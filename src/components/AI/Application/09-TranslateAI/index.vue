<script lang="ts" setup>
	import { ref } from 'vue';
	import ChatLayout from '../../ChatLayout/index.vue';
	import { ChatMessage } from '@/utils/Chat';

	const chatMessageList = ref<ChatMessage[]>([]);
	const defaultInput =
		'牛顿第一定律：任何一个物体总是保持静止状态或者匀速直线运动状态，直到有作用在它上面的外力迫使它改变这种状态为止。 如果作用在物体上的合力为零，则物体保持匀速直线运动。 即物体的速度保持不变且加速度为零。';
</script>
<template>
	<ChatLayout
		v-model:-chat-message-list="chatMessageList"
		:default-input="defaultInput"
		:show-online="false"
		:show-upload="false"
		:api-url="'/chat-translate'"
	/>
</template>
<style lang="scss" scoped></style>
