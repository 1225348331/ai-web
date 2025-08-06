<script lang="ts" setup>
import { onMounted, ref } from "vue";

defineProps<{
  content: { name: string, data: { objectid: string, name: string, rate: number, reason: string }[] };
}>();

const color = ['#FFD11B', '#D269FF', '#FF6969', '#69ACFF', '#04FF8A']

onMounted(() => {

})

</script>
<template>
  <div class="site-seek-render-container">
    <div style="font-size: 16px;">按照需求，推荐以下{{ content.name }}地块</div>
    <div class="list" v-for="(item, index) in content.data">
      <div class="list-item-title">{{ item.name }}</div>
      <div class="list-item-progress">
        <div class="progress" :style="{ width: item.rate + '%', background: color[index % color.length] }">
        </div>
        {{ item.rate }}%
      </div>

    </div>
  </div>
</template>
<style lang="scss" scoped>
.site-seek-render-container {
  width: 60%;
  display: flex;
  flex-flow: column nowrap;
  gap: 10px;

  .list {
    display: flex;
    flex-flow: column nowrap;
    gap: 5px;

    .list-item-progress {
      display: flex;
      align-items: center;
      width: 100%;
      height: 16px;

      .progress {
        width: 100%;
        height: 100%;
        border-radius: 15px;
        margin-right: 15px;
      }
    }
  }


}
</style>