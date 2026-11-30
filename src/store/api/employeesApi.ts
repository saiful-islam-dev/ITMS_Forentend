import { ApiResponse, baseApi } from './baseApi';
import { Employee } from '../../types';

export interface GetEmployeesParams {
  page?: number;
  limit?: number;
  tab?: 'all' | 'supervisors' | 'corporate' | 'it_systems';
  department?: string;
  facilityId?: string;
  location?: string;
  status?: string;
  search?: string;
}

export interface CreateEmployeePayload {
  name: string;
  employeeId: string;
  role: string;
  title?: string;
  department: string;
  shift?: string;
  phone: string;
  email: string;
  status?: string;
  isAdmin?: boolean;
  facilityId?: string;
  facilityName?: string;
}

export const employeesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployees: builder.query<ApiResponse<Employee[]>, GetEmployeesParams | void>({
      query: (params) => ({
        url: '/employees',
        params: params || undefined,
      }),
      providesTags: ['Employees'],
    }),
    getEmployeeMetrics: builder.query<ApiResponse<Record<string, number>>, void>({
      query: () => '/employees/metrics',
      providesTags: ['Employees'],
    }),
    createEmployee: builder.mutation<ApiResponse<Employee>, CreateEmployeePayload>({
      query: (body) => ({
        url: '/employees',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Employees'],
    }),
    updateEmployeeStatus: builder.mutation<ApiResponse<Employee>, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/employees/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['Employees'],
    }),
  }),
});

export const {
  useGetEmployeesQuery,
  useGetEmployeeMetricsQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeStatusMutation,
} = employeesApi;
