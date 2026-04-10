import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/Dialog';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import {
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock,
  MoreHorizontal,
  RefreshCw,
  SearchX
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from './ui/DropdownMenu';

const mockLogs = [
  {
    id: 'log-1029',
    flowName: 'Lead Grading & Routing',
    status: 'success',
    duration: '145ms',
    timestamp: '2 mins ago',
    triggerEvent: 'Record Created (Lead #4829)',
    accent: 'bg-violet-500'
  },
  {
    id: 'log-1028',
    flowName: 'Post-Demo Follow Up Sequence',
    status: 'success',
    duration: '1.2s',
    timestamp: '15 mins ago',
    triggerEvent: 'Meeting Ended (Demo with Acme Corp)',
    accent: 'bg-blue-500'
  },
  {
    id: 'log-1027',
    flowName: 'High-Priority Ticket Alert',
    status: 'error',
    duration: '3.4s',
    timestamp: '1 hour ago',
    triggerEvent: 'Record Updated (Ticket #918)',
    accent: 'bg-rose-500'
  },
  {
    id: 'log-1026',
    flowName: 'Lead Grading & Routing',
    status: 'success',
    duration: '120ms',
    timestamp: '2 hours ago',
    triggerEvent: 'Record Created (Lead #4828)',
    accent: 'bg-violet-500'
  },
  {
    id: 'log-1025',
    flowName: 'Overdue Invoice Reminder',
    status: 'success',
    duration: '450ms',
    timestamp: '3 hours ago',
    triggerEvent: 'Date Reached (Invoice #INV-2023)',
    accent: 'bg-amber-500'
  },
  {
    id: 'log-1024',
    flowName: 'High-Priority Ticket Alert',
    status: 'success',
    duration: '210ms',
    timestamp: '5 hours ago',
    triggerEvent: 'Record Created (Ticket #917)',
    accent: 'bg-rose-500'
  },
  {
    id: 'log-1023',
    flowName: 'Onboarding Check-in',
    status: 'running',
    duration: '-',
    timestamp: 'Just now',
    triggerEvent: 'Date Reached (Day 7 - Startup Inc)',
    accent: 'bg-emerald-500'
  }
];

interface FlowLogsPageProps {
  onNavigate?: (page: string) => void;
}

