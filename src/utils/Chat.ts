// types.ts - 类型定义
export enum MessageRole {
	User = 'user',
	AI = 'assistant',
}

/** 聊天消息 */
export type ChatMessage = UserChatMessage | AIChatMessage;

/** 用户聊天消息 */
export type UserChatMessage = {
	/** 唯一ID */
	id: string;
	/** 时间戳 */
	timestamp: number;
	/** 角色 */
	role: MessageRole.User;
	/** 用户聊天内容为字符串 */
	content: { type: 'string' | 'file'; value: any }[];
};

/** AI聊天消息 */
export type AIChatMessage = {
	/** 唯一ID */
	id: string;
	/** 时间戳 */
	timestamp: number;
	/** 角色 */
	role: MessageRole.AI;
	/** AI聊天内容为MessageContent */
	content: MessageContent[];
};

/** AI消息内容 */
export interface MessageContent {
	status: 'start' | 'process' | 'success' | 'error';
	stepName: string;
	data: null | AIData;
	duration: number;
}

export interface AIData {
	type: 'string' | 'object' | 'echarts' | 'echarts-array' | 'think-string' | string;
	data: any;
}

/** 单个会话 */
export type Conversation = {
	id: number;
	title: string;
	time: string;
	message_count: number;
	application_type: string;
};
