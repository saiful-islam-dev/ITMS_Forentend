import { ApiResponse, baseApi } from './baseApi';
import { SupportTicket } from '../../types';

export interface GetTicketsParams {
  page?: number;
  limit?: number;
  severity?: string;
  status?: string;
  category?: string;
  facilityId?: string;
  search?: string;
}

export interface CreateTicketPayload {
  title: string;
  facilityId?: string;
  facilityName?: string;
  scope?: string;
  severity?: string;
  category?: string;
  requester: string;
  requesterRole?: string;
  assignee?: string;
  description: string;
}

export const ticketsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTickets: builder.query<ApiResponse<SupportTicket[]>, GetTicketsParams | void>({
      query: (params) => ({
        url: '/tickets',
        params: params || undefined,
      }),
      providesTags: ['Tickets'],
    }),
    createTicket: builder.mutation<ApiResponse<SupportTicket>, CreateTicketPayload>({
      query: (body) => ({
        url: '/tickets',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Tickets'],
    }),
    updateTicketStatus: builder.mutation<ApiResponse<SupportTicket>, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/tickets/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['Tickets'],
    }),
  }),
});

export const {
  useGetTicketsQuery,
  useCreateTicketMutation,
  useUpdateTicketStatusMutation,
} = ticketsApi;
