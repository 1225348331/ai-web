import emitter from '@/utils/mitt';
import { fetchEventSource } from '@microsoft/fetch-event-source';

interface StreamRequestOptions<T = any> {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	headers?: Record<string, string>;
	data?: unknown;
	callbacks: {
		streamCallback: (data: T) => void;
		successCallback?: () => void;
		errorCallback?: (error: Error) => void;
	};
}

export function createStreamRequest<T = any>() {
	let ctrl: AbortController;

	const request = (
		url: string,
		{ method = 'POST', headers, data, callbacks }: Omit<StreamRequestOptions<T>, 'url'>
	): { abort: () => void } => {
		// Create new abort controller for each request
		ctrl = new AbortController();

		// Add stream flag if data is an object
		if (data && typeof data === 'object') {
			Object.assign(data, { stream: true });
		}

		// Process request body
		const body = data && ['POST', 'PUT'].includes(method) ? JSON.stringify(data) : undefined;

		// Set request headers
		const combinedHeaders = {
			'Content-Type': 'application/json',
			...headers,
		};

		// Initiate request
		fetchEventSource(url, {
			method,
			headers: combinedHeaders,
			body,
			signal: ctrl.signal,
			openWhenHidden: true,

			async onopen(response) {
				if (response.status >= 200 && response.status < 300) {
					return;
				}
				throw new Error(`Request failed with status ${response.status}`);
			},

			onmessage(event) {
				try {
					if (event.data) {
						callbacks.streamCallback(JSON.parse(event.data) as T);
					}
				} catch (err) {
					console.error('Failed to parse event data:', err);
				}
			},

			onclose() {
				callbacks.successCallback?.();
				emitter.emit('refreshSiderData');
			},

			onerror(err) {
				callbacks.errorCallback?.(err);
				throw err; // Throw error to prevent automatic retry
			},
		});

		return {
			abort: () => ctrl.abort(),
		};
	};

	return request;
}

const streamRequest = createStreamRequest();

export default streamRequest;
