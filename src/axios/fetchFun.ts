import type { AxiosInstance, AxiosRequestConfig } from "axios";
import type { Loading, RequestConfig } from "./models";
import { requestQueue } from "./requestQueue";

const fetchData = <D, R = Record<string, any> | any>(
  instance: AxiosInstance,
  { url, method, data, config }: RequestConfig<D>,
  loading?: Loading,
): Promise<R> => {
  const controller = new AbortController();
  // `loading` belongs to this wrapper and must never reach the axios adapter.
  const { loading: showLoading, ...axiosConfig } = config ?? {};
  const httpOpts: AxiosRequestConfig = {
    url,
    method,
    ...axiosConfig,
    signal: controller.signal,
  };

  // 注册 请求队列
  const key = requestQueue.createKey<D>(method, url, data);
  if (requestQueue.hasQueue(key)) {
    requestQueue.abortive(key);
  }
  requestQueue.setQueue(key, controller);

  if (method === "get" || method === "delete") {
    httpOpts.params = data;
  }

  if (method === "patch" || method === "put" || method === "post") {
    httpOpts.data = data;
  }

  if (showLoading && loading) loading.show();

  return instance(httpOpts)
    .then((res) => res.data as R)
    .finally(() => {
      // Do not remove a newer request that reused the same key.
      requestQueue.deleteQueue(key, controller);
      if (showLoading && loading) loading.hide();
    });
};

export default fetchData;
