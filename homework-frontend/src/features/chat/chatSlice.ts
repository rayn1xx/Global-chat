import { createSlice, type PayloadAction, nanoid } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { fetchChats, sendChat } from './chatThunks'

export type ChatMessage = {
  id: string
  username: string
  body: string
  createdAt: string
}

type ChatState = {
  messages: ChatMessage[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const load = (): ChatMessage[] => {
  try {
    const raw = localStorage.getItem('chat_messages')
    return raw ? (JSON.parse(raw) as ChatMessage[]) : []
  } catch {
    return []
  }
}

const save = (messages: ChatMessage[]) => {
  try {
    localStorage.setItem('chat_messages', JSON.stringify(messages.slice(-200)))
  } catch {
    //ign
  }
}

const normalize = (m: Partial<ChatMessage>): ChatMessage => ({
  id: m.id ?? nanoid(),
  username: m.username ?? '',
  body: m.body ?? '',
  createdAt: m.createdAt ?? new Date().toISOString(),
})

const initialState: ChatState = {
  messages: load().map(normalize),
  status: 'idle',
  error: null,
}

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: {
      reducer: (state, action: PayloadAction<ChatMessage>) => {
        state.messages.push(action.payload)
        save(state.messages)
      },
      prepare: (payload: Partial<ChatMessage>) => ({
        payload: normalize(payload),
      }),
    },
    setMessages: (state, action: PayloadAction<Partial<ChatMessage>[]>) => {
      state.messages = action.payload.map(normalize)
      save(state.messages)
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChats.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchChats.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.messages = action.payload.map(normalize)
        save(state.messages)
      })
      .addCase(fetchChats.rejected, (state, action) => {
        state.status = 'failed'
        state.error = (action.payload as string) ?? 'Failed to load messages'
      })
      .addCase(sendChat.pending, (state) => {
        state.error = null
      })
      .addCase(sendChat.fulfilled, (state, action) => {
        const msg = normalize(action.payload as Partial<ChatMessage>)
        state.messages.push(msg)
        save(state.messages)
      })
      .addCase(sendChat.rejected, (state, action) => {
        state.error = (action.payload as string) ?? 'Failed to send message'
      })
  },
})

export const { addMessage, setMessages, clearError } = chatSlice.actions
export const chatReducer = chatSlice.reducer
export default chatReducer

export const selectChatMessages = (s: RootState) => s.chat.messages
export const selectChatStatus = (s: RootState) => s.chat.status
export const selectChatError = (s: RootState) => s.chat.error
