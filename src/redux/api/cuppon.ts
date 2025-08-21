import { TEvaluation } from "@/types/globalTypes";
import baseApi from "../baseApi";

const couponApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    applyCoupon: build.mutation({
      query: (data: {
        evaluation: TEvaluation;
        fundedAmount: number;
        coupon: string;
        price: number;
      }) => ({
        url: "/coupon/apply",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useApplyCouponMutation } = couponApi;
