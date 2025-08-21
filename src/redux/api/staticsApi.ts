import baseApi from "../baseApi";

const staticsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getStatics: build.query({
      query: (challengeId: any) => ({
        url: `/statics/${challengeId}`,
        method: "GET",
        // params: challengeId,
      }),
    }),
  }),
});

export const { useGetStaticsQuery } = staticsApi;
