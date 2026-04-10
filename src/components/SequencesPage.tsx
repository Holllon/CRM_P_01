import React from 'react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { 
  Users, 
  Search, 
  MoreHorizontal, 
  Filter, 
  ArrowRight,
  TrendingUp,
  LayoutGrid,
  MailQuestion
} from 'lucide-react';
import { Input } from './ui/Input';

const mockSequences = [
  {
    id: 1,
    name: "Enterprise Outbound - Q2",
    status: "active",
    type: "Email + LinkedIn",
    sent: 1240,
    openRate: "42.1%",
    replyRate: "12.4%",
    lastUpdated: "2 mins ago",
    owner: "Alex M."
  },
  {
    id: 2,
    name: "Onboarding Series (Self-Serve)",
    status: "active",
    type: "Email",
    sent: 8432,
    openRate: "68.2%",
    replyRate: "4.1%",
    lastUpdated: "5 hours ago",
    owner: "Sarah J."
  },
  {
    id: 3,
    name: "Churn Prevention: Low Usage",
    status: "paused",
    type: "Email + Call Task",
    sent: 341,
    openRate: "51.0%",
    replyRate: "8.2%",
    lastUpdated: "1 day ago",
    owner: "Mike T."
  },
  {
    id: 4,
    name: "Event Follow-up: SaaStr 2026",
    status: "draft",
    type: "Email",
    sent: 0,
    openRate: "-",
    replyRate: "-",
    lastUpdated: "Just now",
    owner: "Alex M."
  }
];

export function SequencesPage() {
  return (
    <div className="flex flex-col h-full bg-background overflow-hidden relative">
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-5 border-b border-border bg-background">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
             <div className="h-8 w-8 rounded bg-muted/60 flex items-center justify-center border border-border">
               <ArrowRight className="h-4 w-4 text-foreground" strokeWidth={1.5} />
             </div>
             <div>
               <h1 className="text-lg font-semibold tracking-tight leading-none">Sequences</h1>
               <p className="text-[12px] text-muted-foreground mt-1">Multi-step outreach campaigns.</p>
             </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="h-9 px-3 gap-2 text-[13px]">
              <TrendingUp className="h-4 w-4" />
              Analytics
            </Button>
            <Button className="h-9 px-4 text-[13px]">
              Create Sequence
            </Button>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex-shrink-0 px-6 py-3 border-b border-border bg-muted/[0.01]">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-2 flex-1">
             <div className="relative group w-64">
               <Search className="absolute left-2.5 top-2 h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
               <Input 
                 placeholder="Search sequences..." 
                 className="pl-9 h-8 text-[13px] bg-background border-transparent hover:border-border focus-visible:ring-0 focus-visible:border-border transition-all shadow-none" 
               />
             </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-border rounded-md p-0.5 bg-background">
               <button className="px-2.5 py-1 text-[12px] font-medium bg-muted rounded shadow-sm text-foreground">List</button>
               <button className="px-2.5 py-1 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors">Board</button>
            </div>
            <Button variant="outline" size="icon" className="h-8 w-8 ml-2" aria-label="Filter sequences">
              <Filter className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="flex-1 overflow-auto bg-background px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="border border-border rounded-lg overflow-hidden bg-background shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-4 py-2.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider w-[250px]">Sequence Name</th>
                  <th className="px-4 py-2.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-4 py-2.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                  <th className="px-4 py-2.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Owner</th>
                  <th className="px-4 py-2.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider text-right">Sent</th>
                  <th className="px-4 py-2.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider text-right">Open Rate</th>
                  <th className="px-4 py-2.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider text-right">Reply Rate</th>
                  <th className="px-4 py-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockSequences.length > 0 ? (
                  mockSequences.map((seq) => (
                    <tr 
                      key={seq.id} 
                      className="transition-colors cursor-pointer group hover:bg-neutral-200/50 dark:hover:bg-muted/50 [&>td:first-child]:rounded-l-md [&>td:last-child]:rounded-r-md"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') console.log('Open sequence', seq.id);
                      }}
                    >
                      <td className="px-4 py-3">
                        <span className="text-[13px] font-medium text-foreground group-hover:text-blue-500 transition-colors">
                          {seq.name}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${
                            seq.status === 'active' ? 'bg-emerald-500' :
                            seq.status === 'paused' ? 'bg-amber-500' : 'bg-muted-foreground'
                          }`} />
                          <span className="text-[12px] text-muted-foreground capitalize">{seq.status}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[12px] text-muted-foreground">{seq.type}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-5 w-5 rounded-full bg-muted border border-border flex items-center justify-center text-[9px] font-medium">
                            {seq.owner.charAt(0)}
                          </div>
                          <span className="text-[12px] text-muted-foreground">{seq.owner}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-[13px] font-mono text-foreground">{seq.sent.toLocaleString()}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-[13px] font-mono text-foreground">{seq.openRate}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-[13px] font-mono font-medium text-foreground">{seq.replyRate}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none" aria-label={`Actions for ${seq.name}`}>
                          <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-4 py-16 text-center">
                      <div className="flex items-center justify-center mb-4">
                        <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                          <MailQuestion className="h-6 w-6 text-muted-foreground opacity-60" />
                        </div>
                      </div>
                      <h3 className="text-[14px] font-medium mb-1">No sequences found</h3>
                      <p className="text-[13px] text-muted-foreground">It looks like you haven't created any outreach sequences yet.</p>
                      <Button className="mt-4 h-9 px-4 text-[13px]" onClick={() => console.log('Create new sequence clicked')}>
                        Create Sequence
                      </Button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="flex items-center justify-between mt-4">
             <p className="text-[12px] text-muted-foreground">4 sequences</p>
          </div>
        </div>
      </div>
    </div>
  );
}
