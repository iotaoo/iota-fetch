import fetchData from "./fetchFun";
import createInstance from "./instance";
import { RequestQueue } from "./requestQueue";
import type { FetchFunc, FetchStruct, MethodName, Options } from "./models";

const createFetch = ({
  requestConfig,
  requestIntercept,
  responseIntercept,
  loading /* 实现loading 方法，该方法包含show(),hide() */,
  cancelRequest = true,
  requestQueue = new RequestQueue(),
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
      fetchData(instance, { method, url, data, config }, loading, cancelRequest, requestQueue);
    return {
      ...pre,
      [method]: fetchMethod,
    };
  }, {} as FetchStruct);

  return { ...fetch, requestQueue };
};

export { createFetch };
