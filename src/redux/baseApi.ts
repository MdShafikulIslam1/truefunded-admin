import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import getBaseUrl from "@/utils/getBaseUrl";
import { tagTypeList } from "./tagList";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: getBaseUrl() as string,
  }),
  endpoints: () => ({}),
  tagTypes: tagTypeList,
});
export default baseApi;
