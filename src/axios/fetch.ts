import fetchData from "./fetchFun";
import createInstance from "./instance";
import { ConfigPorps, FetchSturt, Loading, Options } from "./models";

const createFetch = ({
  requestConfig,
  requestIntercept,
  responseIntercept,
  loading /* 实现loading 方法，该方法包含show(),hide() */,
}: Options & { loading?: Loading }) => {
  let instance = createInstance({ requestConfig, requestIntercept, responseIntercept });

  //将封装的数据分发下来
  const fetch: FetchSturt = ["get", "post", "delete", "put", "patch"].reduce((pre, cur: any) => {
    return {
      ...pre,
      [cur]: <D = any, R = Record<string, any> | any>(url: string, data?: D, config?: ConfigPorps) =>
        fetchData<D, R>(instance, { method: cur, url, data, config }, loading) /* 请求方法体 */,
    };
  }, {} as FetchSturt);

  return fetch;
};

export default createFetch;
