import { Card } from "../ui/card";
import { Construction, Shield, AlertTriangle, CheckCircle2, TrendingUp, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

export function BridgeDashboard() {
  const summaryCards = [
    {
      title: "Total Bridges",
      value: "342",
      change: "+12 this year",
      icon: Construction,
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100"
    },
    {
      title: "Good Condition",
      value: "256",
      change: "75% of total",
      icon: CheckCircle2,
      gradient: "from-green-500 to-green-600",
      bgGradient: "from-green-50 to-green-100"
    },
    {
      title: "Needs Attention",
      value: "64",
      change: "19% of total",
      icon: AlertTriangle,
      gradient: "from-amber-500 to-amber-600",
      bgGradient: "from-amber-50 to-amber-100"
    },
    {
      title: "Critical",
      value: "22",
      change: "6% of total",
      icon: Shield,
      gradient: "from-red-500 to-red-600",
      bgGradient: "from-red-50 to-red-100"
    }
  ];

  const conditionData = [
    { id: "good", name: "Good", value: 256, color: "#22c55e" },
    { id: "fair", name: "Fair", value: 64, color: "#f59e0b" },
    { id: "poor", name: "Poor", value: 22, color: "#ef4444" }
  ];

  const bridgeTypeData = [
    { id: "concrete", type: "Concrete", count: 156 },
    { id: "steel", type: "Steel", count: 98 },
    { id: "composite", type: "Composite", count: 54 },
    { id: "timber", type: "Timber", count: 34 }
  ];

  const inspectionTrendData = [
    { id: "jan", month: "Jan", inspections: 24 },
    { id: "feb", month: "Feb", inspections: 28 },
    { id: "mar", month: "Mar", inspections: 32 },
    { id: "apr", month: "Apr", inspections: 29 },
    { id: "may", month: "May", inspections: 35 },
    { id: "jun", month: "Jun", inspections: 38 }
  ];

  const recentInspections = [
    { id: "B-342", name: "Tema Motorway Bridge", date: "2026-03-06", status: "Good", inspector: "John Mensah" },
    { id: "B-198", name: "Mallam Junction Overpass", date: "2026-03-05", status: "Fair", inspector: "Sarah Owusu" },
    { id: "B-076", name: "Achimota Flyover", date: "2026-03-04", status: "Good", inspector: "Kwame Asante" },
    { id: "B-234", name: "Kasoa Toll Bridge", date: "2026-03-03", status: "Poor", inspector: "Ama Osei" },
    { id: "B-145", name: "Pokuase Bridge", date: "2026-03-02", status: "Good", inspector: "Robert Mensah" }
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bridge Management Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of bridge assets and conditions</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Last Updated</div>
          <div className="text-lg font-semibold text-gray-900">March 8, 2026</div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className={`p-6 bg-gradient-to-br ${card.bgGradient} border-0 shadow-lg hover:shadow-xl transition-shadow duration-300`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                  <p className="text-sm text-gray-500 mt-2">{card.change}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Condition Distribution */}
        <Card className="p-6 shadow-lg">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Bridge Condition Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={conditionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {conditionData.map((entry) => (
                  <Cell key={`pie-cell-${entry.id}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip key="pie-tooltip" />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Bridge Types */}
        <Card className="p-6 shadow-lg">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Bridge Types</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bridgeTypeData}>
              <CartesianGrid key="bar-grid" strokeDasharray="3 3" />
              <XAxis key="bar-xaxis" dataKey="type" />
              <YAxis key="bar-yaxis" />
              <Tooltip key="bar-tooltip" />
              <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                {bridgeTypeData.map((entry) => (
                  <Cell key={`bar-cell-${entry.id}`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Inspection Trend */}
      <Card className="p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Inspection Activity Trend</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={inspectionTrendData}>
            <CartesianGrid key="line-grid" strokeDasharray="3 3" />
            <XAxis key="line-xaxis" dataKey="month" />
            <YAxis key="line-yaxis" />
            <Tooltip key="line-tooltip" />
            <Legend key="line-legend" />
            <Line key="line-data" type="monotone" dataKey="inspections" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6", r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent Inspections */}
      <Card className="p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Inspections</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bridge ID</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Inspector</th>
              </tr>
            </thead>
            <tbody>
              {recentInspections.map((inspection) => (
                <tr key={inspection.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-blue-600">{inspection.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{inspection.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{inspection.date}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      inspection.status === "Good" ? "bg-green-100 text-green-800" :
                      inspection.status === "Fair" ? "bg-amber-100 text-amber-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {inspection.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{inspection.inspector}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
