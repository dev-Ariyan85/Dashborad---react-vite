import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const options = [
  { value: 'daily', label: 'Daily Report', desc: 'Summary of last 24 hours', icon: '📊' },
  { value: 'weekly', label: 'Weekly Report', desc: 'Overview of last 7 days', icon: '📈' },
  { value: 'monthly', label: 'Monthly Report', desc: 'Full month analytics', icon: '📋' },
  { value: 'custom', label: 'Custom Range', desc: 'Pick your own date range', icon: '📅' },
]

export default function OptionsSelector() {
  const [selected, setSelected] = useState('weekly')
  const [open, setOpen] = useState(false)

  const current = options.find((o) => o.value === selected)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
    >
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Options Selector
      </h2>

      <div className="relative">
        <motion.button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 text-left"
          whileHover={{ scale: 1.01, borderColor: '#3b82f6' }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-xl">{current.icon}</span>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900 dark:text-white">{current.label}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{current.desc}</p>
          </div>
          <motion.svg
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </motion.svg>
        </motion.button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="absolute z-20 mt-2 w-full bg-white dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-xl overflow-hidden"
            >
              {options.map((opt) => (
                <motion.button
                  key={opt.value}
                  onClick={() => {
                    setSelected(opt.value)
                    setOpen(false)
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    selected === opt.value
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                  whileHover={{
                    x: 4,
                    backgroundColor:
                      selected === opt.value
                        ? undefined
                        : 'rgba(59,130,246,0.05)',
                  }}
                >
                  <span className="text-xl">{opt.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{opt.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{opt.desc}</p>
                  </div>
                  {selected === opt.value && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-blue-600"
                    >
                      ✓
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">
        Hover over options to see slide effect. Select an option to see it highlighted.
      </p>
    </motion.div>
  )
}
