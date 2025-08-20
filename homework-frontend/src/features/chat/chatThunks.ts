import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import type { ChatMessage } from './chatSlice'

export const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export const fetchChats = createAsyncThunk<
  ChatMessage[],
  void,
  { state: RootState; rejectValue: string }
>('chat/fetchChats', async (_, { getState, rejectWithValue }) => {
  const token = getState().auth.token
  try {
    const res = await fetch(`${BASE_URL}/chats`, {
      headers: {
        Authorization: `Bearer ${token ?? ''}`,
        Accept: 'application/json',
      },
    })
    if (!res.ok) return rejectWithValue((await res.text()) || 'Failed to load messages')
    const data = (await res.json()) as ChatMessage[]
    return data
  } catch {
    return rejectWithValue('Network error')
  }
})

export const sendChat = createAsyncThunk<
  ChatMessage,
  { body: string },
  { state: RootState; rejectValue: string }
>('chat/sendChat', async ({ body }, { getState, rejectWithValue }) => {
  const token = getState().auth.token
  try {
    const res = await fetch(`${BASE_URL}/chats`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token ?? ''}`,
        Accept: 'application/json',
      },
      body: JSON.stringify({ body }),
    })
    if (!res.ok) return rejectWithValue((await res.text()) || 'Failed to send message')
    const msg = (await res.json()) as ChatMessage
    return msg
  } catch {
    return rejectWithValue('Network error')
  }
})
