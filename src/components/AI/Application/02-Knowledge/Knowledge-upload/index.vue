<script lang="ts" setup>
import { onMounted, reactive, ref } from "vue";
import { message, type UploadFile } from "ant-design-vue";
import { InboxOutlined, PlusOutlined } from '@ant-design/icons-vue';
import uploadItem from "@/components/AI/Sender/uploadItem.vue";
import { deleteTableFile, embeddingFiles, getAllKnowledgeClassification, getKnowledgeFileContent, getTableFiles, insertKnowledgeClassification } from "@/api";
import { BASE_URL } from "@/config/ip";



const selectValue = ref('')
const selectOptions = ref<{ name: string, cnname: string }[]>([])
const modalVisible = ref(false)
const fileModalVisible = ref(false)
const addKnowledgeName = ref('')
const clickFileName = ref('')
const clickFileContent = ref<string[]>([])


/** 关闭弹窗 */
const closeModal = () => modalVisible.value = false
/** 打开弹窗 */
const openModal = () => modalVisible.value = true
/** 打开知识库内容弹窗 */
const openFileModal = () => fileModalVisible.value = true
/** 新增知识库 */
const addKnowledgeClassification = () => {
  insertKnowledgeClassification(addKnowledgeName.value).then(res => {
    message.success(` ${addKnowledgeName.value} 分类添加成功`)
    init().then(() => closeModal())
  })
}

const waitUploadfileList = ref<UploadFile[]>([]); // 文件列表

const handleDeleteFile = (file: UploadFile) => {
  waitUploadfileList.value = waitUploadfileList.value.filter(item => item.uid != file.uid)
}

const handleDeleteUploadFile = (file: UploadFile) => {
  deleteTableFile(selectValue.value, file.name).then(() => {
    message.success("文件删除成功")
    refreshUploadData()
  })
}

const successUploadFileList = ref<UploadFile[]>([]);

/** 解析并嵌入文件 */
const handleEmbedding = () => {
  const fileNames = waitUploadfileList.value.map(item => item.name)
  const tableName = selectValue.value
  embeddingFiles(tableName, fileNames).then(res => {
    if (res.code == 200) {
      message.success("解析成功")
      waitUploadfileList.value.length = 0
      refreshUploadData()
    }
  })
}

/** 初始化 */
const init = () => {
  return new Promise(resolve => {
    getAllKnowledgeClassification().then(res => {
      selectOptions.value = res.data
      selectValue.value = res.data[0].name
    }).then(() => {
      refreshUploadData().then(() => resolve(true))
    })
  })
}

/** 刷新上传数据 */
const refreshUploadData = () => {
  return new Promise(resolve => {
    getTableFiles(selectValue.value).then((res) => {
      successUploadFileList.value = res.data.map((item, index) => {
        return {
          uid: `${index}`,
          name: item
        }
      })
    }).then(() => resolve(true))
  })

}

/** 点击文件内容 */
const handleFileClick = (name: string) => {
  clickFileName.value = name
  getKnowledgeFileContent(name).then(res => {
    clickFileContent.value = res.data.split('。')
    openFileModal()
  })

}

onMounted(() => {
  init()
})

defineExpose({
  selectValue
})
</script>
<template>
  <div class="knowledge-upload-container">
    <div class="select-container">
      <a-select style="flex-grow: 1;" ref="select" v-model:value="selectValue" @change="refreshUploadData">
        <a-select-option v-for="item in selectOptions" :value="item.name">{{ item.cnname }}</a-select-option>
      </a-select>
      <a-button type="primary" shape="circle" @click="openModal">
        <template #icon>
          <PlusOutlined />
        </template>
      </a-button>
    </div>
    <a-upload-dragger v-model:file-list="waitUploadfileList" style="width: 100%;" name="avatar" class="avatar-uploader"
      :show-upload-list="false" :action="`${BASE_URL}/upload`" multiple>
      <p class="ant-upload-drag-icon">
        <inbox-outlined></inbox-outlined>
      </p>
      <p class="ant-upload-text">点击或将文件拖到此区域上传</p>
    </a-upload-dragger>
    <div class="uploadList wait-upload dark-scrollbar">
      <uploadItem style="width: 31%;" v-for="item in waitUploadfileList" :file="item"
        @delete-file="handleDeleteFile(item)" />
    </div>
    <a-button type="primary" @click="handleEmbedding" v-show="waitUploadfileList.length">解析文件</a-button>
    <div class="upload-container">
      <a-divider>已上传文件</a-divider>
      <div class="upload-container">
        <div class="uploadList dark-scrollbar" style="max-height: 100%;">
          <uploadItem style="width: 31%;" v-for="item in successUploadFileList" :file="item"
            @delete-file="handleDeleteUploadFile(item)" @click="handleFileClick(item.name)" />
        </div>
      </div>
    </div>
    <a-modal v-model:open="modalVisible" title="新增知识库分类" @ok="addKnowledgeClassification">
      <a-input v-model:value="addKnowledgeName" placeholder="请输入知识库名称" />
    </a-modal>
    <a-modal wrapClassName="content-modal" v-model:open="fileModalVisible" width="60vw" :title="clickFileName"
      @ok="fileModalVisible = false">
      <div class="content-box" v-for="item in clickFileContent">{{ item }}</div>
    </a-modal>
  </div>
</template>
<style lang="scss" scoped>
.knowledge-upload-container {
  display: flex;
  flex-flow: column nowrap;
  gap: 20px;
  height: 100%;
  overflow: hidden;

  .select-container {
    display: flex;
    gap: 20px;
  }

  .wait-upload {
    flex-shrink: 0;
    max-height: 150px;
  }

  .upload-container {
    flex-grow: 1;
    display: flex;
    flex-flow: column nowrap;
    overflow: hidden;
  }

  .uploadList {
    box-sizing: border-box;
    width: 100%;
    display: flex;
    flex-flow: row wrap;
    justify-content: flex-start;
    gap: 20px;
    overflow-x: hidden;
    overflow-y: auto;
    padding-right: 5px;
  }
}
</style>

<style>
.content-modal {
  .content-box {
    margin: 20px 0px;
    padding: 10px 15px;
    background: #323437;
    border-radius: 5px;
  }
}
</style>