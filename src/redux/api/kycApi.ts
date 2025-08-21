import baseApi from "../baseApi";
import { tagTypes } from "../tagList";

const KYC_URL = "/kyc";

export const kycApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // SUBMIT Kyc
    createKyc: build.mutation({
      query: (KycData: any) => ({
        url: `${KYC_URL}/create-kyc`,
        method: "POST",
        body: KycData,
        contentType: "multipart/form-data",
      }),
      invalidatesTags: [tagTypes.KYC],
    }),
    getKYCByUserId: build.query({
      query: (userId: any) => ({
        url: `/kyc/user/${userId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.KYC],
    }),
  }),
});

export const { useCreateKycMutation, useGetKYCByUserIdQuery } = kycApi;
