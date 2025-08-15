import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'
import { selectIsAuthed } from '../features/auth/authSlice'

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const isAuthed = useAppSelector(selectIsAuthed)
  return isAuthed ? children : <Navigate to="/auth" replace />
}
