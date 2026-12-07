import { createFetch } from "./axios/fetch";
import { RequestQueue, requestQueue } from "./axios/requestQueue";
export type {
  ConfigProps,
  FetchFunc,
  FetchStruct,
  MethodName,
  SafeFetchFunc,
  SafeFetchMethods,
  SafeFetchResult,
} from "./axios/models";

export { createFetch, RequestQueue, requestQueue };
