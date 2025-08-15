import { ChatInput } from '../components/chat/ChatInput';
import VirtualMessageList from '../components/chat/VirtualMessageList';

export default function ChatPage() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: '1fr auto', gap: 8, padding: 16 }}>
      <VirtualMessageList />
      <ChatInput />
    </div>
  )
}