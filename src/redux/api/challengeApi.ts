import baseApi from "../baseApi";
import { tagTypes } from "../tagList";

const route = "/challenges";

export const challengeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUserChallenges: build.query<any, string>({
      query: (userId) => ({
        url: `${route}/${userId}/challenges`,
      }),
      providesTags: [tagTypes.CHALLENGE],
    }),
    getUserChallenge: build.query<any, string>({
      query: (userId) => ({
        url: `${route}/${userId}/challenges`,
      }),
      providesTags: [tagTypes.CHALLENGE],
    }),
    getChallengeById: build.query({
      query: (id) => ({
        url: `${route}/${id}`,
      }),
      providesTags: [tagTypes.CHALLENGE],
    }),
    getLastChallengeOfUser: build.query<any, string>({
      query: (userId) => ({
        url: `${route}/${userId}/last-challenge`,
      }),
      providesTags: [tagTypes.CHALLENGE],
    }),
    leaderBoard: build.query({
      query: () => ({
        url: "/leader-board",
      }),
      providesTags: [tagTypes.CHALLENGE],
    }),
  }),
});

export const {
  useGetUserChallengesQuery,
  useGetUserChallengeQuery,
  useGetChallengeByIdQuery,
  useGetLastChallengeOfUserQuery,
  useLeaderBoardQuery, // Add this hook
} = challengeApi;
