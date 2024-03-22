import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, CreateAxiosDefaults } from "axios";

interface Options {
  requestConfig: CreateAxiosDefaults;
  interceptorsRequest: (config: AxiosRequestConfig) => AxiosRequestConfig;
  interceptorsResponse: (response: AxiosResponse) => AxiosResponse;
}

const createInstance = ({ requestConfig, interceptorsRequest, interceptorsResponse }: Options): AxiosInstance => {
  const instance = axios.create({ ...requestConfig });
  instance.interceptors.request.use(interceptorsRequest as any);
  instance.interceptors.response.use(interceptorsResponse);
  return instance;
};

export default createInstance;
