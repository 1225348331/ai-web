<script lang="ts" setup>
defineProps({
  content: Object
})
</script>
<template>
  <div v-for="(value, key) in content">
    {{ key }} -- {{ value }}
  </div>
</template>
<style lang="scss" scoped></style>