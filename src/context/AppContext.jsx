import React, { createContext, useContext, useState, useEffect } from 'react'
import { generateMockData } from '../services/mockData'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([])
  const [incidents, setIncidents] = useState([])
  const [metrics, setMetrics] = useState([])
  const [costs, setCosts] = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [integrations, setIntegrations] = useState([])
  const [slos, setSlos] = useState([])

  useEffect(() => {
    const mockData = generateMockData()
    setAlerts(mockData.alerts)
    setIncidents(mockData.incidents)
    setMetrics(mockData.metrics)
    setCosts(mockData.costs)
    setRecommendations(mockData.recommendations)
    setIntegrations(mockData.integrations)
    setSlos(mockData.slos)
  }, [])

  const dismissAlert = (alertId) => {
    setAlerts(alerts.filter(alert => alert.alert_id !== alertId))
  }

  const implementRecommendation = (recommendationId) => {
    setRecommendations(recommendations.map(rec => 
      rec.recommendation_id === recommendationId 
        ? { ...rec, status: 'implemented' }
        : rec
    ))
  }

  const updateIntegration = (integrationId, updates) => {
    setIntegrations(integrations.map(integration =>
      integration.integration_id === integrationId
        ? { ...integration, ...updates }
        : integration
    ))
  }

  return (
    <AppContext.Provider value={{
      alerts,
      incidents,
      metrics,
      costs,
      recommendations,
      integrations,
      slos,
      dismissAlert,
      implementRecommendation,
      updateIntegration
    }}>
      {children}
    </AppContext.Provider>
  )
}