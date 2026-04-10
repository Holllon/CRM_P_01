import React, { useState } from 'react';
import {
  TrendingUp,
  Briefcase,
  Target,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
import { Badge } from './ui/Badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/Table';

// ─── Types ───────────────────────────────────────────────────────────────────
type Trend = 'up' | 'down';

interface KpiItem {
  name: string;
  value: string;
  change: string;
  trend: Trend;
  sub: string;
  icon: React.ElementType;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const kpis: KpiItem[] = [
  {
    name: 'Total Revenue',
    value: '$842,300',
    change: '+18.4%',
    trend: 'up',
    sub: 'vs last period',
    icon: DollarSign,
  },
  {
    name: 'Deals Won',
    value: '124',
    change: '+11.2%',
    trend: 'up',
    sub: 'vs last period',
    icon: Briefcase,
  },
  {
    name: 'Win Rate',
    value: '38.5%',
    change: '-2.1%',
    trend: 'down',
    sub: 'vs last period',
    icon: Target,
  },
  {
    name: 'Avg Deal Size',
    value: '$6,792',
    change: '+6.7%',
    trend: 'up',
    sub: 'vs last period',
    icon: TrendingUp,
  },
];

// ─── Period Tabs ──────────────────────────────────────────────────────────────
const periods = ['Q1', 'Q2', 'Q3', 'Q4', 'YTD'] as const;
type Period = (typeof periods)[number];

// ─── Revenue Trend Data ───────────────────────────────────────────────────────
const revenueData = [
  { month: 'Jan', revenue: 58000, deals: 9 },
  { month: 'Feb', revenue: 71000, deals: 11 },
  { month: 'Mar', revenue: 64000, deals: 10 },
  { month: 'Apr', revenue: 89000, deals: 14 },
  { month: 'May', revenue: 95000, deals: 15 },
  { month: 'Jun', revenue: 112000, deals: 17 },
  { month: 'Jul', revenue: 104000, deals: 16 },
  { month: 'Aug', revenue: 118000, deals: 18 },
  { month: 'Sep', revenue: 97000, deals: 14 },
  { month: 'Oct', revenue: 131000, deals: 20 },
  { month: 'Nov', revenue: 128430, deals: 19 },
  { month: 'Dec', revenue: 143000, deals: 22 },
];

// ─── Pipeline Stage Data ───────────────────────────────────────────────────────
const pipelineData = [
  { stage: 'Lead',        count: 48, value: 210000 },
  { stage: 'Qualified',   count: 31, value: 380000 },
  { stage: 'Proposal',    count: 22, value: 520000 },
  { stage: 'Negotiation', count: 14, value: 410000 },
  { stage: 'Won',         count: 9,  value: 290000 },
];

// ─── Lead Source Data ─────────────────────────────────────────────────────────────
const sourceData = [
  { name: 'Outbound',  value: 38 },
  { name: 'Organic',   value: 24 },
  { name: 'Referral',  value: 19 },
  { name: 'Paid Ads',  value: 12 },
  { name: 'Other',     value: 7  },
];
const SOURCE_COLORS = [
  'var(--foreground)',
  'color-mix(in srgb, var(--foreground) 70%, transparent)',
  'color-mix(in srgb, var(--foreground) 45%, transparent)',
  'color-mix(in srgb, var(--foreground) 25%, transparent)',
  'color-mix(in srgb, var(--foreground) 12%, transparent)',
];


// ─── Rep Performance Data ─────────────────────────────────────────────────────────
const repData = [
  { name: 'Sarah Jenkins', initials: 'SJ', avatar: 'https://i.pravatar.cc/150?u=sarah',   revenue: 218400, deals: 34, winRate: 44, quota: 85 },
  { name: 'Michael Chen',  initials: 'MC', avatar: 'https://i.pravatar.cc/150?u=michael', revenue: 195000, deals: 29, winRate: 41, quota: 78 },
  { name: 'Emma Davis',    initials: 'ED', avatar: 'https://i.pravatar.cc/150?u=emma',    revenue: 172300, deals: 26, winRate: 38, quota: 69 },
  { name: 'David Wilson',  initials: 'DW', avatar: 'https://i.pravatar.cc/150?u=david',   revenue: 148900, deals: 22, winRate: 35, quota: 60 },
  { name: 'Lisa Park',     initials: 'LP', avatar: 'https://i.pravatar.cc/150?u=lisa',    revenue: 107700, deals: 13, winRate: 29, quota: 43 },
];
const maxRevenue = Math.max(...repData.map((r) => r.revenue));

// ─── Component ────────────────────────────────────────────────────────────────

export function ReportsPage() {
  const [period, setPeriod] = useState<Period>('YTD');

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Reports</h1>
          <p className="text-[13px] text-muted-foreground mt-1">
            Performance overview and analytics
          </p>
        </div>

        {/* Period selector */}
        <div className="flex items-center gap-1 p-1 bg-muted rounded-lg border border-border">
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1 rounded-md text-[13px] font-medium transition-all ${
                period === p
                  ? 'bg-background text-foreground shadow-sm border border-border'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.name}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-medium text-muted-foreground">
                  {kpi.name}
                </p>
                <kpi.icon
                  className="h-4 w-4 text-muted-foreground"
                  strokeWidth={1.5}
                />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {kpi.value}
                </p>
                <span
                  className={`flex items-center text-xs font-medium ${
                    kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-500'
                  }`}
                >
                  {kpi.trend === 'up' ? (
                    <ArrowUpRight className="h-3 w-3 mr-0.5" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 mr-0.5" />
                  )}
                  {kpi.change}
                </span>
              </div>
              <p className="text-[12px] text-muted-foreground mt-1">{kpi.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* ── Revenue Trend Chart ── */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Revenue Trend</CardTitle>
              <CardDescription>Monthly revenue and closed deals — {period}</CardDescription>
            </div>
            <div className="flex items-center gap-4 text-[12px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-sm bg-foreground/20 border border-foreground/30" />
                Revenue
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-sm bg-foreground/10 border border-border" />
                Deals Closed
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={revenueData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--foreground)" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="var(--foreground)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  yAxisId="revenue"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  tickFormatter={(v) => `$${v / 1000}k`}
                  dx={-10}
                />
                <YAxis
                  yAxisId="deals"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  dx={10}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--border)',
                    borderRadius: '6px',
                    color: 'var(--foreground)',
                    fontSize: '13px',
                  }}
                  formatter={(value: number, name: string) =>
                    name === 'revenue'
                      ? [`$${value.toLocaleString()}`, 'Revenue']
                      : [value, 'Deals Closed']
                  }
                />
                <Bar
                  yAxisId="deals"
                  dataKey="deals"
                  fill="var(--border)"
                  radius={[3, 3, 0, 0]}
                  maxBarSize={28}
                />
                <Area
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--foreground)"
                  strokeWidth={1.5}
                  fillOpacity={1}
                  fill="url(#revenueGrad)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      {/* ── Pipeline + Lead Source row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* Pipeline by Stage */}
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle>Pipeline by Stage</CardTitle>
            <CardDescription>Deal count and total value across each stage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={pipelineData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis
                    dataKey="stage"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                    dx={-10}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '6px',
                      color: 'var(--foreground)',
                      fontSize: '13px',
                    }}
                    formatter={(v: number, name: string) =>
                      name === 'value' ? [`$${v.toLocaleString()}`, 'Value'] : [v, 'Deals']
                    }
                  />
                  <Bar dataKey="count" fill="var(--foreground)" radius={[4, 4, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Lead Source Donut */}
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Lead Sources</CardTitle>
            <CardDescription>Where your leads are coming from</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-6">
              <div className="h-[180px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sourceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {sourceData.map((_, i) => (
                        <Cell key={i} fill={SOURCE_COLORS[i]} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--card)',
                        borderColor: 'var(--border)',
                        borderRadius: '6px',
                        color: 'var(--foreground)',
                        fontSize: '13px',
                      }}
                      formatter={(v: number, name: string) => [`${v}%`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="w-full space-y-2">
                {sourceData.map((s, i) => (
                  <div key={s.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: SOURCE_COLORS[i] }}
                      />
                      <span className="text-[13px] text-muted-foreground">{s.name}</span>
                    </div>
                    <span className="text-[13px] font-medium tabular-nums">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
      {/* ── Rep Performance Table ── */}
      <Card>
        <CardHeader>
          <CardTitle>Rep Performance</CardTitle>
          <CardDescription>Individual sales rep results for {period}</CardDescription>
        </CardHeader>
        <CardContent className="px-2 pb-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8">#</TableHead>
                <TableHead>Rep</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead className="hidden md:table-cell">Deals Won</TableHead>
                <TableHead className="hidden md:table-cell">Win Rate</TableHead>
                <TableHead className="hidden lg:table-cell">Quota Attained</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {repData.map((rep, i) => (
                <TableRow key={rep.name}>

                  {/* Rank */}
                  <TableCell className="font-medium text-muted-foreground text-[13px]">
                    {i === 0 ? (
                      <span className="text-amber-500 font-semibold">1</span>
                    ) : (
                      i + 1
                    )}
                  </TableCell>

                  {/* Rep name + avatar */}
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="h-7 w-7">
                        <AvatarImage src={rep.avatar} alt={rep.name} />
                        <AvatarFallback className="text-[11px]">{rep.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-[13px] font-medium">{rep.name}</span>
                    </div>
                  </TableCell>

                  {/* Revenue + bar */}
                  <TableCell>
                    <div className="flex flex-col gap-1 min-w-[120px]">
                      <span className="text-[13px] font-mono">
                        ${rep.revenue.toLocaleString()}
                      </span>
                      <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-foreground rounded-full transition-all"
                          style={{ width: `${(rep.revenue / maxRevenue) * 100}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>

                  {/* Deals */}
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="outline" className="font-normal text-[12px]">
                      {rep.deals} deals
                    </Badge>
                  </TableCell>

                  {/* Win Rate */}
                  <TableCell className="hidden md:table-cell">
                    <span
                      className={`text-[13px] font-medium ${
                        rep.winRate >= 40 ? 'text-emerald-600' : 'text-muted-foreground'
                      }`}
                    >
                      {rep.winRate}%
                    </span>
                  </TableCell>

                  {/* Quota bar */}
                  <TableCell className="hidden lg:table-cell">
                    <div className="flex items-center gap-2 min-w-[100px]">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-foreground/70 rounded-full"
                          style={{ width: `${rep.quota}%` }}
                        />
                      </div>
                      <span className="text-[12px] text-muted-foreground tabular-nums w-8">
                        {rep.quota}%
                      </span>
                    </div>
                  </TableCell>

                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

    </div>
  );
}
