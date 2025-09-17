import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import AlertCard from '../components/AlertCard'
import Table from '../components/Table'
import { Filter, Search, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const Alerts = () => {
  const { alerts, incidents, slos } = useApp()
  const [activeTab, setActiveTab] = useState('alerts')
  const [filterSeverity, setFilterSeverity] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Filter alerts
  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSeverity && matchesSearch
  })

  // Incident table columns
  const incidentColumns = [
    {
      header: 'Incident ID',
      accessor: 'incident_id',
      render: (value) => (
        <span className="font-mono text-sm text-blue-400">{value}</span>
      )
    },
    {
      header: 'Start Time',
      accessor: 'start_time',
      render: (value) => (
        <span className="text-sm text-dark-text">
          {new Date(value).toLocaleString()}
        </span>
      )
    },
    {
      header: 'Duration',
      accessor: 'duration',
      render: (value, row) => {
        const start = new Date(row.start_time)
        const end = new Date(row.end_time)
        const durationMinutes = Math.floor((end - start) / (1000 * 60))
        return (
          <span className="text-sm text-dark-text">
            {durationMinutes}m
          </span>
        )
      }
    },
    {
      header: 'Severity',
      accessor: 'severity',
      render: (value) => (
        <span className={`
          px-2 py-1 text-xs font-medium rounded-full
          ${value === 'high' ? 'bg-red-100 text-red-800' : ''}
          ${value === 'medium' ? 'bg-yellow-100 text-yellow-800' : ''}
          ${value === 'low' ? 'bg-green-100 text-green-800' : ''}
        `}>
          {value}
        </span>
      )
    },
    {
      header: 'Root Cause',
      accessor: 'root_cause',
      render: (value) => (
        <span className="text-sm text-dark-text max-w-xs truncate">
          {value}
        </span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (value, row) => (
        <div className="flex items-center space-x-1">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span className="text-sm text-green-500">Resolved</span>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Alerts & SLOs</h1>
          <p className="text-dark-muted mt-1">Proactive monitoring and incident management</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">Active Alerts</p>
              <p className="text-2xl font-bold text-dark-text">
                {alerts.filter(a => a.status === 'active').length}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">SLOs at Risk</p>
              <p className="text-2xl font-bold text-dark-text">
                {slos.filter(slo => slo.current_percentage < slo.target_percentage).length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-muted text-sm">Incidents Resolved</p>
              <p className="text-2xl font-bold text-dark-text">{incidents.length}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-dark-border">
        <nav className="-mb-px flex space-x-8">
          {['alerts', 'incidents', 'slos'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                py-2 px-1 border-b-2 font-medium text-sm capitalize transition-colors
                ${activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-dark-muted hover:text-dark-text hover:border-dark-muted'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Alerts Tab */}
      {activeTab === 'alerts' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-muted" />
                <input
                  type="text"
                  placeholder="Search alerts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-dark-muted" />
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="bg-dark-surface border border-dark-border rounded-lg px-3 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="warning">Warning</option>
                <option value="info">Info</option>
              </select>
            </div>
          </div>

          {/* Alerts List */}
          <div className="space-y-4">
            {filteredAlerts.map(alert => (
              <AlertCard key={alert.alert_id} alert={alert} />
            ))}
            {filteredAlerts.length === 0 && (
              <div className="bg-dark-surface border border-dark-border rounded-lg p-6 text-center">
                <p className="text-dark-muted">No alerts match your filters</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Incidents Tab */}
      {activeTab === 'incidents' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-dark-text mb-4">Recent Incidents</h3>
            <Table
              variant="data"
              columns={incidentColumns}
              data={incidents}
            />
          </div>
        </div>
      )}

      {/* SLOs Tab */}
      {activeTab === 'slos' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {slos.map(slo => (
              <div key={slo.slo_id} className="bg-dark-surface border border-dark-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-dark-text">{slo.name}</h3>
                  <span className={`text-lg font-bold ${
                    slo.current_percentage >= slo.target_percentage
                      ? 'text-green-500'
                      : 'text-red-500'
                  }`}>
                    {slo.current_percentage.toFixed(2)}%
                  </span>
                </div>
                
                <p className="text-dark-muted mb-4">{slo.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-muted">Current</span>
                    <span className="text-dark-text">{slo.current_percentage.toFixed(2)}%</span>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        slo.current_percentage >= slo.target_percentage
                          ? 'bg-green-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(slo.current_percentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-muted">Target: {slo.target_percentage}%</span>
                    <span className="text-dark-muted">Window: {slo.time_window}</span>
                  </div>
                </div>
                
                {slo.current_percentage < slo.target_percentage && (
                  <div className="mt-4 p-3 bg-red-500/10 border border-red-500 rounded-lg">
                    <p className="text-red-400 text-sm font-medium">⚠️ SLO at risk</p>
                    <p className="text-red-400 text-sm">
                      {(slo.target_percentage - slo.current_percentage).toFixed(2)}% below target
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Alerts