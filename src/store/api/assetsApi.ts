import { ApiResponse, baseApi } from './baseApi';
import { ITAsset } from '../../types';

export interface GetAssetsParams {
  page?: number;
  limit?: number;
  category?: string;
  campus?: string;
  status?: string;
  search?: string;
}

export interface RegisterAssetPayload {
  assetTag: string;
  serialNumber: string;
  name: string;
  category: string;
  brand?: string;
  modelRevision?: string;
  purchaseDate: string;
  costBdt?: number;
  vendor?: string;
  warrantyExpires: string;
  attachedInvoice?: string | null;
  tags?: string[];
  status?: string;
  assignedTo: string;
  facilityId?: string;
  facilityName?: string;
  locationDetail?: string;
  department?: string;
  macAddress?: string;
  ipAddress?: string;
  vlanSubnet?: string;
  isVlanEnabled?: boolean;
}

export const assetsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAssets: builder.query<ApiResponse<ITAsset[]>, GetAssetsParams | void>({
      query: (params) => ({
        url: '/assets',
        params: params || undefined,
      }),
      providesTags: ['Assets'],
    }),
    registerAsset: builder.mutation<ApiResponse<ITAsset>, RegisterAssetPayload>({
      query: (body) => ({
        url: '/assets/register',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Assets'],
    }),
    uploadChallan: builder.mutation<ApiResponse<{ fileUrl: string; filename: string }>, FormData>({
      query: (formData) => ({
        url: '/assets/upload-challan',
        method: 'POST',
        body: formData,
      }),
    }),
    pingAsset: builder.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `/assets/${id}/ping`,
        method: 'POST',
      }),
      invalidatesTags: ['Assets'],
    }),
  }),
});

export const {
  useGetAssetsQuery,
  useRegisterAssetMutation,
  useUploadChallanMutation,
  usePingAssetMutation,
} = assetsApi;
