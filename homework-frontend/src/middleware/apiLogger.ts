import type { Middleware } from '@reduxjs/toolkit'

export const apiLogger: Middleware = () => (next) => (action) => {
  if (typeof action?.type === 'string') {
    if (action.type.endsWith('/pending')) {
      console.log('[api] start:', action.type)
    } else if (action.type.endsWith('/fulfilled')) {
      console.log('[api] ok   :', action.type)
    } else if (action.type.endsWith('/rejected')) {
      console.log('[api] fail :', action.type, action.payload ?? action.error)
    }
  }
  return next(action)
}
