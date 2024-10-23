import { AxiosError, AxiosResponse, CreateAxiosDefaults, InternalAxiosRequestConfig } from "axios";
import { createFetch /* , requestQueue */ } from "../axios/fetch";

/**
 * axios defaults config
 */
const requestConfig: CreateAxiosDefaults = {
  maxContentLength: 2000,
  headers: {
    "Accept-Language": "zh-CN",
    "Content-Type": "application/json;charset=utf-8",
  },
};

/**
 * 请求拦截器
 */
const requestIntercept = () => {
  const onFulfilled = (config: InternalAxiosRequestConfig) => {
    return config;
  };
  const onRejected = (error: AxiosError) => {
    return Promise.reject(error);
  };
  return { onFulfilled, onRejected };
};

/**
 * 响应拦截器
 */
const responseIntercept = () => {
  const onFulfilled = (config: AxiosResponse) => {
    return config;
  };
  const onRejected = (error: AxiosError) => {
    return Promise.reject(error);
  };

  return { onFulfilled, onRejected };
};

let fetch = createFetch({ requestConfig, requestIntercept, responseIntercept });

export default fetch;
