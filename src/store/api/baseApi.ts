import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';
import { AuthState, logout, setCredentials } from '../slices/authSlice';

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  meta?: {
    timestamp?: string;
    pagination?: {
      page: number;
      limit: number;
      totalItems: number;
      totalPages: number;
    };
  };
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api/v1';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as { auth?: AuthState };
    const token =
      state.auth?.accessToken ??
      (typeof window !== 'undefined' ? localStorage.getItem('itms_access_token') : null);

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

/**
 * Wraps fetchBaseQuery to automatically refresh expired JWT access tokens
 * via POST /auth/refresh on 401 Unauthorized responses.
 */
const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const state = api.getState() as { auth?: AuthState };
    const refreshToken =
      state.auth?.refreshToken ??
      (typeof window !== 'undefined' ? localStorage.getItem('itms_refresh_token') : null);

    if (refreshToken) {
      const refreshResult = await rawBaseQuery(
        {
          url: '/auth/refresh',
          method: 'POST',
          body: { refreshToken },
        },
        api,
        extraOptions
      );

      const refreshData = (refreshResult.data as ApiResponse<{
        accessToken: string;
        refreshToken?: string;
      }> | undefined)?.data;

      if (refreshData?.accessToken) {
        api.dispatch(
          setCredentials({
            accessToken: refreshData.accessToken,
            refreshToken: refreshData.refreshToken ?? refreshToken,
          })
        );
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        api.dispatch(logout());
      }
    } else {
      api.dispatch(logout());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'Assets', 'Employees', 'Facilities', 'Tickets', 'Health'],
  endpoints: () => ({}),
});
