import baseApi from "../baseApi";
import { tagTypes } from "../tagList";

const route = "/account-overview";

export const accountApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // user sign-up api endpoint
    getUserAllAccount: build.query({
      query: (userId: string) => ({
        url: `${route}/${userId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.ACCOUNT],
    }),
    // user sign-in api
  }),
});

export const { useGetUserAllAccountQuery } = accountApi;
