import { motion } from 'motion/react'

const modes = [
  { value: 'light', label: 'Light', icon: '☀️' },
  { value: 'dark', label: 'Dark', icon: '🌙' },
  { value: 'system', label: 'System', icon: '💻' },
]

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
      {modes.map((mode) => (
        <motion.button
          key={mode.value}
          onClick={() => setTheme(mode.value)}
          className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            theme === mode.value
              ? 'text-white'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {theme === mode.value && (
            <motion.span
              layoutId="theme-indicator"
              className="absolute inset-0 bg-blue-600 rounded-lg"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{mode.icon}</span>
          <span className="relative z-10 hidden sm:inline">{mode.label}</span>
        </motion.button>
      ))}
    </div>
  )
}
