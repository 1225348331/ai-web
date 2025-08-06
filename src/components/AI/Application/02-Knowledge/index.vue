<script lang="ts" setup>
import { computed, ref, useTemplateRef } from "vue";
import ChatLayout from '../../ChatLayout/index.vue'
import KnowledgeUpload from './Knowledge-upload/index.vue'
import { theme } from 'ant-design-vue';

import { ChatMessage } from '@/utils/Chat';

// 聊天记录列表
const ChatMessageList = ref<ChatMessage[]>([])

const KnowledgeUploadRef = useTemplateRef('KnowledgeUploadRef')

const tableName = computed(() => {
  return KnowledgeUploadRef.value ? KnowledgeUploadRef.value.selectValue : ''
})

</script>
<template>
  <div class="knowledge-container">
    <div class="left-container">
      <a-config-provider :theme="{
        algorithm: theme.darkAlgorithm,
      }">
        <KnowledgeUpload ref="KnowledgeUploadRef" />
      </a-config-provider>
    </div>
    <ChatLayout v-model:-chat-message-list="ChatMessageList" :api-url="'/knowledge/chat'" :show-think="true"
      :show-header="false" :with-parmas="{
        tableName
      }" />
  </div>
</template>
<style lang="scss" scoped>
.knowledge-container {
  display: flex;
  height: 100%;

  .left-container {
    box-sizing: border-box;
    width: 40%;
    height: 100%;
    border-right: 1px solid gray;
    flex-shrink: 0;
    padding: 10px;
    overflow: hidden;
  }
}
</style>