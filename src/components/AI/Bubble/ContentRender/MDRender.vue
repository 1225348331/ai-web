<script lang="ts" setup>
	import markdownit from 'markdown-it';
	const md = markdownit({
		html: true,
	});
	withDefaults(
		defineProps<{
			content: string;
		}>(),
		{
			content: '',
		}
	);
</script>
<template>
	<div class="md-container" v-html="md.render(content)"></div>
</template>
<style lang="scss">
	.md-container {
		.think-container {
      border-left: 2px solid;
      padding-left: 20px;
			color: rgba(255, 255, 255, 0.7);
		}
	}
</style>
