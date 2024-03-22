import { AxiosInstance, AxiosRequestConfig } from "axios";
import { Loading, RequestConfig } from "./models";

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
        // 如果有load show 需要关闭
        config?.loading && loading?.hide();
      });
  });
};

export default fetchData;
