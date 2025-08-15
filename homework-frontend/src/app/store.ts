import type { Action, ThunkAction } from '@reduxjs/toolkit'
import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { counterSlice } from '../features/counter/counterSlice'
import { quotesApiSlice } from '../features/quotes/quotesApiSlice'
import { authReducer } from '../features/auth'
import { chatReducer } from '../features/chat'
import { baseApi } from '../features/api/baseApi'
import { apiLogger } from '../middleware/apiLogger'

export const makeStore = (preloadedState?: Partial<RootState>) => {
  const store = configureStore({
    reducer: {
      counter: counterSlice.reducer,
      [quotesApiSlice.reducerPath]: quotesApiSlice.reducer,
      [baseApi.reducerPath]: baseApi.reducer,
      auth: authReducer,
      chat: chatReducer,
    },
    middleware: (getDefault) =>
      getDefault()
        .concat(baseApi.middleware)
        .concat(quotesApiSlice.middleware)
        .concat(apiLogger),
    preloadedState,
  })
  setupListeners(store.dispatch)
  return store
}

export const store = makeStore()
export type AppStore = typeof store
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
export type AppThunk<ThunkReturnType = void> = ThunkAction<
  ThunkReturnType,
  RootState,
  unknown,
  Action
>
