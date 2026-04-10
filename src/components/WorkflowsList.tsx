import React, { useState } from 'react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import {
  Search,
  Plus,
  MoreHorizontal,
  Play,
  Pause,
  Clock,
  Zap,
  CheckCircle2,
  AlertCircle,
  FileText,
  MessageSquare,
  Activity,
  ChevronRight,
  Filter,
  ArrowUpRight
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from './ui/DropdownMenu';

interface WorkflowsListProps {
  onCreateNew: () => void;
  onOpenBuilder: (id: string) => void;
  onOpenMonitor: (id: string) => void;
}

const mockFlows = [
  {
    id: 'wf-1',
    name: 'New Lead Routing',
    description: 'Assigns new leads to sales reps based on territory and company size',
    status: 'active',
    trigger: 'Record Created',
    triggerIcon: Zap,
    lastRun: '10 mins ago',
    successRate: '99.8%',
    runsToday: 142,
    accent: 'bg-violet-500',
    tags: ['sales', 'high-priority']
  },
  {
    id: 'wf-2',
    name: 'Post-Demo Follow Up',
    description: 'Sends personalized email sequence and creates tasks after a demo',
    status: 'active',
    trigger: 'Meeting Ended',
    triggerIcon: Clock,
    lastRun: '1 hour ago',
    successRate: '100%',
    runsToday: 28,
    accent: 'bg-emerald-500',
    tags: ['sales', 'onboarding']
  },
  {
    id: 'wf-3',
    name: 'Churn Risk Alert',
    description: 'Notifies CSM when usage drops below threshold for 7 days',
    status: 'draft',
    trigger: 'Metric Changed',
    triggerIcon: Activity,
    lastRun: '-',
    successRate: '-',
    runsToday: 0,
    accent: 'bg-amber-500',
    tags: ['support', 'critical']
  },
  {
    id: 'wf-4',
    name: 'Invoice Overdue Reminder',
    description: 'Sends automated reminders for unpaid invoices at 3, 7, and 14 days',
    status: 'paused',
    trigger: 'Date Reached',
    triggerIcon: Clock,
    lastRun: '2 days ago',
    successRate: '95.2%',
    runsToday: 0,
    accent: 'bg-blue-500',
    tags: ['finance']
  },
  {
    id: 'wf-5',
    name: 'Support Ticket Escalation',
    description: 'Escalates high-priority tickets to engineering if unresolved for 4 hours',
    status: 'active',
    trigger: 'Record Updated',
    triggerIcon: MessageSquare,
    lastRun: '5 mins ago',
    successRate: '98.5%',
    runsToday: 45,
    accent: 'bg-rose-500',
    tags: ['support', 'escalation']
  }
];

