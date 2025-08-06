<script lang="ts" setup>
import markdownit from 'markdown-it';
const md = markdownit({
	html: true,
});

interface ThinkResponse {
	message: string,
	thinkMessage: string
}

defineProps<{
	content: ThinkResponse
}>();

</script>
<template>
	<div class="md-container">
		<div class="think-container" v-html="md.render(content.thinkMessage)"></div>
		<div v-html="md.render(content.message)"></div>
	</div>
</template>
<style lang="scss">
.md-container {
	.think-container {
		border-left: 2px solid;
		padding: 0px 0px 0px 20px;
		color: rgba(255, 255, 255, 0.7);
	}
}
</style>
