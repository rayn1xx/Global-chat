import crypto from 'crypto'

let chats = []

export const getAllChats = (req, res) => {
  res.json(chats)
}

export const addChat = (req, res) => {
  const { body } = req.body
  const { user } = req
  const msg = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2),
    username: user.username,
    body,
    createdAt: new Date().toISOString()
  }
  chats.push(msg)
  res.status(201).json(msg)
}
