export const tools = [
	{
		type: 'function', // 约定的字段 type，目前支持 function 作为值
		function: {
			name: 'controlLayer', // 函数的名称，请使用英文大小写字母,数据加上减号和下划线作为函数名称
			description: `打开或者关闭图层`,
			parameters: {
				type: 'object',
				required: ['id'],
				properties: {
					id: {
						type: 'string',
						description: '图层名称',
					},
					visible: {
						type: 'boolean',
						description: '控制图层显示状态',
					},
				},
			},
		},
	},
	{
		type: 'function', // 约定的字段 type，目前支持 function 作为值
		function: {
			name: 'filterLayer', // 函数的名称，请使用英文大小写字母,数据加上减号和下划线作为函数名称
			description: `筛选图层`,
			parameters: {
				type: 'object',
				required: ['id'],
				properties: {
					id: {
						type: 'string',
						description: '图层名称',
					},
					structType: {
						type: 'array',
						items: {
							type: 'string',
							enum: ['砖混', '混合结构', '混凝土框架', '砖木', '其他'],
						},
						description: '结构类型',
					},
					conclusion: {
						type: 'array',
						items: {
							type: 'string',
							enum: ['完好房', '基本完好房', '疑似严重损坏', '一般损坏房'],
						},
						description: '排查结论',
					},
					street: {
						type: 'array',
						items: {
							type: 'string',
							enum: [
								'白洋湾街道',
								'沧浪街道',
								'虎丘街道',
								'金阊街道',
								'苏锦街道',
								'吴门桥街道',
								'双塔街道',
								'平江街道',
							],
						},
						description: '街道清单',
					},
				},
			},
		},
	},
	{
		type: 'function', // 约定的字段 type，目前支持 function 作为值
		function: {
			name: 'gotoRoute', // 函数的名称，请使用英文大小写字母,数据加上减号和下划线作为函数名称
			description: `前往某路由页面，比如前往页面`,
			parameters: {
				type: 'object',
				required: ['id'],
				properties: {
					id: {
						type: 'string',
						description: '页面名称',
					},
				},
			},
		},
	},
];