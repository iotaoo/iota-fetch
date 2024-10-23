import { AxiosInstance, AxiosRequestConfig } from "axios";
import { Loading, RequestConfig } from "./models";
import { requestQueue } from "./requestQueue";

// 请求队列
const { createKey, setQueue, hasQueue, deleteQueue } = requestQueue;

const fetchData = <D, R = Record<string, any> | any>(
  instance: AxiosInstance,
  { url, method, data, config }: RequestConfig<D>,
  loading?: Loading,
): Promise<R> => {
  const controller = new AbortController();
  let httpOpts: AxiosRequestConfig = {
    url,
    method,
    ...config,
    signal: controller.signal,
  };

  // 注册 请求队列
  let key = createKey<D>(method, url, data);
  setQueue(key, controller);

  if (["get", "delete"].includes(method)) {
    httpOpts = { ...httpOpts, params: data };
  }

  if (["patch", "put", "post"].includes(method)) {
    httpOpts = { ...httpOpts, data };
  }

  return new Promise((resolve, rejects) => {
    config?.loading && loading?.show();
    instance(httpOpts)
      .then((res) => void resolve(res.data))
      .catch((err) => void rejects(err))
      .finally(() => {
        // 每次请求完要对Resqueue 删除
        hasQueue(key) && deleteQueue(key);
        // 如果有load show 需要关闭
        config?.loading && loading?.hide();
      });
  });
};

export default fetchData;
