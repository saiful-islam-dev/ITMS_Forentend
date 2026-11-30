import { ApiResponse, baseApi } from './baseApi';
import { AuthUser, setCredentials } from '../slices/authSlice';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  role?: string;
  facilityId?: string;
}

export interface AuthTokenPayload {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiResponse<AuthTokenPayload>, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data: res } = await queryFulfilled;
          if (res.data?.accessToken) {
            dispatch(setCredentials(res.data));
          }
        } catch {
          // Handled by caller
        }
      },
      invalidatesTags: ['Auth'],
    }),
    register: builder.mutation<ApiResponse<AuthTokenPayload>, RegisterRequest>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data: res } = await queryFulfilled;
          if (res.data?.accessToken) {
            dispatch(setCredentials(res.data));
          }
        } catch {
          // Handled by caller
        }
      },
      invalidatesTags: ['Auth'],
    }),
    getMe: builder.query<ApiResponse<AuthUser>, void>({
      query: () => '/auth/me',
      providesTags: ['Auth'],
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetMeQuery } = authApi;
