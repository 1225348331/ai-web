interface SenderMessageParams {
	/** 文本 */
	text: string;
	/** 文件列表 */
	fileList: string[];
	/** 额外参数 */
	params: {
		/** 是否联网搜索 */
		online: boolean;
		/** 是否上下文关联 */
		contextLink: boolean;
		/** 是否上下文思考 */
		think: boolean;
		/** 是否知识库搜索 */
		// knowledge: boolean;
	};
}
