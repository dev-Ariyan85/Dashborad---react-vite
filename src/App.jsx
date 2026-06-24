import { useEffect, useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Navbar from './components/layout/Navbar'
import KPICards from './components/KPICards'
import DataTable from './components/DataTable'
import HoverButtons from './components/HoverButtons'
import StatusButton from './components/StatusButton'
import OptionsSelector from './components/OptionsSelector'
import Settings from './components/Settings'
import Users from './components/Users'
import Analytics from './components/Analytics'
import Orders from './components/Orders'
import Messages from './components/Messages'

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'system')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeNav, setActiveNav] = useState('Dashboard')

  useEffect(() => {
    const apply = (isDark) => {
      document.documentElement.classList.toggle('dark', isDark)
    }

    if (theme === 'dark') {
      apply(true)
    } else if (theme === 'light') {
      apply(false)
    } else {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      apply(mq.matches)
      const handler = (e) => apply(e.matches)
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    }

    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-hidden">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          theme={theme}
          setTheme={setTheme}
          title={activeNav}
        />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeNav === 'Dashboard' && (
            <>
              <KPICards />
              <DataTable />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <HoverButtons />
                <StatusButton />
                <OptionsSelector />
              </div>
              <Settings theme={theme} setTheme={setTheme} />
            </>
          )}

          {activeNav === 'Analytics' && <Analytics />}

          {activeNav === 'Users' && <Users />}

          {activeNav === 'Orders' && <Orders />}

          {activeNav === 'Messages' && <Messages />}

          {activeNav === 'Settings' && (
            <Settings theme={theme} setTheme={setTheme} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
