import type { FormEvent} from 'react';
import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../app/hooks'
import { selectUsername } from '../../features/auth/authSlice'
import { sendChat, fetchChats } from '../../features/chat/chatThunks'

export const ChatInput = () => {
  const username = useAppSelector(selectUsername) ?? 'anonymous'
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const dispatch = useAppDispatch()

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const body = text.trim()
    if (!body) return
    setSending(true)
    try {
      await dispatch(sendChat({ body })).unwrap()
      setText('')
      await dispatch(fetchChats())
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`Сообщение от ${username}`}
        style={{ flex: 1, padding: '10px 12px', border: '1px solid #ddd', borderRadius: 8 }}
      />
      <button type="submit" disabled={sending} style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd' }}>
        {sending ? '...' : 'Отправить'}
      </button>
    </form>
  )
}