export function WorkflowsList({
  onCreateNew,
  onOpenBuilder,
  onOpenMonitor
}: WorkflowsListProps) {
  const [flows, setFlows] = useState(mockFlows);
  const [filterTag, setFilterTag] = useState<string | null>(null);

  const togglePause = (e: React.MouseEvent, flowId: string) => {
    e.stopPropagation();
    setFlows(prev => prev.map(f => {
      if (f.id === flowId && f.status !== 'draft') {
        return { ...f, status: f.status === 'paused' ? 'active' : 'paused' };
      }
      return f;
    }));
  };

  const filteredFlows = flows.filter(f => !filterTag || (f.tags && f.tags.includes(filterTag)));

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Header Section */}
      <div className="flex-shrink-0 p-8 border-b border-border bg-muted/[0.02]">
        <div className="max-w-7xl mx-auto flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-blue-500 border-blue-200 bg-blue-50 font-normal py-0">Automations</Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Flows</h1>
            <p className="text-[14px] text-muted-foreground mt-2 max-w-xl">
              Build and manage automated business processes using our visual flow engine. 
              Connect triggers to actions with advanced logic.
            </p>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="outline" className="gap-2 h-10 px-4">
                View Reports
             </Button>
             <Button onClick={onCreateNew} className="gap-2 h-10 px-5 bg-foreground text-background hover:bg-foreground/90 font-medium">
               <Plus className="h-4 w-4" strokeWidth={2.5} />
               Create New Flow
             </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-8 bg-muted/[0.01]">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             {[
               { label: 'Total Flows', value: '12', sub: '+2 this month', icon: Zap },
               { label: 'Active Executions', value: '1,284', sub: 'Last 24 hours', icon: Play },
               { label: 'Success Rate', value: '98.4%', sub: 'Avg. across all flows', icon: CheckCircle2 },
               { label: 'Stopped Flows', value: '3', sub: 'Requires attention', icon: AlertCircle },
             ].map((stat, i) => (
               <div key={i} className="p-5 rounded-2xl border border-border bg-background shadow-sm hover:shadow-md dark:hover:bg-muted/10 dark:hover:border-foreground/20 dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.03)] transition-all group">
                 <div className="flex items-start justify-between">
                   <div className="border border-border rounded-lg bg-card p-2 flex items-center justify-center text-muted-foreground group-hover:scale-110 transition-transform">
                      <stat.icon className="h-5 w-5" strokeWidth={1.5} />
                   </div>
                   <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <div className="mt-4">
                   <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                   <div className="flex flex-col mt-0.5">
                     <span className="text-[12px] font-medium text-foreground/80">{stat.label}</span>
                     <span className="text-[11px] text-muted-foreground">{stat.sub}</span>
                   </div>
                 </div>
               </div>
             ))}
          </div>

          <Separator className="bg-border/50" />

          {/* Search and Filters */}
          <div className="flex items-center justify-between">
            <div className="relative group">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-foreground transition-colors" strokeWidth={1.5} />
              <Input
                placeholder="Search flows by name, trigger or status..."
                className="pl-10 h-10 w-96 bg-background rounded-full border-border focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-foreground/10"
              />
            </div>
            <div className="flex items-center gap-2">
                {filterTag && (
                 <Button variant="secondary" size="sm" className="h-10 rounded-full px-4 gap-2 text-[13px] bg-blue-50 text-blue-600 hover:bg-blue-100" onClick={() => setFilterTag(null)}>
                   #{filterTag} <MoreHorizontal className="h-3.5 w-3.5 rotate-45" />
                 </Button>
               )}
               <Button variant="outline" size="sm" className="h-10 rounded-full px-4 gap-2 text-[13px]">
                 <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                 All Statuses
               </Button>
               <Button variant="outline" size="sm" className="h-10 rounded-full px-4 gap-2 text-[13px]">
                 Recently Updated
               </Button>
            </div>
          </div>

          {/* Grid View */}
          <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
            {filteredFlows.map((flow) => (
              <div 
                key={flow.id} 
                className="group bg-background rounded-2xl border border-border hover:border-foreground/20 hover:shadow-xl hover:shadow-foreground/[0.03] dark:hover:bg-muted/10 dark:hover:border-foreground/30 dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all p-5 flex flex-col cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                tabIndex={0}
                onClick={() => onOpenBuilder(flow.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onOpenBuilder(flow.id);
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl ${flow.accent} bg-opacity-10 flex items-center justify-center`}>
                       <flow.triggerIcon className={`h-5 w-5 ${flow.accent.replace('bg-', 'text-')}`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[15px] tracking-tight group-hover:text-blue-600 transition-colors uppercase">{flow.name}</h3>
                      <p className="text-[12px] text-muted-foreground mt-0.5">{flow.trigger}</p>
                    </div>
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none" aria-label={`Manage flow ${flow.name}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[180px]">
                      <DropdownMenuItem onClick={() => onOpenBuilder(flow.id)}>Edit Flow</DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => togglePause(e, flow.id)}>
                        {flow.status === 'paused' ? 'Resume Flow' : 'Pause Flow'}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onOpenMonitor(flow.id)}>Run History</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <p className="text-[13px] text-muted-foreground line-clamp-2 min-h-[40px] leading-relaxed">
                  {flow.description}
                </p>

                <div className="flex items-center gap-1.5 mt-3 mb-1">
                  {flow.tags?.map(tag => (
                    <span 
                      key={tag} 
                      tabIndex={0}
                      onClick={(e) => { e.stopPropagation(); setFilterTag(tag); }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.stopPropagation();
                          setFilterTag(tag);
                        }
                      }}
                      className="text-[10px] font-medium text-foreground/70 bg-muted/50 border border-border px-1.5 py-0.5 rounded-md hover:bg-muted transition-colors cursor-pointer capitalize focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between pt-4 border-t border-border/40">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/60">Success</span>
                      <span className="text-[13px] font-mono font-medium">{flow.successRate}</span>
                    </div>
                    <div className="flex flex-col border-l border-border/50 pl-4">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/60">Daily Runs</span>
                      <span className="text-[13px] font-mono font-medium">{flow.runsToday}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-muted/30 border border-border rounded-md pointer-events-none">
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      flow.status === 'active' ? 'bg-emerald-500' :
                      flow.status === 'paused' ? 'bg-amber-500' : 'bg-muted-foreground'
                    }`} />
                    <span className="text-[11px] font-medium text-muted-foreground capitalize">{flow.status}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Empty State / Add New */}
            <div 
              className="group bg-muted/[0.03] rounded-2xl border-2 border-dashed border-border hover:border-foreground/20 hover:bg-background dark:hover:bg-muted/10 dark:hover:border-foreground/30 transition-all p-5 flex flex-col items-center justify-center min-h-[180px] cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              tabIndex={0}
              onClick={onCreateNew}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onCreateNew();
              }}
            >
               <div className="h-12 w-12 rounded-full border-2 border-dashed border-border flex items-center justify-center group-hover:scale-110 group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-all duration-300">
                 <Plus className="h-6 w-6" strokeWidth={1.5} />
               </div>
               <p className="mt-4 font-semibold text-[14px]">Create Blank Flow</p>
               <p className="text-[12px] text-muted-foreground mt-1">Start from scratch with the flows editor</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Separator = ({ className }: { className?: string }) => (
  <div className={`h-px w-full bg-border ${className}`} />
);