import baseApi from "../baseApi";
import { tagTypes } from "../tagList";

const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllUser: build.query({
      query: (arg: any) => ({
        url: "/user",
        method: "GET",
        params: arg,
      }),
      providesTags: [tagTypes.USER],
    }),

    getUserById: build.query({
      query: (id: any) => ({
        url: `/user/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.USER],
    }),

    getUserByToken: build.query({
      query: (id: any) => ({
        url: `/user/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.USER],
    }),

    checkPassword: build.mutation({
      query: (data: any) => ({
        url: "/user/check-password",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.USER],
    }),
    updateProfile: build.mutation({
      query: ({ userId, data }) => ({
        url: `/user/${userId}/update-profile`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypes.USER],
    }),
    getMyRefUsersAndTransactions: build.query({
      query: (userId: any) => ({
        url: `/user/ref-user/${userId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.USER],
    }),
  }),
});

export const {
  useGetAllUserQuery,
  useGetUserByIdQuery,
  useCheckPasswordMutation,
  useUpdateProfileMutation,
  useGetMyRefUsersAndTransactionsQuery,
} = userApi;
