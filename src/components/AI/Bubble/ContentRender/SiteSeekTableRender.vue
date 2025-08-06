<script lang="ts" setup>
import { computed } from 'vue';
import { theme } from 'ant-design-vue';


const props = defineProps<{
  content: { name: string, data: Array<any> }
}>()

const columns = computed(() => {
  if (props.content && props.content.data && props.content.data.length) {
    return Object.keys(props.content.data[0]).map(item => {
      return {
        title: item,
        key: item,
        dataIndex: item,
        width: 100 / props.content.data.length + '%'
      }
    })
  }
})

</script>
<template>
  <div>
    <a-config-provider :theme="{ algorithm: theme.darkAlgorithm }">
      <h3>{{ content.name }}</h3>
      <a-table :dataSource="content.data" :columns="columns" :pagination="false" />
    </a-config-provider>
  </div>
</template>
<style lang="scss" scoped></style>