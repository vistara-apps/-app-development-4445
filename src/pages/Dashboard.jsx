import React from 'react'
import { useApp } from '../context/AppContext'
import Chart from '../components/Chart'
import AlertCard from '../components/AlertCard'
import CostSummary from '../components/CostSummary'
import { Activity, Shield, AlertTriangle, DollarSign, TrendingUp, Zap } from 'lucide-react'

const Dashboard = () => {
  const { alerts, metrics, costs, slos } = useApp()

  // Calculate summary stats
  const activeAlerts = alerts.filter(alert => alert.status === 'active')
  const criticalAlerts = activeAlerts.filter(alert => alert.severity === 'critical')
  const currentMonthCost = costs.reduce((sum, cost) => sum + cost.daily_cost, 0)
  const avgSloHealth = slos.reduce((sum, slo) => sum + slo.current_percentage, 0) / slos.length

  // Prepare chart data
  const metricsChartData = metrics.slice(-24).map(metric => ({
    timestamp: metric.timestamp,
    cpu_usage: metric.cpu_usage,
    memory_usage: metric.memory_usage,
    response_time: metric.response_time
  }))

  const costChartData = costs.slice(-30).map(cost => ({
    timestamp: cost.timestamp,
    daily_cost: cost.daily_cost
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Operations Dashboard</h1>
          <p className="text-dark-muted mt-1">Monitor, predict, and optimize your infrastructure</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">Active Alerts</p>
              <p className="text-2xl font-bold text-dark-text">{activeAlerts.length}</p>
              <p className="text-red-500 text-sm">{criticalAlerts.length} critical</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">SLO Health</p>
              <p className="text-2xl font-bold text-dark-text">{avgSloHealth.toFixed(1)}%</p>
              <p className="text-green-500 text-sm">All targets met</p>
            </div>
            <Shield className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">Monthly Cost</p>
              <p className="text-2xl font-bold text-dark-text">${currentMonthCost.toFixed(0)}</p>
              <p className="text-yellow-500 text-sm">+12% vs last month</p>
            </div>
            <DollarSign className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">System Health</p>
              <p className="text-2xl font-bold text-dark-text">98.7%</p>
              <p className="text-green-500 text-sm">Excellent</p>
            </div>
            <Activity className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Metrics */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">System Performance (24h)</h3>
          <Chart
            variant="line"
            data={metricsChartData}
            dataKey="cpu_usage"
            color="#10b981"
            height={250}
          />
        </div>

        {/* Cost Trend */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Daily Costs (30d)</h3>
          <Chart
            variant="area"
            data={costChartData}
            dataKey="daily_cost"
            color="#f59e0b"
            height={250}
          />
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-dark-text mb-4">Recent Alerts</h3>
          <div className="space-y-4">
            {activeAlerts.slice(0, 3).map(alert => (
              <AlertCard key={alert.alert_id} alert={alert} />
            ))}
            {activeAlerts.length === 0 && (
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6 text-center">
                <Zap className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-dark-muted">No active alerts - system running smoothly!</p>
              </div>
            )}
          </div>
        </div>

        {/* SLO Status */}
        <div>
          <h3 className="text-lg font-semibold text-dark-text mb-4">SLO Status</h3>
          <div className="space-y-4">
            {slos.map(slo => (
              <div key={slo.slo_id} className="bg-dark-surface border border-dark-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-dark-text">{slo.name}</h4>
                  <span className={`text-sm font-medium ${
                    slo.current_percentage >= slo.target_percentage
                      ? 'text-green-500'
                      : 'text-red-500'
                  }`}>
                    {slo.current_percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      slo.current_percentage >= slo.target_percentage
                        ? 'bg-green-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min(slo.current_percentage, 100)}%` }}
                  />
                </div>
                <p className="text-sm text-dark-muted mt-2">
                  Target: {slo.target_percentage}% over {slo.time_window}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard