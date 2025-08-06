import axios from 'axios';

interface OnlineResponse {
	code: number;
	data: {
		webPages: {
			value: {
				/** 网页链接 */
				url: string;
				/** 摘要 */
				snippet: string;
				/** 网站名称 */
				siteName: string;
			}[];
		};
	};
}

interface KnowledgeResonse {
	id: string;
	text: string;
	start_offset: number;
	end_offset: number;
	_distance: number;
}

/** 获取网络知识 */
export const getOnlineMessage = (query: string): Promise<{ data: OnlineResponse }> => {
	return axios({
		method: 'post',
		url: 'https://api.bochaai.com/v1/web-search',
		headers: {
			Authorization: 'Bearer ' + 'sk-aa5eb131eca84fe09cb551750c711e21',
		},
		data: {
			query,
		},
	});
};

/** 获取网络知识 */
export const getKnowledgeMessage = (query: string): Promise<{ data: { data: KnowledgeResonse[] } }> => {
	return axios({
		method: 'post',
		url: 'http://1.94.7.203:8666/query-file',
		headers: {
			Authorization: 'Bearer ' + 'sk-aa5eb131eca84fe09cb551750c711e21',
		},
		data: {
			tableName: 'test',
			question: query,
			limit: 10,
		},
	});
};
