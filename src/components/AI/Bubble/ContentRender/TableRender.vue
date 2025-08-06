<script lang="ts" setup>
import { computed } from 'vue';
import { theme } from 'ant-design-vue';


const props = defineProps<{
  content: Array<any>
}>()

const columns = computed(() => {
  if (props.content && props.content.length) {
    return Object.keys(props.content[0]).map(item => {
      return {
        title: item,
        key: item,
        dataIndex: item,
        width: 100 / props.content.length + '%'
      }
    })
  }
})

</script>
<template>
  <div>
    <a-config-provider :theme="{ algorithm: theme.darkAlgorithm }">
      <a-table :dataSource="content" :columns="columns" :pagination="false" />
    </a-config-provider>

  </div>
</template>
<style lang="scss" scoped></style>