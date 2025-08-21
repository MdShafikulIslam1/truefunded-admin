import baseApi from "../baseApi";
import { tagTypes } from "../tagList";

const route = "/payments";

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // user sign-up api endpoint
    createCryptoInvoice: build.mutation({
      query: (data) => ({
        url: `${route}/create-crypto-invoice`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.PAYMENT],
    }),
    // user sign-in api
  }),
});

export const { useCreateCryptoInvoiceMutation } = paymentApi;
