import { baseApi } from './baseApi'
import type { Message } from '../../types/chat'

type NewMessage = { body: string }

export const chatApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getChats: build.query<Message[], void>({
      query: () => ({ url: '/chats', method: 'GET' }),
      providesTags: ['Chats'],
    }),
    addChat: build.mutation<void, NewMessage>({
      query: (body) => ({ url: '/chats', method: 'POST', body }),
      invalidatesTags: ['Chats'],
    }),
  }),
})

export const { useGetChatsQuery, useAddChatMutation } = chatApi
