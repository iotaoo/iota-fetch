import type {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  CreateAxiosDefaults,
  InternalAxiosRequestConfig,
} from "axios";
import type { RequestQueue } from "./requestQueue";

export interface Options {
  requestConfig: CreateAxiosDefaults;
  loading?: Loading;
  /** Use a shared queue only when cross-instance cancellation is intentional. */
  requestQueue?: RequestQueue;
  /** Automatically cancel duplicate requests and register them in requestQueue. */
  cancelRequest?: boolean;

  requestIntercept?: () => {
    onFulfilled: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig;
    onRejected: (error: AxiosError) => Promise<AxiosError>;
  };

  responseIntercept?: () => {
    onFulfilled: (response: AxiosResponse) => AxiosResponse;
    onRejected: (error: AxiosError) => Promise<AxiosError>;
  };
}

/** Request-level options controlled by the wrapper are intentionally excluded. */
export type ConfigProps = Omit<AxiosRequestConfig, "url" | "method" | "data" | "params" | "signal"> & {
  loading?: boolean;
  cancelScope?: string;
};

export interface RequestConfig<D = unknown> {
  url: string;
  method: MethodName;
  data?: D;
  config?: ConfigProps;
}

export type Loading = {
  show: () => void;
  hide: () => void;
};

// Axios 1.20 supports these lower-case method names on a request config.
export type MethodName =
  | "get"
  | "delete"
  | "head"
  | "options"
  | "post"
  | "put"
  | "patch"
  | "purge"
  | "link"
  | "unlink"
  | "query";

export type FetchFunc = {
  <D = unknown, R = unknown>(url: string, data?: D, config?: ConfigProps): Promise<R>;
};

export type SafeFetchResult<R> = [error: null, data: R] | [error: Error, data: undefined];

export type SafeFetchFunc = {
  <D = unknown, R = unknown>(
    url: string,
    data?: D,
    config?: ConfigProps,
  ): Promise<SafeFetchResult<R>>;
};

export type SafeFetchMethods = {
  [M in MethodName as `safe${Capitalize<M>}`]: SafeFetchFunc;
};

export type FetchStruct = Record<MethodName, FetchFunc> &
  SafeFetchMethods & {
    requestQueue: RequestQueue;
  };
