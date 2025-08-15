import VirtualScroll from '../../components/VirtualScroll'
import { MessageItem } from './MessageItem'
import type { Message } from '../../types/chat'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { selectChatStatus, selectChatError } from '../../features/chat/chatSlice'
import { useEffect } from 'react'
import { fetchChats } from '../../features/chat/chatThunks'
import { selectChatMessages as selectMessages } from '../../features/chat/chatSlice';


export default function VirtualMessageList() {
  const dispatch = useAppDispatch()
  const messages = useAppSelector(selectMessages)
  const status = useAppSelector(selectChatStatus)
  const error = useAppSelector(selectChatError)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchChats())
    }
  }, [status, dispatch])

  return (
    <div style={{ height: '100%' }}>
      <VirtualScroll<Message>
        items={messages}
        itemContent={(index, m) => <MessageItem msg={m} />}
        computeKey={(index, m) => m.id ?? `${m.username}-${m.createdAt ?? index}`}
        footer={
          status === 'loading' ? (
            <div style={{ padding: 8, opacity: 0.6, fontSize: 12 }}>Загрузка…</div>
          ) : error ? (
            <div style={{ padding: 8, color: '#b91c1c', fontSize: 12 }}>Ошибка: {error}</div>
          ) : null
        }
      />
    </div>
  )
}
