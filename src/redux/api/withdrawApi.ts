import baseApi from "../baseApi";
import { tagTypes } from "../tagList";

const WITHDRAW_URL = "/withdraw";

export const withdrawApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // SUBMIT WITHDRAW
    createWithdraw: build.mutation({
      query: (withdrawData) => ({
        url: `${WITHDRAW_URL}`,
        method: "POST",
        body: withdrawData,
      }),
      invalidatesTags: [tagTypes.WITHDRAW],
    }),
    // GET ALL WITHDRAW
    getMyWithdraw: build.query({
      query: ({ userId }: Record<string, any>) => ({
        url: `${WITHDRAW_URL}/${userId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.WITHDRAW],
    }),
    // UPDATE WITHDRAW
    updateWithdraw: build.mutation({
      query: ({ challengeId, ...data }) => ({
        url: `${WITHDRAW_URL}/${challengeId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypes.WITHDRAW],
    }),
  }),
});

export const {
  useCreateWithdrawMutation,
  useGetMyWithdrawQuery,
  useUpdateWithdrawMutation,
} = withdrawApi;
