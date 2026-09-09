import fetchData from "./fetchFun";
import createInstance from "./instance";
import type { FetchFunc, FetchStruct, Loading, MethodName, Options } from "./models";

const createFetch = ({
  requestConfig,
  requestIntercept,
  responseIntercept,
  loading /* 实现loading 方法，该方法包含show(),hide() */,
  cancelRequest = true,
}: Options) => {
  const instance = createInstance({ requestConfig, requestIntercept, responseIntercept });

  const methodNames: MethodName[] = [
    "get",
    "delete",
    "head",
    "options",
    "post",
    "put",
    "patch",
    "purge",
    "link",
    "unlink",
    "query",
  ];

  // 构造 fetch 对象
  const fetch: FetchStruct = methodNames.reduce<FetchStruct>((pre, method) => {
    // FetchFunc 类型来约束每个请求方法
    const fetchMethod: FetchFunc = (url, data, config) =>
      fetchData(instance, { method, url, data, config }, loading, cancelRequest);
    return {
      ...pre,
      [method]: fetchMethod,
    };
  }, {} as FetchStruct);

  return fetch;
};

export { createFetch };
