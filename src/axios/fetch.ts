import fetchData from "./fetchFun";
import createInstance from "./instance";
import { RequestQueue } from "./requestQueue";
import type {
  ConfigProps,
  FetchFunc,
  FetchStruct,
  MethodName,
  Options,
  SafeFetchFunc,
  SafeFetchMethods,
  SafeFetchResult,
} from "./models";

const wrapCatch = async <R>(request: () => Promise<R>): Promise<SafeFetchResult<R>> => {
  try {
    return [null, await request()];
  } catch (error: unknown) {
    const requestError = error instanceof Error ? error : new Error("Request failed", { cause: error });
    return [requestError, undefined];
  }
};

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
    const fetchMethod: FetchFunc = (url, data, config) =>
      fetchData(instance, { method, url, data, config }, loading, cancelRequest, requestQueue);
    const safeFetchMethod: SafeFetchFunc = <D = unknown, R = unknown>(
      url: string,
      data?: D,
      config?: ConfigProps,
    ) => wrapCatch(() => fetchMethod<D, R>(url, data, config));
    const safeMethodName = `safe${method[0].toUpperCase()}${method.slice(1)}` as keyof SafeFetchMethods;

    return {
      ...pre,
      [method]: fetchMethod,
      [safeMethodName]: safeFetchMethod,
    };
  }, {} as FetchStruct);

  return { ...fetch, requestQueue };
};

export { createFetch };
