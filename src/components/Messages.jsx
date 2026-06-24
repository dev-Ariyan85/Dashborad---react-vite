import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const initialConversations = [
  {
    id: 1, name: 'Alice Johnson', avatar: 'AJ', online: true,
    lastMessage: 'Sure, I\'ll review the report by EOD',
    time: '2m ago', unread: 2,
    messages: [
      { id: 1, from: 'Alice Johnson', text: 'Hey, have you seen the latest dashboard metrics?', time: '10:32 AM' },
      { id: 2, from: 'Me', text: 'Not yet, send them over', time: '10:33 AM' },
      { id: 3, from: 'Alice Johnson', text: 'Here you go — revenue is up 12% this quarter!', time: '10:35 AM' },
      { id: 4, from: 'Alice Johnson', text: 'Sure, I\'ll review the report by EOD', time: '10:36 AM' },
    ],
  },
  {
    id: 2, name: 'Bob Smith', avatar: 'BS', online: false,
    lastMessage: 'Can we push the deployment to Friday?',
    time: '1h ago', unread: 0,
    messages: [
      { id: 1, from: 'Bob Smith', text: 'The new feature is ready for testing', time: '9:15 AM' },
      { id: 2, from: 'Me', text: 'Great, let\'s deploy tomorrow', time: '9:20 AM' },
      { id: 3, from: 'Bob Smith', text: 'Can we push the deployment to Friday?', time: '9:22 AM' },
    ],
  },
  {
    id: 3, name: 'Carol Williams', avatar: 'CW', online: true,
    lastMessage: 'Thanks for the update!',
    time: '3h ago', unread: 1,
    messages: [
      { id: 1, from: 'Carol Williams', text: 'The user feedback looks positive', time: 'Yesterday' },
      { id: 2, from: 'Me', text: 'Great to hear! Any issues?', time: 'Yesterday' },
      { id: 3, from: 'Carol Williams', text: 'Thanks for the update!', time: 'Yesterday' },
    ],
  },
  {
    id: 4, name: 'Dave Brown', avatar: 'DB', online: false,
    lastMessage: 'Meeting at 3 PM tomorrow?',
    time: '5h ago', unread: 0,
    messages: [
      { id: 1, from: 'Dave Brown', text: 'Meeting at 3 PM tomorrow?', time: 'Yesterday' },
    ],
  },
  {
    id: 5, name: 'Eve Davis', avatar: 'ED', online: true,
    lastMessage: 'LGTM 👍',
    time: '1d ago', unread: 0,
    messages: [
      { id: 1, from: 'Eve Davis', text: 'I reviewed the PR', time: 'Yesterday' },
      { id: 2, from: 'Me', text: 'Any changes needed?', time: 'Yesterday' },
      { id: 3, from: 'Eve Davis', text: 'LGTM 👍', time: 'Yesterday' },
    ],
  },
]

const avatars = [
  'from-blue-500 to-cyan-500',
  'from-emerald-500 to-teal-500',
  'from-purple-500 to-pink-500',
  'from-orange-500 to-red-500',
  'from-indigo-500 to-violet-500',
]

export default function Messages() {
  const [conversations, setConversations] = useState(initialConversations)
  const [activeChat, setActiveChat] = useState(conversations[0])
  const [messageText, setMessageText] = useState('')

  const sendMessage = () => {
    if (!messageText.trim()) return
    const newMsg = {
      id: activeChat.messages.length + 1,
      from: 'Me',
      text: messageText,
      time: 'Just now',
    }
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? { ...c, messages: [...c.messages, newMsg], lastMessage: messageText, time: 'Just now', unread: 0 }
          : c
      )
    )
    setActiveChat((prev) => ({
      ...prev,
      messages: [...prev.messages, newMsg],
      lastMessage: messageText,
      time: 'Just now',
      unread: 0,
    }))
    setMessageText('')
  }

  const selectChat = (conv) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conv.id ? { ...c, unread: 0 } : c))
    )
    setActiveChat({ ...conv, unread: 0 })
  }

  return (
    <div className="flex h-[calc(100vh-12rem)] bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Sidebar */}
      <div className="w-72 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Messages</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{conversations.length} conversations</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv, i) => (
            <motion.button
              key={conv.id}
              onClick={() => selectChat(conv)}
              className={`w-full flex items-start gap-3 p-4 text-left transition-colors ${
                activeChat.id === conv.id
                  ? 'bg-blue-50 dark:bg-blue-900/20'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative flex-shrink-0">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatars[i % avatars.length]} flex items-center justify-center text-white text-sm font-bold`}>
                  {conv.avatar}
                </div>
                {conv.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-gray-800 rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{conv.name}</span>
                  <span className="text-xs text-gray-400 flex-shrink-0">{conv.time}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {conv.unread}
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeChat ? (
          <>
            <div className="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-gray-700">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${
                avatars[conversations.findIndex((c) => c.id === activeChat.id) % avatars.length]
              } flex items-center justify-center text-white text-xs font-bold`}>
                {activeChat.avatar}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{activeChat.name}</p>
                <p className="text-xs text-gray-400">{activeChat.online ? 'Online' : 'Offline'}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeChat.messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.from === 'Me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                      msg.from === 'Me'
                        ? 'bg-blue-600 text-white rounded-br-md'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-md'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.from === 'Me' ? 'text-blue-200' : 'text-gray-400'}`}>{msg.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <motion.button
                  onClick={sendMessage}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send
                </motion.button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Select a conversation to start messaging
          </div>
        )}
      </div>
    </div>
  )
}
