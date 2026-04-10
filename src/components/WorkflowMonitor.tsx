import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
'./ui/Card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow } from
'./ui/Table';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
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
  ArrowLeft,
  Activity,
  CheckCircle2,
  Clock,
  Zap,
  AlertCircle,
  MoreHorizontal,
  Pause,
  Play,
  Settings2,
  RefreshCw } from
'lucide-react';
interface WorkflowMonitorProps {
  workflowId: string;
  onBack: () => void;
}
const mockRunsData = [
{
  time: '00:00',
  runs: 12,
  errors: 0
},
{
  time: '04:00',
  runs: 8,
  errors: 1
},
{
  time: '08:00',
  runs: 45,
  errors: 2
},
{
  time: '12:00',
  runs: 86,
  errors: 0
},
{
  time: '16:00',
  runs: 64,
  errors: 1
},
{
  time: '20:00',
  runs: 24,
  errors: 0
}];

const recentRuns = [
{
  id: 'run-8f92a1b',
  status: 'success',
  duration: '1.2s',
  time: '2 mins ago',
  trigger: 'Ticket #4928'
},
{
  id: 'run-7e81b2c',
  status: 'success',
  duration: '0.8s',
  time: '15 mins ago',
  trigger: 'Ticket #4927'
},
{
  id: 'run-6d70c3d',
  status: 'error',
  duration: '4.5s',
  time: '1 hour ago',
  trigger: 'Ticket #4926',
  error: 'API Rate Limit Exceeded'
},
{
  id: 'run-5c69d4e',
  status: 'success',
  duration: '1.1s',
  time: '2 hours ago',
  trigger: 'Ticket #4925'
},
{
  id: 'run-4b58e5f',
  status: 'success',
  duration: '0.9s',
  time: '3 hours ago',
  trigger: 'Ticket #4924'
}];

