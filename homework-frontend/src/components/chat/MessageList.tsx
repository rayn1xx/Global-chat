import { useRef, useEffect } from 'react';
import { useAppSelector } from '../../app/hooks';
import { selectMessages } from '../../features/chat/chatSlice';
import { MessageItem } from './MessageItem';
import { useGetChatsQuery } from '../../features/api/chatApi'

export const MessageList = () => {
  const { data: messages = [], isFetching } = useGetChatsQuery()
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  return (
    <div style={{ overflowY: 'auto', height: '100%', padding: '8px' }}>
      {messages.map((m) => <MessageItem key={m.id ?? m.createdAt + m.username} msg={m} />)}
      {isFetching && <div style={{ opacity: 0.6, fontSize: 12 }}>Загрузка…</div>}
      <div ref={bottomRef} />
    </div>
  )
}