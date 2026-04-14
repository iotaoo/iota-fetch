import fetchData from "./fetchFun";
import createInstance from "./instance";
import type { FetchFunc, FetchSturt, FuncName, Loading, Options } from "./models";

const createFetch = ({
  requestConfig,
  requestIntercept,
  responseIntercept,
  loading /* 实现loading 方法，该方法包含show(),hide() */,
}: Options & { loading?: Loading }) => {
  let instance = createInstance({ requestConfig, requestIntercept, responseIntercept });

  // 请求方法名的常量数组
  const methodNames: FuncName[] = ["get", "post", "delete", "put", "patch"];

  // 构造 fetch 对象
  const fetch: FetchSturt = methodNames.reduce<FetchSturt>((pre, method) => {
    // FetchFunc 类型来约束每个请求方法
    const fetchMethod: FetchFunc = (url, data, config) => fetchData(instance, { method, url, data, config }, loading);
    return {
      ...pre,
      [method]: fetchMethod,
    };
  }, {} as FetchSturt);

  return fetch;
};

export { createFetch };
