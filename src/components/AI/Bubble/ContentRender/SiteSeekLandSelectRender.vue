<script lang="ts" setup>
import { onMounted, ref } from "vue";
import markdownit from 'markdown-it';
const md = markdownit({
  html: true,
});

defineProps<{
  content: { reason: string, data: string[] };
}>();

onMounted(() => {

})

</script>
<template>
  <div class="siteseek-sql-container">
    <div style="font-size: 16px;">{{ content.data.join(',') }}</div>
    <!-- <div class="md-container" v-html="md.render(content.data)"></div> -->
  </div>
</template>
<style lang="scss" scoped></style>