export function WorkflowMonitor({ workflowId, onBack }: WorkflowMonitorProps) {
  return (
    <div className="flex flex-col h-full bg-background overflow-auto">
      {/* Header */}
      <div className="flex-shrink-0 p-6 border-b border-border flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 -ml-2"
            onClick={onBack}>
            
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </Button>

          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-xl font-semibold tracking-tight">
                Support Ticket Escalation
              </h1>
              <Badge
                variant="outline"
                className="font-normal text-[12px]">
                
                <CheckCircle2 className="h-3 w-3 mr-1" strokeWidth={2} />
                Active
              </Badge>
            </div>
            <p className="text-[13px] text-muted-foreground flex items-center gap-2">
              <span className="font-mono">ID: {workflowId}</span>
              <span>•</span>
              <span>Last updated 2 days ago</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 gap-2">
            <Pause className="h-4 w-4" strokeWidth={1.5} />
            Pause Workflow
          </Button>
          <Button variant="outline" size="sm" className="h-9 gap-2">
            <Settings2 className="h-4 w-4" strokeWidth={1.5} />
            Edit Configuration
          </Button>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto w-full space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[13px] font-medium text-muted-foreground">
                  Total Runs (24h)
                </p>
                <Activity
                  className="h-4 w-4 text-muted-foreground"
                  strokeWidth={1.5} />
                
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-semibold tracking-tight">239</p>
                <span className="text-xs font-medium text-emerald-600">
                  +12%
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[13px] font-medium text-muted-foreground">
                  Success Rate
                </p>
                <CheckCircle2
                  className="h-4 w-4 text-muted-foreground"
                  strokeWidth={1.5} />
                
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-semibold tracking-tight">98.5%</p>
                <span className="text-xs font-medium text-emerald-600">
                  +0.2%
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[13px] font-medium text-muted-foreground">
                  Avg Duration
                </p>
                <Clock
                  className="h-4 w-4 text-muted-foreground"
                  strokeWidth={1.5} />
                
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-semibold tracking-tight">1.4s</p>
                <span className="text-xs font-medium text-red-500">+0.3s</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[13px] font-medium text-muted-foreground">
                  Credits Used
                </p>
                <Zap
                  className="h-4 w-4 text-muted-foreground"
                  strokeWidth={1.5} />
                
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-semibold tracking-tight">286</p>
                <span className="text-xs font-medium text-muted-foreground">
                  ~$2.86
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-[15px]">Execution Volume</CardTitle>
                <CardDescription>
                  Workflow runs over the last 24 hours
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="font-normal text-[11px] bg-background">
                  
                  <span className="h-2 w-2 rounded-full bg-foreground mr-1.5" />{' '}
                  Runs
                </Badge>
                <Badge
                  variant="outline"
                  className="font-normal text-[11px] bg-background">
                  
                  <span className="h-2 w-2 rounded-full bg-destructive mr-1.5" />{' '}
                  Errors
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={mockRunsData}
                    margin={{
                      top: 10,
                      right: 10,
                      left: -20,
                      bottom: 0
                    }}>
                    
                    <defs>
                      <linearGradient
                        id="colorRuns"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">
                        
                        <stop
                          offset="5%"
                          stopColor="var(--foreground)"
                          stopOpacity={0.1} />
                        
                        <stop
                          offset="95%"
                          stopColor="var(--foreground)"
                          stopOpacity={0} />
                        
                      </linearGradient>
                      <linearGradient
                        id="colorErrors"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">
                        
                        <stop
                          offset="5%"
                          stopColor="var(--destructive)"
                          stopOpacity={0.2} />
                        
                        <stop
                          offset="95%"
                          stopColor="var(--destructive)"
                          stopOpacity={0} />
                        
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="var(--border)" />
                    
                    <XAxis
                      dataKey="time"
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
                      }} />
                    
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--card)',
                        borderColor: 'var(--border)',
                        borderRadius: '6px',
                        fontSize: '13px'
                      }} />
                    
                    <Area
                      type="monotone"
                      dataKey="runs"
                      stroke="var(--foreground)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRuns)" />
                    
                    <Area
                      type="monotone"
                      dataKey="errors"
                      stroke="var(--destructive)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorErrors)" />
                    
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Runs Table */}
          <Card className="flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-[15px]">Recent Runs</CardTitle>
                <CardDescription>Latest execution logs</CardDescription>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <RefreshCw
                  className="h-4 w-4 text-muted-foreground"
                  strokeWidth={1.5} />
                
              </Button>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[100px] text-[12px]">
                      Status
                    </TableHead>
                    <TableHead className="text-[12px]">Trigger</TableHead>
                    <TableHead className="text-right text-[12px]">
                      Time
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentRuns.map((run) =>
                  <TableRow key={run.id} className="group cursor-pointer">
                      <TableCell>
                        {run.status === 'success' ?
                      <div className="flex items-center gap-1.5 text-emerald-600">
                            <CheckCircle2
                          className="h-3.5 w-3.5"
                          strokeWidth={2} />
                        
                            <span className="text-[12px] font-medium">
                              Success
                            </span>
                          </div> :

                      <div className="flex items-center gap-1.5 text-destructive">
                            <AlertCircle
                          className="h-3.5 w-3.5"
                          strokeWidth={2} />
                        
                            <span className="text-[12px] font-medium">
                              Failed
                            </span>
                          </div>
                      }
                      </TableCell>
                      <TableCell>
                        <div className="space-y-0.5">
                          <p className="text-[13px] font-medium leading-none">
                            {run.trigger}
                          </p>
                          {run.error &&
                        <p className="text-[11px] text-destructive line-clamp-1">
                              {run.error}
                            </p>
                        }
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="space-y-0.5">
                          <p className="text-[12px] text-muted-foreground leading-none">
                            {run.time}
                          </p>
                          <p className="text-[11px] font-mono text-muted-foreground">
                            {run.duration}
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              <div className="p-4 border-t border-border">
                <Button variant="outline" className="w-full text-[13px]">
                  View All Logs
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>);

}