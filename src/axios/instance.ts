import axios, { type AxiosInstance } from "axios";
import { Options } from "./models";

const createInstance = ({ requestConfig, requestIntercept, responseIntercept }: Options): AxiosInstance => {
  const instance = axios.create({ ...requestConfig });

  /**
   * 拦截器
   */

  if (requestIntercept) {
    let { onFulfilled, onRejected } = requestIntercept();
    instance.interceptors.request.use(onFulfilled, onRejected);
  }

  if (responseIntercept) {
    let { onFulfilled, onRejected } = responseIntercept();
    instance.interceptors.response.use(onFulfilled, onRejected);
  }

  return instance;
};

export default createInstance;
