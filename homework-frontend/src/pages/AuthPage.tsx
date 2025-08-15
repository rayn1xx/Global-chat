import type { FormEvent} from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../app/hooks';
import { setCredentials } from '../features/auth/authSlice';
import { useLoginMutation, useRegisterMutation } from '../features/api/authApi';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const [login, { isLoading: isLoginLoading }] = useLoginMutation()
  const [registerUser, { isLoading: isRegLoading }] = useRegisterMutation()
  const nav = useNavigate()
  const dispatch = useAppDispatch()

  const loading = isLoginLoading || isRegLoading
  const showFieldError = mode === 'login' && Boolean(error)

  useEffect(() => {
    if (error) setError(null)
  }, [mode, username, password])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      if (mode === 'register') {
        await registerUser({ username, password }).unwrap()
      }
      const { token } = await login({ username, password }).unwrap()
      dispatch(setCredentials({ token, username }))
      nav('/chat', { replace: true })
    } catch (err: any) {
      let msg = 'Неверный логин или пароль'
      if (err && typeof err === 'object' && 'status' in err) {
        const data = (err as any).data
        if (data && typeof data === 'object' && 'error' in data && typeof data.error === 'string') {
          msg = data.error
        } else if (typeof data === 'string') {
          msg = data
        } else if ((err as any).status === 0) {
          msg = 'Сервер недоступен'
        }
      }
      setError(msg)
    }
  }

  return (
    <div className="auth-card">
      <h2 className="auth-title">{mode === 'login' ? 'Вход' : 'Регистрация'}</h2>

      <div className="auth-switch">
        <button
          onClick={() => setMode('login')}
          className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
          type="button"
        >
          Войти
        </button>
        <button
          onClick={() => setMode('register')}
          className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
          type="button"
        >
          Зарегистрироваться
        </button>
      </div>

      {error && (
        <div className="alert-error" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="auth-form">
        <label className="field">
          <span className="field-label">Логин</span>
          <input
            className={`input ${showFieldError ? 'error' : ''}`}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
            aria-invalid={showFieldError}
            placeholder="username"
          />
          {showFieldError && <span className="field-error">Проверьте логин</span>}
        </label>

        <label className="field">
          <span className="field-label">Пароль</span>
          <input
            className={`input ${showFieldError ? 'error' : ''}`}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            aria-invalid={showFieldError}
            placeholder="••••••••"
          />
          {showFieldError && <span className="field-error">Проверьте пароль</span>}
        </label>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? '...' : mode === 'login' ? 'Войти' : 'Создать аккаунт'}
        </button>
      </form>
    </div>
  )
}