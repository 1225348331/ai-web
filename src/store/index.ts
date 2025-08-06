import { defineStore } from 'pinia';
import { ref } from 'vue';
// 会话
interface Conversation {}

const useMainStore = defineStore('useMainStore', () => {
	const conversation = ref();
});

export default useMainStore;
