import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const initialOrders = [
  { id: '#ORD-001', customer: 'Alice Johnson', product: 'Wireless Headphones', amount: 129.99, status: 'Delivered', date: '2024-06-15', items: 1 },
  { id: '#ORD-002', customer: 'Bob Smith', product: 'Smart Watch Pro', amount: 249.00, status: 'Processing', date: '2024-06-14', items: 2 },
  { id: '#ORD-003', customer: 'Carol Williams', product: 'Laptop Stand', amount: 49.99, status: 'Shipped', date: '2024-06-13', items: 1 },
  { id: '#ORD-004', customer: 'Dave Brown', product: 'Mechanical Keyboard', amount: 89.99, status: 'Pending', date: '2024-06-12', items: 1 },
  { id: '#ORD-005', customer: 'Eve Davis', product: 'USB-C Hub', amount: 34.99, status: 'Delivered', date: '2024-06-11', items: 3 },
  { id: '#ORD-006', customer: 'Frank Miller', product: 'Monitor 27" 4K', amount: 499.00, status: 'Cancelled', date: '2024-06-10', items: 1 },
  { id: '#ORD-007', customer: 'Grace Lee', product: 'Webcam HD', amount: 79.99, status: 'Processing', date: '2024-06-09', items: 1 },
  { id: '#ORD-008', customer: 'Henry Wilson', product: 'Desk Lamp', amount: 39.99, status: 'Shipped', date: '2024-06-08', items: 2 },
]

const statusColors = {
  Delivered: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
  Processing: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  Shipped: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  Pending: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
  Cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
}

const nextStatus = {
  Pending: 'Processing',
  Processing: 'Shipped',
  Shipped: 'Delivered',
  Delivered: 'Delivered',
  Cancelled: 'Cancelled',
}

export default function Orders() {
  const [orders, setOrders] = useState(initialOrders)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.amount, 0)

  const stats = [
    { label: 'Total Orders', value: orders.length, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'Revenue', value: `$${totalRevenue.toLocaleString()}`, color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Pending', value: orders.filter((o) => o.status === 'Pending').length, color: 'text-amber-600 dark:text-amber-400' },
    { label: 'Delivered', value: orders.filter((o) => o.status === 'Delivered').length, color: 'text-emerald-600 dark:text-emerald-400' },
  ]

  const filtered = orders.filter((o) => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'All' || o.status === filterStatus
    return matchSearch && matchStatus
  })

  const advanceStatus = (id) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: nextStatus[o.status] || o.status } : o
      )
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </motion.div>

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date', ''].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filtered.map((order) => (
                  <motion.tr
                    key={order.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                  >
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                      {order.id}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      {order.customer}
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {order.product}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                      ${order.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <motion.button
                        onClick={() => advanceStatus(order.id)}
                        className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors[order.status]}`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {order.status}
                      </motion.button>
                    </td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs whitespace-nowrap">
                      {order.date}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <motion.button
                        className="text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 p-1"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500 dark:text-gray-400">
          <span>{filtered.length} of {orders.length} orders</span>
        </div>
      </motion.div>
    </div>
  )
}
