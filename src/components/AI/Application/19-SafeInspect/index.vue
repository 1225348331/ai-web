<script lang="ts" setup>
import { ref } from "vue";
import ChatLayout from '../../ChatLayout/index.vue'
import uploadItem from "@/components/AI/Sender/uploadItem.vue";
import { ChatMessage } from '@/utils/Chat';
import { message, type UploadFile } from "ant-design-vue";

function generateYearMonthArray(
  startYear: number,
  startMonth: number,
  endYear: number,
  endMonth: number,
  exclude: string[] = []
): string[] {
  const result: string[] = [];

  let currentYear = startYear;
  let currentMonth = startMonth;

  while (
    currentYear < endYear ||
    (currentYear === endYear && currentMonth <= endMonth)
  ) {
    const monthStr = currentMonth.toString().padStart(2, '0');
    const yearMonth = `${currentYear}${monthStr}月`;

    if (!exclude.includes(yearMonth)) {
      result.push(yearMonth);
    }

    // 移动到下一个月
    currentMonth++;
    if (currentMonth > 12) {
      currentMonth = 1;
      currentYear++;
    }
  }

  return result;
}

const yearMonthArray = generateYearMonthArray(
  2024,
  1,
  2025,
  6,
  ["202505月"]
);

// 聊天记录列表
const ChatMessageList = ref<ChatMessage[]>([])

const successUploadFileList = ref<UploadFile[]>(yearMonthArray.map((item) => {
  return {
    uid: item,
    name: `${item}度安检报告.docx`
  }
}))

const handleDeleteUploadFile = () => {
  message.warning("当前文件不支持删除")
}


</script>
<template>
  <div class="knowledge-container">
    <div class="left-container">
      <h2>安全巡检报告</h2>
      <div class="upload-container">
        <uploadItem style="width: 31%;" v-for="item in successUploadFileList" :file="item"
          @delete-file="handleDeleteUploadFile" />
      </div>

    </div>
    <ChatLayout v-model:-chat-message-list="ChatMessageList" :api-url="'/safe-inspect'" :show-think="true" :show-upload="false"
      :show-header="false" />
  </div>
</template>
<style lang="scss" scoped>
.knowledge-container {
  display: flex;
  height: 100%;

  .left-container {
    box-sizing: border-box;
    width: 40%;
    border-right: 1px solid gray;
    flex-shrink: 0;
    padding: 10px;

    h2 {
      text-align: center;
    }

    .upload-container {
      display: flex;
      flex-flow: row wrap;
      justify-content: flex-start;
      align-content: flex-start;
      gap: 20px;
    }
  }


}
</style>