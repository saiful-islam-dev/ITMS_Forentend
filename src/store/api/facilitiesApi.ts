import { ApiResponse, baseApi } from './baseApi';
import { Facility, ThermalData } from '../../types';

export interface GetFacilitiesParams {
  category?: string;
  status?: string;
}

export const facilitiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFacilities: builder.query<ApiResponse<Facility[]>, GetFacilitiesParams | void>({
      query: (params) => ({
        url: '/facilities',
        params: params || undefined,
      }),
      providesTags: ['Facilities'],
    }),
    pingAllFacilities: builder.mutation<ApiResponse<unknown>, void>({
      query: () => ({
        url: '/facilities/ping-all',
        method: 'POST',
      }),
      invalidatesTags: ['Facilities'],
    }),
    getFacilityThermals: builder.query<ApiResponse<ThermalData>, string>({
      query: (id) => `/facilities/${id}/thermals`,
      providesTags: ['Facilities'],
    }),
  }),
});

export const {
  useGetFacilitiesQuery,
  usePingAllFacilitiesMutation,
  useGetFacilityThermalsQuery,
} = facilitiesApi;
