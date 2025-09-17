export const generateMockData = () => {
  const currentTime = new Date()
  
  // Generate SLOs
  const slos = [
    {
      slo_id: 'slo_1',
      name: 'API Response Time',
      description: '99.9% of API requests respond within 200ms',
      target_percentage: 99.9,
      time_window: '30d',
      current_percentage: 99.7
    },
    {
      slo_id: 'slo_2',
      name: 'Service Availability',
      description: '99.95% uptime for core services',
      target_percentage: 99.95,
      time_window: '30d',
      current_percentage: 99.98
    },
    {
      slo_id: 'slo_3',
      name: 'Error Rate',
      description: 'Less than 0.1% error rate',
      target_percentage: 99.9,
      time_window: '30d',
      current_percentage: 99.85
    }
  ]

  // Generate Alerts
  const alerts = [
    {
      alert_id: 'alert_1',
      timestamp: new Date(currentTime - 5 * 60000),
      severity: 'critical',
      status: 'active',
      triggered_by: 'cpu_usage_spike',
      affected_slo_id: 'slo_1',
      title: 'CPU Usage Spike Detected',
      description: 'CPU usage exceeded 85% for the last 5 minutes on prod-web-01',
      predicted_impact: 'High likelihood of SLO breach within 15 minutes'
    },
    {
      alert_id: 'alert_2',
      timestamp: new Date(currentTime - 15 * 60000),
      severity: 'warning',
      status: 'active',
      triggered_by: 'memory_leak_detected',
      affected_slo_id: 'slo_2',
      title: 'Memory Leak Pattern Detected',
      description: 'Gradual memory increase detected in microservice-auth',
      predicted_impact: 'Potential service restart needed within 2 hours'
    },
    {
      alert_id: 'alert_3',
      timestamp: new Date(currentTime - 30 * 60000),
      severity: 'info',
      status: 'resolved',
      triggered_by: 'anomalous_traffic',
      affected_slo_id: 'slo_3',
      title: 'Traffic Anomaly Resolved',
      description: 'Unusual traffic pattern detected and automatically mitigated',
      predicted_impact: 'No impact - auto-scaling triggered'
    }
  ]

  // Generate Incidents
  const incidents = [
    {
      incident_id: 'inc_1',
      start_time: new Date(currentTime - 2 * 60 * 60000),
      end_time: new Date(currentTime - 1 * 60 * 60000),
      resolution: 'Database connection pool increased',
      root_cause: 'Connection pool exhaustion due to increased traffic',
      severity: 'high',
      affected_services: ['user-service', 'auth-service']
    },
    {
      incident_id: 'inc_2',
      start_time: new Date(currentTime - 24 * 60 * 60000),
      end_time: new Date(currentTime - 23 * 60 * 60000),
      resolution: 'Load balancer configuration updated',
      root_cause: 'Misconfigured health check causing false positives',
      severity: 'medium',
      affected_services: ['api-gateway']
    }
  ]

  // Generate Metrics (time series data)
  const metrics = []
  for (let i = 23; i >= 0; i--) {
    metrics.push({
      timestamp: new Date(currentTime - i * 60 * 60000),
      cpu_usage: 45 + Math.random() * 40 + (i < 5 ? Math.random() * 30 : 0),
      memory_usage: 60 + Math.random() * 25,
      response_time: 120 + Math.random() * 80 + (i < 5 ? Math.random() * 100 : 0),
      error_rate: Math.random() * 2 + (i < 5 ? Math.random() * 3 : 0),
      requests_per_minute: 1000 + Math.random() * 500
    })
  }

  // Generate Cost Data
  const costs = []
  for (let i = 29; i >= 0; i--) {
    costs.push({
      timestamp: new Date(currentTime - i * 24 * 60 * 60000),
      service_name: 'Total',
      daily_cost: 450 + Math.random() * 200 + (i < 7 ? Math.random() * 300 : 0),
      compute_cost: 200 + Math.random() * 100,
      storage_cost: 150 + Math.random() * 50,
      network_cost: 100 + Math.random() * 50
    })
  }

  // Generate Recommendations
  const recommendations = [
    {
      recommendation_id: 'rec_1',
      description: 'Right-size EC2 instance i-0123456789 from m5.2xlarge to m5.xlarge',
      potential_savings: 156.50,
      type: 'cost_optimization',
      status: 'pending',
      confidence: 0.92,
      impact: 'No performance impact expected'
    },
    {
      recommendation_id: 'rec_2',
      description: 'Implement auto-scaling for ECS cluster prod-web',
      potential_savings: 234.75,
      type: 'cost_optimization',
      status: 'pending',
      confidence: 0.87,
      impact: 'Improved resource utilization'
    },
    {
      recommendation_id: 'rec_3',
      description: 'Archive unused EBS snapshots older than 30 days',
      potential_savings: 89.25,
      type: 'cost_optimization',
      status: 'pending',
      confidence: 0.95,
      impact: 'No operational impact'
    }
  ]

  // Generate Integrations
  const integrations = [
    {
      integration_id: 'int_1',
      type: 'observability',
      name: 'Datadog',
      status: 'connected',
      last_sync: new Date(currentTime - 5 * 60000),
      metrics_collected: 1247
    },
    {
      integration_id: 'int_2',
      type: 'cloud_provider',
      name: 'AWS Cost Explorer',
      status: 'connected',
      last_sync: new Date(currentTime - 60 * 60000),
      metrics_collected: 89
    },
    {
      integration_id: 'int_3',
      type: 'cicd',
      name: 'GitHub Actions',
      status: 'disconnected',
      last_sync: null,
      metrics_collected: 0
    }
  ]

  return {
    alerts,
    incidents,
    metrics,
    costs,
    recommendations,
    integrations,
    slos
  }
}