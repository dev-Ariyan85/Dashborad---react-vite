import { motion } from 'motion/react'

const buttons = [
  { label: 'Primary', className: 'bg-blue-600 text-white hover:shadow-blue-500/30' },
  { label: 'Success', className: 'bg-emerald-600 text-white hover:shadow-emerald-500/30' },
  { label: 'Warning', className: 'bg-amber-500 text-white hover:shadow-amber-500/30' },
  { label: 'Danger', className: 'bg-red-600 text-white hover:shadow-red-500/30' },
  { label: 'Ghost', className: 'bg-transparent text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-gray-400' },
  { label: 'Outline', className: 'bg-transparent text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-400' },
]

export default function HoverButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
    >
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Hover Animated Buttons
      </h2>
      <div className="flex flex-wrap gap-3">
        {buttons.map((btn, i) => (
          <motion.button
            key={btn.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm cursor-pointer ${btn.className}`}
            whileHover={{
              scale: 1.08,
              boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
              transition: { type: 'spring', stiffness: 400, damping: 10 },
            }}
            whileTap={{ scale: 0.95 }}
          >
            {btn.label}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">
        Hover over buttons to see spring animations powered by Motion.dev
      </p>
    </motion.div>
  )
}
