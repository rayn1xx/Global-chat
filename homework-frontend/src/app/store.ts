import * as toolkit from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { counterSlice } from '../features/counter/counterSlice'
import { quotesApiSlice } from '../features/quotes/quotesApiSlice'
import { baseApi } from '../features/api/baseApi'
import authReducer from '../features/auth/authSlice'
import chatReducer from '../features/chat/chatSlice'
import { apiLogger } from '../middleware/apiLogger'

const rootReducer = toolkit.combineReducers({
  counter: counterSlice.reducer,
  [quotesApiSlice.reducerPath]: quotesApiSlice.reducer,
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
  chat: chatReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const makeStore = (preloadedState?: toolkit.PreloadedState<RootState>) => {
  const store = toolkit.configureStore({
    reducer: rootReducer,
    middleware: (getDefault) =>
      getDefault().concat(baseApi.middleware, quotesApiSlice.middleware, apiLogger),
    preloadedState,
  })
  setupListeners(store.dispatch)
  return store
}

export const store = makeStore()

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
export type AppThunk<ReturnType = void> = toolkit.ThunkAction<ReturnType, RootState, unknown, toolkit.Action>
