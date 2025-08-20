import { useAppSelector } from '../../app/hooks'
import { MessageItem } from './MessageItem'
import { useGetChatsQuery } from '../../features/api/chatApi'

export const MessageList = () => {
  const { data } = useGetChatsQuery()
  const messages = useAppSelector((state) => state.chat.messages)

  return (
    <div>
      {data?.map((msg) => (
        <MessageItem key={msg.id} msg={msg} />
      ))}
      {messages.map((msg) => (
        <MessageItem key={msg.id} msg={msg} />
      ))}
    </div>
  )
}
