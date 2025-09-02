import { createConversation } from '@/api';
import emitter from '@/utils/mitt';
import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router';

export const applicationRoute: RouteRecordRaw[] = [
	{
		path: '/RobotChat',
		name: 'robot-chat',
		component: () => import('@/components/AI/Application/01-RobotChat/index.vue'),
		meta: {
			name: '聊天对话',
			description: '深度思考、联网搜索!',
			iconUrl:
				'https://hunyuan-base-prod-1258344703.cos.ap-guangzhou.myqcloud.com/hunyuan_open/agentlogo/0d7e7c69/2024081615031123_XbMdj5GvAlQUcKiHeh2JHYCQGHQ0vsm6.jpg?imageMogr2/crop/!256x256r/gravity/center',
		},
	},
	{
		path: '/SectionGenerate',
		name: 'section-generate',
		component: () => import('@/components/AI/Application/05-SectionGenerate/index.vue'),
		meta: {
			name: '横断面生成',
			description: '智能剖切、秒出横断！',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/talk_about_book.png',
		},
	},
	{
		path: '/uav-compare',
		name: 'uav-compare',
		component: () => import('@/components/AI/Application/16-uav-compare/index.vue'),
		meta: {
			name: 'AI智能识别',
			description: '智能高效、精准便捷！',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2023/12/sensetime-raccoon-code-icon.png',
		},
	},
	{
		path: '/policy-analysis',
		name: 'policy-analysis',
		component: () => import('@/components/AI/Application/17-policy-analysis/index.vue'),
		meta: {
			name: 'AI政策解析',
			description: '智能治理、未来已至！',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2023/07/ibiling-icon.png',
		},
	},
	{
		path: '/LocationParse',
		name: 'location-parse',
		component: () => import('@/components/AI/Application/03-LocationParse/index.vue'),
		meta: {
			name: '智能定位',
			description: '地理感知、智能引路!',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/e_for_i.png',
		},
	},
	{
		path: '/Knowledge',
		name: 'knowledge',
		component: () => import('@/components/AI/Application/02-Knowledge/index.vue'),
		meta: {
			name: '本地知识库',
			description: '精准问答、秒查资料!',
			iconUrl:
				'https://kimi-img.moonshot.cn/prod-chat-kimi/kimiplus/coze/ocean-cloud-tos/FileBizType.BIZ_BOT_ICON/work_go_crazy.png',
		},
	},
	{
		path: '/waterway-image-understand',
		name: 'waterway-image-understand',
		component: () => import('@/components/AI/Application/13-waterway-image-understand/index.vue'),
		meta: {
			name: '港航图片理解',
			description: '模型微调、场景理解！',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2024/07/aibrm-icon.png',
		},
	},
	{
		path: '/PromptGenerate',
		name: 'prompt-generate',
		component: () => import('@/components/AI/Application/06-PromptGenerate/index.vue'),
		meta: {
			name: '提示词专家',
			description: '需求驱动、提示精准！',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/kimi.png',
		},
	},
	{
		path: '/TranslateAI',
		name: 'translate-ai',
		component: () => import('@/components/AI/Application/09-TranslateAI/index.vue'),
		meta: {
			name: '翻译通',
			description: '需求驱动、提示精准！',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/translate.png',
		},
	},
	{
		path: '/OutlineGenerate',
		name: 'outline-generate',
		component: () => import('@/components/AI/Application/08-OutlineGenerate/index.vue'),
		meta: {
			name: '文案大纲生成',
			description: '一键生成、灵感成纲！',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/long.png',
		},
	},
	{
		path: '/Text2Image',
		name: 'text2image',
		component: () => import('@/components/AI/Application/10-text2image/index.vue'),
		meta: {
			name: '文生图',
			description: '未来图腾、由你定义！',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/research.png',
		},
	},
	{
		path: '/Text2Video',
		name: 'text2Video',
		component: () => import('@/components/AI/Application/11-text2video/index.vue'),
		meta: {
			name: '文生视频',
			description: '文动成影、所想即见！',
			iconUrl:
				'https://kimi-img.moonshot.cn/prod-chat-kimi/kimiplus/coze/ocean-cloud-tos/FileBizType.BIZ_BOT_ICON/cat.png',
		},
	},
	{
		path: '/SafeInspect',
		name: 'SafeInspect',
		component: () => import('@/components/AI/Application/19-SafeInspect/index.vue'),
		meta: {
			name: '安全巡检',
			description: '日日巡查、隐患立消!',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2024/03/wanzhi01-icon.png',
		},
	},
	{
		path: '/SystemControl',
		name: 'system-control',
		component: () => import('@/components/AI/Application/04-SystemControl/index.vue'),
		meta: {
			name: '系统控制',
			description: 'AI中枢、全局调度！',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/long_kimi.png',
		},
	},
	{
		path: '/PPTGenerate',
		name: 'ppt-generate',
		component: () => import('@/components/AI/Application/07-PPTGenerate/index.vue'),
		meta: {
			name: 'PPT助手',
			description: '智汇演示、一键精彩！',
			iconUrl: 'https://kimi-img.moonshot.cn/prod-chat-kimi/avatar/kimiplus/ppt.png',
		},
	},
	{
		path: '/uav-report-generate',
		name: 'uav-report-generate',
		component: () => import('@/components/AI/Application/12-uav-report-generation/index.vue'),
		meta: {
			name: 'UAV报告生成',
			description: '无人机报告生成！',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2024/07/zhiyan-ai-icon.png',
		},
	},
	{
		path: '/cim-chat',
		name: 'cim-chat',
		component: () => import('@/components/AI/Application/14-cim-chat/index.vue'),
		meta: {
			name: '古城保护信息查询',
			description: '古城保护信息查询',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2024/05/so-csdn-logo.png',
		},
	},
	{
		path: '/site-seek',
		name: 'site-seek',
		component: () => import('@/components/AI/Application/15-site-seek/index.vue'),
		meta: {
			name: 'SiteSeek选址推荐',
			description: 'SiteSeek选址推荐',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2025/04/Gitee-AI-logo.png',
		},
	},
	{
		path: '/heatmap-analysis',
		name: 'heatmap-analysis',
		component: () => import('@/components/AI/Application/18-heatmap-analysis/index.vue'),
		meta: {
			name: 'AI热力分析',
			description: '智驱分析、热力展示！',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2024/07/bige-website01-副本.png',
		},
	},
	{
		path: '/rent-analysis',
		name: 'rent-analysis',
		component: () => import('@/components/AI/Application/20-rent-analysis/index.vue'),
		meta: {
			name: '租金评估',
			description: '租金评估、直出报告！',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2023/03/quillbot-icon.png',
		},
	},
	{
		path: '/kunshan-site-seek',
		name: 'kunshan-site-seek',
		component: () => import('@/components/AI/Application/21-kunshan-site-seek/index.vue'),
		meta: {
			name: '昆山选址',
			description: '工业选址、精准高效！',
			iconUrl: 'https://ai-bot.cn/wp-content/uploads/2023/03/huoshan-writing-icon.png',
		},
	},
];

const router = createRouter({
	history: createWebHashHistory(),
	routes: [
		{
			path: '/',
			component: () => import('@/components/AI/index.vue'),
			redirect: { path: '/home' },
			children: [
				{
					path: '/home',
					name: 'home',
					component: () => import('@/components/AI/Application/index.vue'),
				},
				...applicationRoute,
			],
		},
		{
			path: '/404',
			component: () => import('@/components/error-page/404.vue'),
			alias: '/:pathMatch(.*)*',
		},
	],
});

router.beforeEach(async (to, from, next) => {
	if (to.name === 'home') {
		next();
		return;
	}
	if (!to.query.id) {
		const conversationId = await createConversation(to.name as string).then((res) => {
			emitter.emit('refreshSiderData');
			return `${res.data}`;
		});
		next({ ...to, query: { ...to.query, id: conversationId } });
		return;
	}
	next();
});

export default router;
