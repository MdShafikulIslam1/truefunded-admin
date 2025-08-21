import baseApi from "../baseApi";
import { tagTypes } from "../tagList";

const affiliateApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAffiliate: build.query({
      query: (userId: any) => ({
        url: `/affiliate/${userId}/affiliate`,
        method: "GET",
      }),
      providesTags: [tagTypes.AFFILIATE],
    }),
  }),
});

export const { useGetAffiliateQuery } = affiliateApi;
