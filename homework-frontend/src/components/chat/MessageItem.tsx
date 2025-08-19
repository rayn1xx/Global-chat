import type { Message } from '../../types/chat';

export const MessageItem = ({ msg }: { msg: Message }) => {
  const d = msg.createdAt ? new Date(msg.createdAt) : null
  const when = d && !isNaN(d.getTime()) ? d.toLocaleString() : ''
  return (
    <div style={{ padding: '8px 12px', borderBottom: '1px solid #eee' }}>
      <div style={{ fontWeight: 600 }}>{msg.username}</div>
      <div>{msg.body}</div>
      <div style={{ fontSize: 12, opacity: 0.6 }}>{when}</div>
    </div>
  );
};
