import React from 'react'
import { AlertTriangle, Clock, Target, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

const AlertCard = ({ alert, variant = 'default' }) => {
  const { dismissAlert } = useApp()

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'border-red-500 bg-red-500/10'
      case 'warning':
        return 'border-yellow-500 bg-yellow-500/10'
      case 'info':
        return 'border-blue-500 bg-blue-500/10'
      default:
        return 'border-gray-500 bg-gray-500/10'
    }
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      default:
        return <AlertTriangle className="w-5 h-5 text-blue-500" />
    }
  }

  const formatTime = (timestamp) => {
    const now = new Date()
    const alertTime = new Date(timestamp)
    const diffMinutes = Math.floor((now - alertTime) / (1000 * 60))
    
    if (diffMinutes < 60) {
      return `${diffMinutes}m ago`
    }
    const diffHours = Math.floor(diffMinutes / 60)
    return `${diffHours}h ago`
  }

  return (
    <div className={`
      border rounded-lg p-4 transition-all duration-200 hover:shadow-lg
      ${getSeverityColor(alert.severity)}
      ${alert.status === 'resolved' ? 'opacity-60' : ''}
    `}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {getSeverityIcon(alert.severity)}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-sm font-semibold text-dark-text">{alert.title}</h3>
              <span className={`
                px-2 py-1 text-xs font-medium rounded-full
                ${alert.severity === 'critical' ? 'bg-red-100 text-red-800' : ''}
                ${alert.severity === 'warning' ? 'bg-yellow-100 text-yellow-800' : ''}
                ${alert.severity === 'info' ? 'bg-blue-100 text-blue-800' : ''}
              `}>
                {alert.severity}
              </span>
            </div>
            
            <p className="text-sm text-dark-muted mb-2">{alert.description}</p>
            
            {alert.predicted_impact && (
              <div className="mb-3 p-2 bg-dark-border rounded text-xs text-dark-text">
                <strong>Predicted Impact:</strong> {alert.predicted_impact}
              </div>
            )}
            
            <div className="flex items-center space-x-4 text-xs text-dark-muted">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{formatTime(alert.timestamp)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Target className="w-3 h-3" />
                <span>SLO Impact</span>
              </div>
            </div>
          </div>
        </div>
        
        {alert.status === 'active' && (
          <button
            onClick={() => dismissAlert(alert.alert_id)}
            className="text-dark-muted hover:text-dark-text transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default AlertCard