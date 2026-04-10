import React from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Plus, Search, StickyNote, Clock } from 'lucide-react';
const notes = [
{
  id: 1,
  title: 'Q2 Pipeline Review Notes',
  preview:
  'Key takeaways from the pipeline review: focus on mid-market expansion, improve demo-to-close ratio...',
  updated: '2 hours ago',
  tag: 'Sales'
},
{
  id: 2,
  title: 'Acme Corp — Discovery Call',
  preview:
  'Pain points: manual reporting, no CRM integration. Decision maker: VP of Ops. Budget: $40-60K...',
  updated: '5 hours ago',
  tag: 'Deals'
},
{
  id: 3,
  title: 'Product Feedback — CloudSync',
  preview:
  'Feature requests: bulk import, API webhooks, custom dashboards. Willing to beta test...',
  updated: 'Yesterday',
  tag: 'Product'
},
{
  id: 4,
  title: 'Team Standup — Apr 7',
  preview:
  'Sarah: closing Globex this week. Jake: demo with Initech tomorrow. Maria: onboarding 2 new accounts...',
  updated: 'Yesterday',
  tag: 'Internal'
},
{
  id: 5,
  title: 'Competitor Analysis — RivalCRM',
  preview:
  'Strengths: lower price point, simpler UI. Weaknesses: no automation, limited integrations...',
  updated: '3 days ago',
  tag: 'Strategy'
},
{
  id: 6,
  title: 'Onboarding Playbook Draft',
  preview:
  'Step 1: Welcome email + intro call. Step 2: Data migration support. Step 3: Training session...',
  updated: '5 days ago',
  tag: 'Ops'
}];

export function NotesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Notes</h1>
          <p className="text-[13px] text-muted-foreground mt-1">
            {notes.length} notes
          </p>
        </div>
        <Button className="gap-2" size="sm">
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          New Note
        </Button>
      </div>

      <div className="relative max-w-xs">
        <Search
          className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
          strokeWidth={1.5} />
        
        <Input placeholder="Search notes..." className="pl-9 h-9 text-[13px]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notes.map((note) =>
        <div
          key={note.id}
          className="border border-border rounded-lg p-5 hover:border-foreground/20 transition-all cursor-pointer hover:shadow-sm bg-card group">
          
            <div className="flex items-start justify-between mb-2">
              <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center">
                <StickyNote
                className="h-4 w-4 text-muted-foreground"
                strokeWidth={1.5} />
              
              </div>
              <span className="text-[11px] text-muted-foreground px-2 py-0.5 rounded-full bg-muted">
                {note.tag}
              </span>
            </div>
            <h3 className="text-[14px] font-medium mb-1.5 group-hover:text-foreground">
              {note.title}
            </h3>
            <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2 mb-3">
              {note.preview}
            </p>
            <div className="flex items-center gap-1 text-[12px] text-muted-foreground">
              <Clock className="h-3 w-3" strokeWidth={1.5} />
              {note.updated}
            </div>
          </div>
        )}
      </div>
    </div>);

}