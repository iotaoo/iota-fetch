import type {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  CreateAxiosDefaults,
  InternalAxiosRequestConfig,
  Method,
} from "axios";

export interface Options {
  requestConfig: CreateAxiosDefaults;

  requestIntercept?: () => {
    onFulfilled: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig;
    onRejected: (error: AxiosError) => Promise<AxiosError>;
  };

  responseIntercept?: () => {
    onFulfilled: (response: AxiosResponse) => AxiosResponse;
    onRejected: (error: AxiosError) => Promise<AxiosError>;
  };
}

export type ConfigPorps = { loading?: boolean } & AxiosRequestConfig;

export interface RequestConfig<D = any> {
  url: string;
  method: Method;
  data?: D;
  loading?: boolean;
  config?: ConfigPorps;
}

export type Loading = {
  show: () => void;
  hide: () => void;
};

// fetch 返回的方法
export type FuncName = "get" | "post" | "delete" | "put" | "patch";

export type FetchFunc = {
  <D = any, R = Record<string, any>>(url: string, data?: D, config?: ConfigPorps): Promise<R>;
};

export type FetchSturt = Record<FuncName, FetchFunc>;
