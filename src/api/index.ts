import { ChatMessage, Conversation } from '@/utils/Chat';
import { request } from './request';

/** 创建新的对话 */
export const createConversation = (application_type: string) => {
	return request<ApiResponseData<number>>({
		url: '/createConversation',
		method: 'get',
		params: {
			application_type,
		},
	});
};

/** 获取会话列表 */
export const getConversationList = () => {
	return request<ApiResponseData<Conversation[]>>({
		url: '/getConversationList',
		method: 'get',
	});
};

/** 删除会话 */
export const deleleConveration = (id: number) => {
	return request<ApiResponseData<string>>({
		url: '/deleteConversation',
		method: 'post',
		data: {
			id,
		},
	});
};

/** 获取会话消息列表 */
export const getMessageList = (id: number | string) => {
	return request<ApiResponseData<ChatMessage[]>>({
		url: '/getMessageList',
		method: 'get',
		params: {
			id,
		},
	});
};

/** 嵌入文件 */
export const embeddingFiles = (tableName: string, fileNames: string[]) => {
	return request<ApiResponseData<ChatMessage[]>>({
		url: '/knowledge/embeddingFiles',
		method: 'post',
		data: {
			tableName,
			fileNames,
		},
	});
};

/** 获取知识库分类 */
export const getAllKnowledgeClassification = () => {
	return request<ApiResponseData<{ name: string; cnname: string }[]>>({
		url: '/knowledge/getAllKnowledgeClassification',
		method: 'get',
	});
};

/** 新增知识库 */
export const insertKnowledgeClassification = (cnname: string) => {
	return request<ApiResponseData<string>>({
		url: '/knowledge/insertKnowledgeClassification',
		method: 'get',
		params: {
			cnname,
		},
	});
};

/** 获取分类下所有的文件名称 */
export const getTableFiles = (tableName: string) => {
	return request<ApiResponseData<string[]>>({
		url: '/knowledge/getTableFiles',
		method: 'get',
		params: {
			tableName,
		},
	});
};

/** 获取分类下所有的文件名称 */
export const deleteTableFile = (tableName: string, fileName: string) => {
	return request<ApiResponseData<string[]>>({
		url: '/knowledge/deleteTableFile',
		method: 'get',
		params: {
			tableName,
			fileName,
		},
	});
};

/** 获取分类下所有的文件名称 */
export const getKnowledgeFileContent = (fileName: string) => {
	return request<ApiResponseData<string>>({
		url: '/knowledge/fileContent',
		method: 'get',
		params: {
			fileName,
		},
	});
};
