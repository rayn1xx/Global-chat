import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { addMessage, type ChatMessage } from './chatSlice'

export const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export const fetchChats = createAsyncThunk<
  ChatMessage[],
  void,
  { state: RootState; rejectValue: string }
>('chat/fetchChats', async (_, { getState, rejectWithValue }) => {
  const token = getState().auth.token
  try {
    const res = await fetch(`${BASE_URL}/chats`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!res.ok) return rejectWithValue((await res.text()) || 'Failed')
    const data = (await res.json()) as ChatMessage[]
    return data
  } catch (e) {
    return rejectWithValue('Network error')
  }
})

export const sendChat = createAsyncThunk<
  void,
  { body: string },
  { state: RootState; rejectValue: string }
>('chat/sendChat', async ({ body }, { getState, dispatch, rejectWithValue }) => {
  const { token, username } = getState().auth
  const optimistic: ChatMessage = {
    id: `${Date.now()}`,
    username: username ?? 'me',
    body,
    createdAt: new Date().toISOString(),
  }
  dispatch(addMessage(optimistic))
  try {
    const res = await fetch(`${BASE_URL}/chats`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ body }),
    })
    if (!res.ok) return rejectWithValue((await res.text()) || 'Failed')
  } catch {
    return rejectWithValue('Network error')
  }
})
