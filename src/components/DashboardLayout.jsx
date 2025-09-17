import React from 'react'
import { 
  BarChart3, 
  AlertTriangle, 
  DollarSign, 
  Settings, 
  Activity,
  Shield,
  Zap,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'

const DashboardLayout = ({ children, activeTab, setActiveTab }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'alerts', name: 'Alerts & SLOs', icon: AlertTriangle },
    { id: 'costs', name: 'Cost Optimization', icon: DollarSign },
    { id: 'integrations', name: 'Integrations', icon: Settings },
  ]

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-dark-surface border-r border-dark-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-dark-border">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-dark-text">ProactiveOpsAI</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-dark-muted hover:text-dark-text"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="mt-6 px-3">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  setSidebarOpen(false)
                }}
                className={`
                  w-full flex items-center px-3 py-2 mt-1 text-sm font-medium rounded-md transition-colors
                  ${activeTab === item.id
                    ? 'bg-primary text-white'
                    : 'text-dark-muted hover:text-dark-text hover:bg-dark-border'
                  }
                `}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </button>
            )
          })}
        </nav>

        {/* Tagline */}
        <div className="absolute bottom-6 px-6">
          <div className="text-xs text-dark-muted">
            <div className="flex items-center space-x-1 mb-1">
              <Shield className="w-3 h-3" />
              <span>Prevent Incidents</span>
            </div>
            <div className="flex items-center space-x-1 mb-1">
              <DollarSign className="w-3 h-3" />
              <span>Optimize Costs</span>
            </div>
            <div className="flex items-center space-x-1">
              <Activity className="w-3 h-3" />
              <span>Secure Your Ops</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-dark-surface border-b border-dark-border flex items-center justify-between px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-dark-muted hover:text-dark-text"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-dark-muted">All systems operational</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout