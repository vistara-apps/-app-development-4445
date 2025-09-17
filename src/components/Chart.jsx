import React from 'react'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'

const Chart = ({ 
  variant = 'line', 
  data = [], 
  dataKey, 
  color = '#10b981', 
  height = 300,
  showGrid = true,
  showTooltip = true 
}) => {
  const formatTooltip = (value, name) => {
    if (name === 'timestamp') return null
    
    // Format different types of values
    if (name?.includes('cost') || name?.includes('savings')) {
      return [`$${value?.toFixed(2)}`, name]
    }
    if (name?.includes('percentage') || name?.includes('rate')) {
      return [`${value?.toFixed(1)}%`, name]
    }
    if (name?.includes('time')) {
      return [`${value?.toFixed(0)}ms`, name]
    }
    return [value?.toFixed(1), name]
  }

  const formatXAxisLabel = (tickItem) => {
    if (tickItem instanceof Date || typeof tickItem === 'string') {
      const date = new Date(tickItem)
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
    return tickItem
  }

  const commonProps = {
    data,
    height,
    margin: { top: 5, right: 30, left: 20, bottom: 5 }
  }

  const renderChart = () => {
    switch (variant) {
      case 'area':
        return (
          <AreaChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#374151" />}
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatXAxisLabel}
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis stroke="#9CA3AF" fontSize={12} />
            {showTooltip && (
              <Tooltip 
                formatter={formatTooltip}
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '0.5rem'
                }}
                labelStyle={{ color: '#D1D5DB' }}
              />
            )}
            <Area 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              fill={color}
              fillOpacity={0.3}
            />
          </AreaChart>
        )
      
      case 'bar':
        return (
          <BarChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#374151" />}
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatXAxisLabel}
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis stroke="#9CA3AF" fontSize={12} />
            {showTooltip && (
              <Tooltip 
                formatter={formatTooltip}
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '0.5rem'
                }}
                labelStyle={{ color: '#D1D5DB' }}
              />
            )}
            <Bar dataKey={dataKey} fill={color} />
          </BarChart>
        )
      
      default: // line
        return (
          <LineChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#374151" />}
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatXAxisLabel}
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis stroke="#9CA3AF" fontSize={12} />
            {showTooltip && (
              <Tooltip 
                formatter={formatTooltip}
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '0.5rem'
                }}
                labelStyle={{ color: '#D1D5DB' }}
              />
            )}
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        )
    }
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      {renderChart()}
    </ResponsiveContainer>
  )
}

export default Chart