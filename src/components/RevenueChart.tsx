import React from 'react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid } from
'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
'./ui/Card';
const data = [
{
  month: 'Jan',
  revenue: 65000
},
{
  month: 'Feb',
  revenue: 72000
},
{
  month: 'Mar',
  revenue: 85000
},
{
  month: 'Apr',
  revenue: 78000
},
{
  month: 'May',
  revenue: 95000
},
{
  month: 'Jun',
  revenue: 128430
}];

export function RevenueChart() {
  return (
    <Card className="transition-all duration-300 hover:border-foreground/20 hover:shadow-md dark:hover:border-foreground/30 dark:hover:shadow-lg dark:hover:shadow-white/10 cursor-default">
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
        <CardDescription>
          Monthly revenue performance for the last 6 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0
              }}>
              
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--foreground)"
                    stopOpacity={0.08} />
                  
                  <stop
                    offset="95%"
                    stopColor="var(--foreground)"
                    stopOpacity={0} />
                  
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--border)" />
              
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: 'var(--muted-foreground)',
                  fontSize: 12
                }}
                dy={10} />
              
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: 'var(--muted-foreground)',
                  fontSize: 12
                }}
                tickFormatter={(value) => `$${value / 1000}k`}
                dx={-10} />
              
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--border)',
                  borderRadius: '6px',
                  color: 'var(--foreground)',
                  fontSize: '13px'
                }}
                formatter={(value: number) => [
                `$${value.toLocaleString()}`,
                'Revenue']
                } />
              
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--foreground)"
                strokeWidth={1.5}
                fillOpacity={1}
                fill="url(#colorRevenue)" />
              
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>);

}