export function FlowLogsPage({ onNavigate }: FlowLogsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLog, setSelectedLog] = useState<any | null>(null);

  const filteredLogs = mockLogs.filter(log => 
    searchQuery === '' 
    || log.flowName.toLowerCase().includes(searchQuery.toLowerCase())
    || log.id.toLowerCase().includes(searchQuery.toLowerCase())
    || log.triggerEvent.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden relative">
      {/* Header */}
      <div className="flex-shrink-0 p-8 border-b border-border bg-muted/[0.02]">
        <div className="max-w-7xl mx-auto flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-blue-500 border-blue-200 bg-blue-50 font-normal py-0 tracking-wide uppercase text-[10px]">
                Monitoring
              </Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Run Logs</h1>
            <p className="text-[14px] text-muted-foreground mt-2 max-w-xl">
              Track execution history, monitor performance, and debug errors across all your automated flows in real-time.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 h-10 px-4 group">
              <RefreshCw className="h-4 w-4 group-hover:animate-spin" strokeWidth={1.5} />
              Refresh Logs
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-8 bg-muted/[0.01]">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Controls */}
          <div className="flex items-center justify-between">
             <div className="relative group w-[400px]">
               <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-foreground transition-colors" strokeWidth={1.5} />
               <Input
                 placeholder="Search logs by Flow name, Run ID, or Trigger..."
                 className="pl-9 h-9 bg-background border-border rounded-md shadow-sm focus-visible:ring-offset-0 text-[13px]"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
               />
             </div>
             <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-9 px-3 gap-2 text-[13px]">
                  <Filter className="h-3.5 w-3.5" />
                  All Statuses
                </Button>
                <Button variant="outline" size="sm" className="h-9 px-3 gap-2 text-[13px]">
                  <Clock className="h-3.5 w-3.5" />
                  Last 24 Hours
                </Button>
             </div>
          </div>

          {/* Logs Table */}
          <div className="bg-background border border-border rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="py-3 px-5 text-[12px] font-medium text-muted-foreground">Run ID</th>
                  <th className="py-3 px-5 text-[12px] font-medium text-muted-foreground">Flow Name</th>
                  <th className="py-3 px-5 text-[12px] font-medium text-muted-foreground">Trigger Event</th>
                  <th className="py-3 px-5 text-[12px] font-medium text-muted-foreground">Duration</th>
                  <th className="py-3 px-5 text-[12px] font-medium text-muted-foreground">Status</th>
                  <th className="py-3 px-5 text-[12px] font-medium text-muted-foreground text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <tr 
                      key={log.id} 
                      className="hover:bg-muted/30 transition-colors group cursor-pointer focus-visible:outline-none focus-visible:bg-muted/50"
                      tabIndex={0}
                      onClick={() => setSelectedLog(log)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setSelectedLog(log);
                      }}
                    >
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2">
                           <span className="text-[13px] font-mono font-medium text-foreground">{log.id}</span>
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1">
                          <Clock className="h-3 w-3" strokeWidth={1.5} /> {log.timestamp}
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2.5">
                           <div className={`h-2.5 w-2.5 rounded-full ${log.accent}`} />
                           <span className="text-[14px] font-semibold text-foreground group-hover:text-blue-600 transition-colors cursor-pointer">
                             {log.flowName}
                           </span>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <span className="text-[13px] text-muted-foreground">{log.triggerEvent}</span>
                      </td>
                      <td className="py-4 px-5">
                        <span className="text-[13px] font-mono text-muted-foreground">{log.duration}</span>
                      </td>
                      <td className="py-4 px-5">
                        {log.status === 'success' ? (
                          <div className="flex flex-inline items-center gap-1.5 px-2 py-0.5 rounded-full border border-emerald-200 bg-emerald-50 text-[11px] font-medium text-emerald-700 w-fit">
                            <CheckCircle2 className="h-3 w-3" strokeWidth={2} /> Success
                          </div>
                        ) : log.status === 'error' ? (
                          <div className="flex flex-inline items-center gap-1.5 px-2 py-0.5 rounded-full border border-red-200 bg-red-50 text-[11px] font-medium text-red-700 w-fit">
                            <AlertCircle className="h-3 w-3" strokeWidth={2} /> Failed
                          </div>
                        ) : (
                          <div className="flex flex-inline items-center gap-1.5 px-2 py-0.5 rounded-full border border-blue-200 bg-blue-50 text-[11px] font-medium text-blue-700 w-fit">
                            <RefreshCw className="h-3 w-3 animate-spin" strokeWidth={2} /> Running
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none" aria-label="Run actions">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2 text-[13px]" onClick={() => setSelectedLog(log)}>
                               View Run Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-[13px]" onClick={() => onNavigate && onNavigate('workflows')}>
                               Open Flow Builder
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-16 px-5 text-center">
                      <div className="flex flex-col items-center justify-center">
                         <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                           <SearchX className="h-5 w-5 text-muted-foreground opacity-60" strokeWidth={1.5} />
                         </div>
                         <h3 className="text-[14px] font-medium text-foreground">No logs found</h3>
                         <p className="text-[13px] text-muted-foreground mt-1 max-w-[280px]">
                           We couldn't find any execution logs matching your search. Try adjusting the filters.
                         </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-4">
             <p className="text-[12px] text-muted-foreground">Showing 7 of 1,284 run logs</p>
             <div className="flex gap-1">
                <Button variant="outline" size="sm" className="h-8 text-[12px]" disabled>Previous</Button>
                <Button variant="outline" size="sm" className="h-8 text-[12px]">Next</Button>
             </div>
          </div>
        </div>
      </div>
      
      {/* Flow 4 Troubleshooting: Run Details Modal */}
      <Dialog open={!!selectedLog} onOpenChange={(open) => !open && setSelectedLog(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3 pr-8">
              <DialogTitle>Run Details</DialogTitle>
              {selectedLog?.status === 'error' && (
                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 uppercase tracking-widest text-[10px]">
                  Failed
                </Badge>
              )}
              {selectedLog?.status === 'success' && (
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 uppercase tracking-widest text-[10px]">
                  Success
                </Badge>
              )}
            </div>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4 text-[13px]">
              <div>
                <p className="text-muted-foreground mb-1">Flow Name</p>
                <p className="font-semibold text-foreground">{selectedLog?.flowName}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Run ID</p>
                <p className="font-mono text-foreground">{selectedLog?.id}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Trigger Event</p>
                <p className="text-foreground">{selectedLog?.triggerEvent}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Duration & Time</p>
                <p className="text-foreground">{selectedLog?.duration} • {selectedLog?.timestamp}</p>
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-[13px] font-medium mb-2">Execution Payload</p>
              <div className="bg-[#1e1e1e] rounded-md p-4 overflow-x-auto">
                <pre className="text-[12px] font-mono leading-relaxed text-[#d4d4d4]">
{`{
  "event_id": "${selectedLog?.id}",
  "timestamp": "2026-04-09T00:15:32Z",
  "trigger": "${selectedLog?.triggerEvent}",
  "payload": {
    "lead_id": 4829,
    "source": "Landing Page"
  },
  "secrets_accessed": true,
  "masked_tokens": {
    "SLACK_API_KEY": "[REDACTED SECRET]"
  },
${selectedLog?.status === 'error' ? `  "error": {
    "code": "401_UNAUTHORIZED",
    "message": "Invalid API Token for Slack Integration",
    "node_id": "node-3"
  }` : `  "result": {
    "status": "success",
    "steps_completed": 4
  }`}
}`}
                </pre>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t border-border mt-2">
            <Button variant="outline" onClick={() => setSelectedLog(null)}>
              Close
            </Button>
            <Button onClick={() => {
              setSelectedLog(null);
              if (onNavigate) onNavigate('workflows');
            }}>
              Open Flow Builder
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
