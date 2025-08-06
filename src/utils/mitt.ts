import mitt from 'mitt';

type Events = {
	refreshSiderData: null;
};

const emitter = mitt<Events>();

export default emitter;
