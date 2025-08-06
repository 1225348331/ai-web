import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import IdentityManager from '@arcgis/core/identity/IdentityManager.js';
import TileLayer from '@arcgis/core/layers/TileLayer.js';
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils.js';

IdentityManager.registerToken({
	server: 'http://2.40.7.227:8080/OneMapServer/rest/services',
	token: import.meta.env.VITE_ARCGIS_TOKEN,
});

export default function useMap() {
	const map = new Map();
	const view = new MapView({ map });

	view.ui.remove('attribution');
	view.ui.remove(['compass', 'navigation-toggle', 'zoom']);

	const destroyMap = () => {
		map.destroy();
		view.destroy();
	};

	const waitView = () => {
		return new Promise((resolve) => {
			reactiveUtils
				.whenOnce(() => view.ready)
				.then(() => {
					resolve(null);
				});
		});
	};

	const addBaseLayer = () => {
		// const url = 'http://2.40.7.227:8080/OneMapServer/rest/services/Gusu_DigitalMap_dark_2025/MapServer';
		const url = 'http://2.40.7.227:8080/OneMapServer/rest/services/Gusu_DigitalMap_GusuImage_2020/MapServer'
		const tileLayer = new TileLayer({ url });
		map.add(tileLayer);
	};

	return { map, view, destroyMap, waitView, addBaseLayer };
}