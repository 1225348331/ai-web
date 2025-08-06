<script lang="ts" setup>
	import { ref } from 'vue';
	import ChatLayout from '../../ChatLayout/index.vue';
	import { ChatMessage } from '@/utils/Chat';

	const chatMessageList = ref<ChatMessage[]>([]);
	const defaultInput =
		'服务对象来电称干将西路1122号苏州开放大学，西侧沿河边有管道破损，存在安全隐患，希望相关部门前往处理。（服务对象称有铁皮包起来，不清楚是废弃管道还是热力管道）';
</script>
<template>
	<ChatLayout
		v-model:-chat-message-list="chatMessageList"
		:default-input="defaultInput"
		:api-url="'/content-parse'"
		:show-online="false"
		:show-upload="false"
	/>
</template>
<style lang="scss" scoped></style>
