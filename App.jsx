import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Activity, 
  Package, 
  Star,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Bell,
  BarChart3,
  Zap,
  Shield,
  Target
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './App.css'

// Mock data for the dashboard
const generateChartData = () => {
  const data = []
  const baseValue = 50000
  for (let i = 0; i < 24; i++) {
    data.push({
      time: `${String(i).padStart(2, '0')}:00`,
      value: baseValue + Math.random() * 20000 - 10000
    })
  }
  return data
}

const chartData = generateChartData()

function App() {
  const [currentView, setCurrentView] = useState('executive')
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedMetric, setSelectedMetric] = useState('Revenue')

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const executiveMetrics = [
    {
      title: 'Revenue',
      value: '$40.9K',
      change: 0.9,
      icon: DollarSign,
      trend: 'up'
    },
    {
      title: 'User Engagement',
      value: '82.6%',
      change: 0.1,
      icon: Users,
      trend: 'down'
    },
    {
      title: 'System Performance',
      value: '93.4%',
      change: 1.8,
      icon: Activity,
      trend: 'up'
    },
    {
      title: 'Inventory Levels',
      value: '946',
      change: 0.6,
      icon: Package,
      trend: 'down'
    },
    {
      title: 'Quality Score',
      value: '130.1/100',
      change: 41.1,
      icon: Star,
      trend: 'up'
    }
  ]

  const operationalMetrics = [
    {
      title: 'Revenue',
      value: '$40.5K',
      change: -0.2,
      icon: DollarSign,
      trend: 'down'
    },
    {
      title: 'User Engagement',
      value: '84.7%',
      change: 4.4,
      icon: Users,
      trend: 'up'
    },
    {
      title: 'System Performance',
      value: '94.2%',
      change: 4.6,
      icon: Activity,
      trend: 'up'
    },
    {
      title: 'Inventory Levels',
      value: '859',
      change: -13.2,
      icon: Package,
      trend: 'down'
    },
    {
      title: 'Quality Score',
      value: '92.0/100',
      change: -0.6,
      icon: Star,
      trend: 'down'
    }
  ]

  const insights = [
    {
      priority: 1,
      confidence: 92,
      title: 'Optimize Inventory Reordering',
      description: 'AI analysis suggests current inventory levels will reach critical thresholds within 3 days.',
      color: 'bg-red-500'
    },
    {
      priority: 2,
      confidence: 87,
      title: 'Scale System Resources',
      description: 'Performance metrics indicate 15% degradation during peak hours.',
      color: 'bg-yellow-500'
    },
    {
      priority: 3,
      confidence: 79,
      title: 'Data Quality Enhancement',
      description: 'Detected increasing rate of missing values in customer data streams.',
      color: 'bg-green-500'
    }
  ]

  const currentMetrics = currentView === 'executive' ? executiveMetrics : operationalMetrics

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
      {/* Header */}
      <header className="border-b border-blue-700/50 bg-blue-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-8 w-8 text-orange-400" />
                <div>
                  <h1 className="text-xl font-bold">Sydney Analytics Hub</h1>
                  <p className="text-sm text-blue-300">Intelligent Harbor-to-Harbor Intelligence</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-green-400" />
                <span className="text-sm">Autonomous Mode Active</span>
                <Badge variant="secondary" className="bg-green-500 text-white">1</Badge>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Live Harbor Data</span>
              </div>
              
              <Button variant="ghost" size="icon">
                <Bell className="h-4 w-4" />
              </Button>
              
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* View Switcher */}
        <div className="mb-8">
          <div className="flex space-x-2">
            <Button
              onClick={() => setCurrentView('executive')}
              variant={currentView === 'executive' ? 'default' : 'outline'}
              className={currentView === 'executive' ? 'bg-orange-500 hover:bg-orange-600' : 'border-blue-600 text-blue-300 hover:bg-blue-800'}
            >
              Executive View
            </Button>
            <Button
              onClick={() => setCurrentView('operational')}
              variant={currentView === 'operational' ? 'default' : 'outline'}
              className={currentView === 'operational' ? 'bg-orange-500 hover:bg-orange-600' : 'border-blue-600 text-blue-300 hover:bg-blue-800'}
            >
              Operational View
            </Button>
          </div>
        </div>

        {/* Harbor Metrics */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Sydney Harbor Metrics</h2>
            <p className="text-blue-300">Harbor Update: {formatTime(currentTime)} AM</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {currentMetrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <Card key={index} className="bg-blue-800/50 border-blue-700 hover:bg-blue-800/70 transition-colors cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="h-6 w-6 text-blue-300" />
                      <div className="flex items-center space-x-1">
                        {metric.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-400" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-400" />
                        )}
                        <span className={`text-sm ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                          {Math.abs(metric.change)}%
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-2xl font-bold">{metric.value}</p>
                      <p className="text-sm text-blue-300">{metric.title}</p>
                      <p className="text-xs text-blue-400">Click for details →</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Charts and Trends */}
        <section className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart */}
            <Card className="lg:col-span-2 bg-blue-800/50 border-blue-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-orange-400" />
                    <span>Sydney AI Harbor Trends</span>
                  </CardTitle>
                  {currentView === 'operational' && (
                    <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                      <SelectTrigger className="w-40 bg-blue-700 border-blue-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Revenue">Revenue</SelectItem>
                        <SelectItem value="User Engagement">User Engagement</SelectItem>
                        <SelectItem value="System Performance">System Performance</SelectItem>
                        <SelectItem value="Inventory Levels">Inventory Levels</SelectItem>
                        <SelectItem value="Quality Score">Quality Score</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="time" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1E3A8A', 
                          border: '1px solid #3B82F6',
                          borderRadius: '8px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#F97316" 
                        strokeWidth={2}
                        dot={{ fill: '#F97316', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Trend Info */}
            <div className="space-y-6">
              <Card className="bg-blue-800/50 border-blue-700">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    <span className="font-semibold">Harbor Trend</span>
                  </div>
                  <p className="text-2xl font-bold text-green-400">Upward</p>
                  <p className="text-sm text-blue-300">Sydney harbor analysis</p>
                </CardContent>
              </Card>

              <Card className="bg-blue-800/50 border-blue-700">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="h-5 w-5 text-orange-400" />
                    <span className="font-semibold">AI Confidence</span>
                  </div>
                  <p className="text-2xl font-bold text-orange-400">87%</p>
                  <p className="text-sm text-blue-300">Opera House ML</p>
                </CardContent>
              </Card>

              <Card className="bg-blue-800/50 border-blue-700">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="h-5 w-5 text-yellow-400" />
                    <span className="font-semibold">Bridge Risk</span>
                  </div>
                  <p className="text-2xl font-bold text-green-400">Low</p>
                  <p className="text-sm text-blue-300">Harbor Bridge analysis</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Anomaly Detection */}
        <section className="mb-8">
          <Card className="bg-blue-800/50 border-blue-700">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-yellow-400" />
                <span>Anomaly Detection</span>
                <div className="flex space-x-4 ml-auto">
                  <Badge variant="outline" className="border-red-500 text-red-400">● 0 Critical</Badge>
                  <Badge variant="outline" className="border-yellow-500 text-yellow-400">● 0 Medium</Badge>
                  <Badge variant="outline" className="border-green-500 text-green-400">● 0 Low</Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <AlertTriangle className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                <p className="text-lg font-semibold text-gray-400">No anomalies detected</p>
                <p className="text-sm text-gray-500">System is operating normally</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* AI Insights */}
        <section className="mb-8">
          <Card className="bg-blue-800/50 border-blue-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-orange-400" />
                  <span>Sydney AI Insights</span>
                </CardTitle>
                <p className="text-blue-300">Harbor Update {formatTime(currentTime)} AM</p>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {insights.map((insight, index) => (
                <div key={index} className="border border-blue-700 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${insight.color}`}></div>
                      <span className="font-semibold">Priority {insight.priority}</span>
                    </div>
                    <Badge variant="outline" className="border-orange-500 text-orange-400">
                      {insight.confidence}% confidence
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{insight.title}</h3>
                  <p className="text-blue-300 mb-4">{insight.description}</p>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="border-blue-600 text-blue-300 hover:bg-blue-800">
                      View Details
                    </Button>
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                      Execute
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Quick Actions and Data Quality */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card className="bg-blue-800/50 border-blue-700">
            <CardHeader>
              <CardTitle>Sydney Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button className="bg-blue-700 hover:bg-blue-600 h-16">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Optimize Harbor</span>
                  </div>
                </Button>
                <Button variant="outline" className="border-blue-600 text-blue-300 hover:bg-blue-800 h-16">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Schedule Analysis</span>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Data Quality */}
          <Card className="bg-blue-800/50 border-blue-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-green-400" />
                  <span>Harbor Data Quality</span>
                </CardTitle>
                <div className="text-right">
                  <p className="text-2xl font-bold text-orange-400">70%</p>
                  <p className="text-sm text-blue-300">Sydney Score</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Harbor Data Quality</span>
                    <span>70/100</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-red-400">{currentView === 'executive' ? '1' : '4'}</p>
                    <p className="text-sm text-blue-300">Critical</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-yellow-400">{currentView === 'executive' ? '1' : '9'}</p>
                    <p className="text-sm text-blue-300">Warnings</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-400">0</p>
                    <p className="text-sm text-blue-300">Resolved</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="border border-blue-700 rounded p-3">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-sm font-semibold">Customer email field missing in 12% of records</span>
                    </div>
                    <p className="text-xs text-blue-400 mb-2">8/4/2025, 2:21:22 AM</p>
                    <p className="text-xs text-blue-300 mb-2"><strong>Fix:</strong> Implement data validation at point of entry</p>
                    <Button size="sm" variant="outline" className="border-green-500 text-green-400 hover:bg-green-900">
                      Mark as Resolved
                    </Button>
                  </div>

                  <div className="border border-blue-700 rounded p-3">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <span className="text-sm font-semibold">Duplicate transaction IDs detected in payment system</span>
                    </div>
                    <p className="text-xs text-blue-400 mb-2">8/4/2025, 3:51:22 AM</p>
                    <p className="text-xs text-blue-300 mb-2"><strong>Fix:</strong> Run deduplication script and update primary key constraints</p>
                    <Button size="sm" variant="outline" className="border-green-500 text-green-400 hover:bg-green-900">
                      Mark as Resolved
                    </Button>
                  </div>

                  {currentView === 'operational' && (
                    <Button variant="outline" className="w-full border-orange-500 text-orange-400 hover:bg-orange-900">
                      View all 13 issues →
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <section className="mt-8">
          <Card className="bg-blue-800/50 border-blue-700">
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-sm text-blue-300">Active Users</p>
                  <p className="text-2xl font-bold text-green-400">2,847</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-blue-300">Data Points</p>
                  <p className="text-2xl font-bold text-blue-400">1.2M</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-blue-300">Uptime</p>
                  <p className="text-2xl font-bold text-green-400">99.9%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-blue-300">Harbor Temp</p>
                  <p className="text-2xl font-bold text-orange-400">22°C</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-blue-400 text-sm">Built by Mayank</p>
        </footer>
      </main>
    </div>
  )
}

export default App

