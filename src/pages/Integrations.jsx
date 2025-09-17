import React from 'react'
import { useApp } from '../context/AppContext'
import { 
  CheckCircle, 
  XCircle, 
  Settings, 
  Plus,
  Cloud,
  Activity,
  GitBranch,
  Bell
} from 'lucide-react'

const Integrations = () => {
  const { integrations, updateIntegration } = useApp()

  const integrationTypes = {
    observability: {
      icon: Activity,
      title: 'Observability Tools',
      description: 'Monitor metrics, logs, and traces'
    },
    cloud_provider: {
      icon: Cloud,
      title: 'Cloud Providers',
      description: 'Access cost and usage data'
    },
    cicd: {
      icon: GitBranch,
      title: 'CI/CD Platforms',
      description: 'Deploy and track changes'
    },
    alerting: {
      icon: Bell,
      title: 'Alerting Systems',
      description: 'Send notifications and tickets'
    }
  }

  const availableIntegrations = [
    { type: 'observability', name: 'Prometheus', status: 'available' },
    { type: 'observability', name: 'New Relic', status: 'available' },
    { type: 'cloud_provider', name: 'Google Cloud', status: 'available' },
    { type: 'cloud_provider', name: 'Azure', status: 'available' },
    { type: 'cicd', name: 'GitLab CI', status: 'available' },
    { type: 'cicd', name: 'Jenkins', status: 'available' },
    { type: 'alerting', name: 'PagerDuty', status: 'available' },
    { type: 'alerting', name: 'Slack', status: 'available' }
  ]

  const handleConnect = (integrationId) => {
    updateIntegration(integrationId, {
      status: 'connected',
      last_sync: new Date(),
      metrics_collected: Math.floor(Math.random() * 1000) + 100
    })
  }

  const handleDisconnect = (integrationId) => {
    updateIntegration(integrationId, {
      status: 'disconnected',
      last_sync: null,
      metrics_collected: 0
    })
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'disconnected':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Settings className="w-5 h-5 text-gray-500" />
    }
  }

  const formatLastSync = (timestamp) => {
    if (!timestamp) return 'Never'
    const now = new Date()
    const syncTime = new Date(timestamp)
    const diffMinutes = Math.floor((now - syncTime) / (1000 * 60))
    
    if (diffMinutes < 60) {
      return `${diffMinutes}m ago`
    }
    const diffHours = Math.floor(diffMinutes / 60)
    return `${diffHours}h ago`
  }

  // Group integrations by type
  const groupedIntegrations = integrations.reduce((acc, integration) => {
    if (!acc[integration.type]) {
      acc[integration.type] = []
    }
    acc[integration.type].push(integration)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Integrations</h1>
          <p className="text-dark-muted mt-1">Connect your tools and services</p>
        </div>
      </div>

      {/* Integration Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        {Object.entries(integrationTypes).map(([type, config]) => {
          const typeIntegrations = groupedIntegrations[type] || []
          const connectedCount = typeIntegrations.filter(i => i.status === 'connected').length
          const Icon = config.icon

          return (
            <div key={type} className="bg-dark-surface border border-dark-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <Icon className="w-8 h-8 text-primary" />
                <span className="text-2xl font-bold text-dark-text">
                  {connectedCount}/{typeIntegrations.length}
                </span>
              </div>
              <h3 className="font-semibold text-dark-text">{config.title}</h3>
              <p className="text-sm text-dark-muted mt-1">{config.description}</p>
            </div>
          )
        })}
      </div>

      {/* Connected Integrations */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-dark-text">Connected Integrations</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {integrations.map(integration => {
            const typeConfig = integrationTypes[integration.type]
            const Icon = typeConfig?.icon || Settings

            return (
              <div
                key={integration.integration_id}
                className="bg-dark-surface border border-dark-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark-text">{integration.name}</h3>
                      <p className="text-sm text-dark-muted capitalize">
                        {integration.type.replace('_', ' ')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(integration.status)}
                    <span className={`text-sm font-medium capitalize ${
                      integration.status === 'connected' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {integration.status}
                    </span>
                  </div>
                </div>

                {integration.status === 'connected' && (
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-muted">Last Sync:</span>
                      <span className="text-dark-text">
                        {formatLastSync(integration.last_sync)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-dark-muted">Metrics Collected:</span>
                      <span className="text-dark-text">
                        {integration.metrics_collected?.toLocaleString() || 0}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex space-x-2">
                  {integration.status === 'connected' ? (
                    <>
                      <button
                        onClick={() => handleDisconnect(integration.integration_id)}
                        className="flex-1 px-4 py-2 text-sm border border-red-500 text-red-500 rounded-lg hover:bg-red-500/10 transition-colors"
                      >
                        Disconnect
                      </button>
                      <button className="px-4 py-2 text-sm bg-dark-border text-dark-text rounded-lg hover:bg-dark-border/80 transition-colors">
                        Configure
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleConnect(integration.integration_id)}
                      className="flex-1 px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
                    >
                      Connect
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Available Integrations */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-dark-text">Available Integrations</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {availableIntegrations.map((integration, index) => {
            const typeConfig = integrationTypes[integration.type]
            const Icon = typeConfig?.icon || Settings

            return (
              <div
                key={index}
                className="bg-dark-surface border border-dark-border rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-dark-text">{integration.name}</h3>
                    <p className="text-xs text-dark-muted capitalize">
                      {integration.type.replace('_', ' ')}
                    </p>
                  </div>
                </div>
                
                <button className="w-full flex items-center justify-center space-x-2 px-3 py-2 text-sm border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Integrations