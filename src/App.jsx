import React, { useState } from 'react'
import DashboardLayout from './components/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Alerts from './pages/Alerts'
import Costs from './pages/Costs'
import Integrations from './pages/Integrations'
import { AppProvider } from './context/AppContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'alerts':
        return <Alerts />
      case 'costs':
        return <Costs />
      case 'integrations':
        return <Integrations />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-bg text-dark-text">
        <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
          {renderPage()}
        </DashboardLayout>
      </div>
    </AppProvider>
  )
}

export default App