import { motion } from 'motion/react'

const settings = [
  { id: 1, label: 'Email Notifications', desc: 'Receive email updates about your activity', enabled: true },
  { id: 2, label: 'Two-Factor Auth', desc: 'Add an extra layer of security to your account', enabled: false },
  { id: 3, label: 'Analytics Tracking', desc: 'Help us improve with anonymous usage data', enabled: true },
  { id: 4, label: 'Auto-Save', desc: 'Automatically save changes as you work', enabled: true },
]

export default function Settings({ theme, setTheme }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Settings</h2>
        <motion.button
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.3 }}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Preferences
          </h3>
          {settings.map((s) => (
            <SettingToggle key={s.id} setting={s} />
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Appearance
          </h3>
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 space-y-3">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Theme Mode</p>
            <div className="flex gap-2">
              {[
                { value: 'light', label: 'Light', icon: '☀️' },
                { value: 'dark', label: 'Dark', icon: '🌙' },
                { value: 'system', label: 'System', icon: '💻' },
              ].map((mode) => (
                <motion.button
                  key={mode.value}
                  onClick={() => setTheme(mode.value)}
                  className={`flex-1 flex flex-col items-center gap-1 p-3 rounded-lg text-xs font-medium transition-colors ${
                    theme === mode.value
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 ring-2 ring-blue-500'
                      : 'bg-white dark:bg-gray-600 text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500'
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="text-lg">{mode.icon}</span>
                  {mode.label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function SettingToggle({ setting }) {
  return (
    <motion.div
      layout
      className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50"
      whileHover={{ x: 2 }}
    >
      <div>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{setting.label}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{setting.desc}</p>
      </div>
      <motion.button
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
          setting.enabled ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
        }`}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ x: setting.enabled ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow"
        />
      </motion.button>
    </motion.div>
  )
}
