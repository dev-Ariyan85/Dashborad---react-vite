import { useState } from 'react'
import { motion } from 'motion/react'

export default function StatusButton() {
  const [statuses, setStatuses] = useState([
    { id: 1, name: 'Server A', active: true },
    { id: 2, name: 'Server B', active: false },
    { id: 3, name: 'Server C', active: true },
    { id: 4, name: 'Server D', active: false },
  ])

  const toggle = (id) => {
    setStatuses((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
    >
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Status Toggle
      </h2>
      <div className="space-y-3">
        {statuses.map((s) => (
          <motion.div
            key={s.id}
            layout
            className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50"
            whileHover={{ scale: 1.01 }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{
                  backgroundColor: s.active ? '#22c55e' : '#6b7280',
                  scale: s.active ? 1 : 0.9,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="w-2.5 h-2.5 rounded-full"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {s.name}
              </span>
            </div>
            <motion.button
              onClick={() => toggle(s.id)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                s.active ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ x: s.active ? 24 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow"
              />
            </motion.button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
