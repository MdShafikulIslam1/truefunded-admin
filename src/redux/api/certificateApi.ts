import baseApi from "../baseApi";

const certificateApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // downloadCertificate: build.query({
    //   query: (certificateId: string) => ({
    //     url: `/certificates/${certificateId}`,
    //     method: 'GET',
    //   }),
    // }),
    getCertificates: build.query({
      query: (userId: string) => ({
        url: `/certificates/${userId}/certificates`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetCertificatesQuery } = certificateApi;
