import { baseApi } from './baseApi'

type AuthPayload = { username: string; password: string }
type LoginResponse = { token: string }

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    register: build.mutation<void, AuthPayload>({
      query: (body) => ({ url: '/register', method: 'POST', body }),
    }),
    login: build.mutation<LoginResponse, AuthPayload>({
      query: (body) => ({ url: '/login', method: 'POST', body }),
    }),
  }),
})

export const { useRegisterMutation, useLoginMutation } = authApi
