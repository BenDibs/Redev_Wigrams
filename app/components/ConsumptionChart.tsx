import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface ConsumptionChartProps {
  dataMode: string;
  selectedDay: string;
}

interface TooltipPayload {
  name: string;
  value: number;
  color: string;
  dataKey: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
}

interface LegendPayload {
  value: string;
  color: string;
  type?: string;
}

interface ChartLegendProps {
  payload?: LegendPayload[];
}

export function ConsumptionChart({ dataMode, selectedDay }: ConsumptionChartProps) {
  const consumptionData = [
    { name: "Device 001", value: 1245, color: "#3b82f6" },
    { name: "Device 002", value: 987, color: "#8b5cf6" },
    { name: "Device 003", value: 1432, color: "#ec4899" },
    { name: "Device 004", value: 856, color: "#f59e0b" },
    { name: "Device 005", value: 1123, color: "#10b981" },
  ];

  const totalConsumption = consumptionData.reduce((sum, item) => sum + item.value, 0);

  const CustomTooltip = ({ active, payload }: ChartTooltipProps) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percentage = ((data.value / totalConsumption) * 100).toFixed(1);
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{data.name}</p>
          <p className="text-sm text-muted-foreground">
            {data.value.toLocaleString()} kWh ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: ChartLegendProps) => {
    return (
      <div className="flex flex-wrap gap-4 justify-center mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-foreground">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card className="border-border/30 shadow-sm bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-card-foreground">Energy Consumption Overview</CardTitle>
        <p className="text-sm text-muted-foreground">
          Distribution of energy consumption across all live devices for {selectedDay}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Total Consumption Summary */}
          <div className="text-center space-y-1">
            <div className="text-3xl font-bold text-foreground">
              {totalConsumption.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">
              Total kWh consumption
            </div>
          </div>

          {/* Pie Chart */}
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={consumptionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {consumptionData.map((entry) => (
                    <Cell key={`consumption-${entry.name}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend content={<CustomLegend />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Device Status List */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Device Status</h4>
            <div className="grid grid-cols-1 gap-2">
              {consumptionData.slice(0, 3).map((device, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded-md">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: device.color }}
                    />
                    <span className="text-sm">{device.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{device.value.toLocaleString()} kWh</span>
                    <div className="w-2 h-2 bg-green-500 rounded-full" title="Active" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
