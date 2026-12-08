import type { AxiosInstance, AxiosRequestConfig } from "axios";
import type { Loading, RequestConfig } from "./models";
import type { RequestQueue } from "./requestQueue";

const fetchData = <D = unknown, R = unknown>(
  instance: AxiosInstance,
  { url, method, data, config }: RequestConfig<D>,
  loading?: Loading,
  cancelRequest = true,
  requestQueue?: RequestQueue,
): Promise<R> => {
  const controller = cancelRequest ? new AbortController() : undefined;
  // Wrapper-only options must never reach the Axios adapter.
  const { loading: showLoading, cancelScope, ...axiosConfig } = config ?? {};
  const httpOpts: AxiosRequestConfig = {
    ...axiosConfig,
    url,
    method,
    ...(controller ? { signal: controller.signal } : {}),
  };

  let key: string | undefined;
  if (cancelRequest && controller && requestQueue) {
    // Register requests only when cancellation is enabled.
    key = requestQueue.createKey<D>(method, url, data, cancelScope);
    if (requestQueue.hasQueue(key)) {
      requestQueue.abortive(key);
    }
    requestQueue.setQueue(key, controller);
  }

  if (method === "get" || method === "delete" || method === "head" || method === "options") {
    httpOpts.params = data;
  } else {
    httpOpts.data = data;
  }

  if (showLoading && loading) loading.show();

  return Promise.resolve()
    .then(() => instance(httpOpts))
    .then((res) => res.data as R)
    .finally(() => {
      if (key && controller && requestQueue) requestQueue.deleteQueue(key, controller);
      if (showLoading && loading) loading.hide();
    });
};

export default fetchData;
