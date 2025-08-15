import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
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
    /* игнорим */
  }
}

const initialState: ChatState = {
  messages: load(),
  status: 'idle',
  error: null,
}

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.messages.push(action.payload)
      save(state.messages)
    },
    setMessages: (state, action: PayloadAction<ChatMessage[]>) => {
      state.messages = action.payload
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
        state.messages = action.payload
        save(state.messages)
      })
      .addCase(fetchChats.rejected, (state, action) => {
        state.status = 'failed'
        state.error = (action.payload as string) ?? 'Failed to load messages'
      })
      .addCase(sendChat.pending, (state) => {
        state.error = null
      })
      .addCase(sendChat.rejected, (state, action) => {
        state.error = (action.payload as string) ?? 'Failed to send message'
      })
  },
})

export const { addMessage, setMessages, clearError } = chatSlice.actions
export const chatReducer = chatSlice.reducer
export const selectChatMessages = (s: RootState) => s.chat.messages
export const selectChatStatus = (s: RootState) => s.chat.status
export const selectChatError = (s: RootState) => s.chat.error

export default chatSlice.reducer
