import { useState } from "react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { MapPin, Construction, AlertTriangle, CheckCircle2, Wrench, TrendingUp, BarChart3, Calendar } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { GlobalSearch } from "./GlobalSearch";

interface DashboardProps {
  onNavigate?: (pageId: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps = {}) {
  // Mock data for asset condition distribution
  const conditionData = [
    { id: "cond-1", name: "Good", value: 45, color: "#22c55e" },
    { id: "cond-2", name: "Fair", value: 30, color: "#3b82f6" },
    { id: "cond-3", name: "Poor", value: 18, color: "#f59e0b" },
    { id: "cond-4", name: "Critical", value: 7, color: "#ef4444" }
  ];

  // Mock data for maintenance activities over the week
  const maintenanceData = [
    { id: "maint-1", day: "Mon", scheduled: 12, completed: 10 },
    { id: "maint-2", day: "Tue", scheduled: 15, completed: 14 },
    { id: "maint-3", day: "Wed", scheduled: 10, completed: 9 },
    { id: "maint-4", day: "Thu", scheduled: 18, completed: 15 },
    { id: "maint-5", day: "Fri", scheduled: 14, completed: 13 },
    { id: "maint-6", day: "Sat", scheduled: 8, completed: 8 },
    { id: "maint-7", day: "Sun", scheduled: 5, completed: 5 }
  ];

  // Mock data for inspection trends
  const inspectionData = [
    { id: "insp-1", month: "Sep", inspections: 45 },
    { id: "insp-2", month: "Oct", inspections: 52 },
    { id: "insp-3", month: "Nov", inspections: 48 },
    { id: "insp-4", month: "Dec", inspections: 61 },
    { id: "insp-5", month: "Jan", inspections: 55 },
    { id: "insp-6", month: "Feb", inspections: 58 }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8faf9' }}>
      <div className="p-6 space-y-6">
        {/* Header Section */}
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Hello, Benjamin Boakye! 👋</h1>
              <p className="text-muted-foreground mt-1">
                Monitor and manage your road infrastructure assets
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/20 px-3 py-1.5">
                <div className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></div>
                Real-time monitoring active
              </Badge>
            </div>
          </div>
          
          {/* Global Search */}
          <div className="flex justify-center pt-2">
            <GlobalSearch onNavigate={(pageId) => onNavigate?.(pageId)} />
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-green-900">Total Assets</CardTitle>
                <Construction className="w-5 h-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold text-green-900">1,247</div>
              <p className="text-xs text-green-700 mt-1">+12 from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-blue-900">Good Condition</CardTitle>
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold text-blue-900">892</div>
              <p className="text-xs text-blue-700 mt-1">71.5% of total assets</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-orange-200">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-orange-900">Pending Maintenance</CardTitle>
                <Wrench className="w-5 h-5 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold text-orange-900">43</div>
              <p className="text-xs text-orange-700 mt-1">Due within 30 days</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100/50 border-red-200">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-red-900">Critical Issues</CardTitle>
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold text-red-900">7</div>
              <p className="text-xs text-red-700 mt-1">Requires immediate attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Asset Condition Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Asset Condition Distribution
              </CardTitle>
              <CardDescription>
                Overview of asset health across the network
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="w-full h-[300px] min-h-[300px]">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={conditionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {conditionData.map((entry, index) => (
                        <Cell key={`cell-${entry.id}-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip key="pie-tooltip" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Maintenance Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-primary" />
                Weekly Maintenance Activities
              </CardTitle>
              <CardDescription>
                Scheduled vs completed maintenance tasks
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="w-full h-[300px] min-h-[300px]">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={maintenanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" key="bar-grid" />
                    <XAxis dataKey="day" stroke="#6b7280" key="bar-xaxis" />
                    <YAxis stroke="#6b7280" key="bar-yaxis" />
                    <Tooltip key="bar-tooltip" />
                    <Bar dataKey="scheduled" fill="#3b82f6" name="Scheduled" key="bar-scheduled" />
                    <Bar dataKey="completed" fill="#22c55e" name="Completed" key="bar-completed" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inspection Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Inspection Trends (Last 6 Months)
            </CardTitle>
            <CardDescription>
              Monthly inspection activity tracking
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <div className="w-full h-[300px] min-h-[300px]">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={inspectionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" key="line-grid" />
                  <XAxis dataKey="month" stroke="#6b7280" key="line-xaxis" />
                  <YAxis stroke="#6b7280" key="line-yaxis" />
                  <Tooltip key="line-tooltip" />
                  <Line 
                    type="monotone" 
                    dataKey="inspections" 
                    stroke="#22c55e" 
                    strokeWidth={3}
                    dot={{ fill: '#22c55e', r: 5 }}
                    activeDot={{ r: 8 }}
                    name="Inspections Completed"
                    key="line-inspections"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Recent Activities
            </CardTitle>
            <CardDescription>
              Latest updates and activities in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Inspection completed for Main Street Bridge</p>
                  <p className="text-xs text-muted-foreground mt-1">Asset ID: BR-023 • 2 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <Wrench className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Maintenance scheduled for Highway 101</p>
                  <p className="text-xs text-muted-foreground mt-1">Asset ID: RD-045 • 4 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Condition rating updated to "Poor" for Park Avenue</p>
                  <p className="text-xs text-muted-foreground mt-1">Asset ID: RD-078 • 6 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium">New drainage system added to inventory</p>
                  <p className="text-xs text-muted-foreground mt-1">Asset ID: DR-156 • 8 hours ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
