import { useState } from 'react'
import { motion } from 'motion/react'

const monthlyData = [
  { month: 'Jan', revenue: 28500, users: 1200, orders: 340 },
  { month: 'Feb', revenue: 32000, users: 1350, orders: 380 },
  { month: 'Mar', revenue: 29800, users: 1280, orders: 360 },
  { month: 'Apr', revenue: 35800, users: 1500, orders: 420 },
  { month: 'May', revenue: 38500, users: 1680, orders: 450 },
  { month: 'Jun', revenue: 42000, users: 1850, orders: 490 },
]

const metrics = [
  { label: 'Page Views', value: '142,830', change: '+12.3%', positive: true },
  { label: 'Bounce Rate', value: '24.7%', change: '-2.1%', positive: true },
  { label: 'Avg. Session', value: '4m 32s', change: '+8.7%', positive: true },
  { label: 'Conversion', value: '3.24%', change: '+0.8%', positive: true },
]

export default function Analytics() {
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  const currentData = monthlyData.map((d) => ({
    month: d.month,
    value: selectedMetric === 'revenue' ? d.revenue : selectedMetric === 'users' ? d.users : d.orders,
  }))

  const maxValue = Math.max(...currentData.map((d) => d.value))

  const tabs = [
    { key: 'revenue', label: 'Revenue' },
    { key: 'users', label: 'Users' },
    { key: 'orders', label: 'Orders' },
  ]

  return (
    <div className="space-y-6">
      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">{m.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{m.value}</p>
            <span className={`text-xs font-semibold ${m.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {m.change}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Monthly Overview</h2>
          <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {tabs.map((tab) => (
              <motion.button
                key={tab.key}
                onClick={() => setSelectedMetric(tab.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  selectedMetric === tab.key
                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex items-end gap-3 h-48">
          {currentData.map((d, i) => (
            <motion.div
              key={d.month}
              className="flex-1 flex flex-col items-center gap-2"
            >
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.value / maxValue) * 100}%` }}
                transition={{ delay: i * 0.05, duration: 0.5, ease: 'easeOut' }}
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 dark:from-blue-600 dark:to-blue-500 rounded-t-lg"
                style={{ minHeight: 4 }}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">{d.month}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Top Pages</h3>
          <div className="space-y-3">
            {['/dashboard', '/analytics', '/users', '/orders', '/settings'].map((page, i) => (
              <div key={page} className="flex items-center justify-between text-sm">
                <span className="text-gray-700 dark:text-gray-300">{page}</span>
                <span className="text-gray-500 dark:text-gray-400">{[12450, 8760, 5430, 3210, 2100][i].toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Traffic Sources</h3>
          <div className="space-y-3">
            {[
              { source: 'Organic Search', pct: 42, color: 'bg-blue-500' },
              { source: 'Direct', pct: 28, color: 'bg-emerald-500' },
              { source: 'Social Media', pct: 18, color: 'bg-purple-500' },
              { source: 'Referral', pct: 8, color: 'bg-orange-500' },
              { source: 'Email', pct: 4, color: 'bg-rose-500' },
            ].map((item) => (
              <div key={item.source}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-300">{item.source}</span>
                  <span className="text-gray-500 dark:text-gray-400">{item.pct}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
