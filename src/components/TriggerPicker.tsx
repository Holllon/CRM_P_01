import React, { useState } from 'react';
import { ScrollArea } from './ui/ScrollArea';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import {
  Search,
  X,
  FileText,
  Clock,
  MessageSquare,
  AlertCircle,
  UserPlus,
  Zap,
  Mail,
  Calendar,
  Briefcase,
  ChevronRight } from
'lucide-react';
interface TriggerPickerProps {
  onClose: () => void;
  onSelectTrigger: (triggerId: string) => void;
}
const triggerCategories = [
{
  name: 'CRM Events',
  items: [
  {
    id: 'trg-1',
    name: 'Record Created',
    icon: FileText,
    description: 'When a new contact, company, or deal is added.'
  },
  {
    id: 'trg-2',
    name: 'Record Updated',
    icon: FileText,
    description: 'When a field on a record changes.'
  },
  {
    id: 'trg-3',
    name: 'Stage Changed',
    icon: Zap,
    description: 'When a deal moves to a new pipeline stage.'
  }]

},
{
  name: 'Time & Schedule',
  items: [
  {
    id: 'trg-4',
    name: 'Scheduled Time',
    icon: Clock,
    description: 'Run workflow on a recurring schedule.'
  },
  {
    id: 'trg-5',
    name: 'Date Reached',
    icon: Calendar,
    description: 'Trigger based on a date field (e.g., renewal date).'
  }]

},
{
  name: 'Communication',
  items: [
  {
    id: 'trg-6',
    name: 'Email Received',
    icon: Mail,
    description: 'When an email matches specific criteria.'
  },
  {
    id: 'trg-7',
    name: 'Meeting Ended',
    icon: MessageSquare,
    description: 'After a scheduled meeting concludes.'
  }]

},
{
  name: 'Integrations',
  items: [
  {
    id: 'trg-8',
    name: 'Webhook Received',
    icon: Zap,
    description: 'Trigger from an external application via webhook.'
  },
  {
    id: 'trg-9',
    name: 'Support Ticket Created',
    icon: AlertCircle,
    description: 'When a new ticket is opened in your helpdesk.'
  }]

}];

export function TriggerPicker({
  onClose,
  onSelectTrigger
}: TriggerPickerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredCategories = triggerCategories.
  map((category) => ({
    ...category,
    items: category.items.filter(
      (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).
  filter((category) => category.items.length > 0);
  return (
    <div className="w-[360px] border-l border-border bg-background flex flex-col h-full">
      <div className="flex-shrink-0 p-4 border-b border-border">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-[15px] font-medium leading-tight">
              Choose a Trigger
            </h3>
            <p className="text-[12px] text-muted-foreground mt-0.5">
              What should start this workflow?
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 -mr-2"
            onClick={onClose}>
            
            <X className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        </div>

        <div className="relative">
          <Search
            className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
            strokeWidth={1.5} />
          
          <Input
            placeholder="Search triggers..."
            className="pl-9 h-9 text-[13px]"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} />
          
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {filteredCategories.map((category, idx) =>
          <div key={idx} className="space-y-2">
              <h4 className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider px-1">
                {category.name}
              </h4>
              <div className="space-y-1">
                {category.items.map((item) =>
              <button
                key={item.id}
                className="w-full flex items-start gap-3 p-2.5 rounded-md hover:bg-muted/50 transition-colors text-left group"
                onClick={() => onSelectTrigger(item.id)}>
                
                    <div className="h-8 w-8 rounded-md border border-border bg-background flex items-center justify-center flex-shrink-0 group-hover:border-foreground/20 transition-colors">
                      <item.icon
                    className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors"
                    strokeWidth={1.5} />
                  
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-[13px] font-medium text-foreground mb-0.5">
                        {item.name}
                      </h5>
                      <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <ChevronRight
                  className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-2 flex-shrink-0"
                  strokeWidth={1.5} />
                
                  </button>
              )}
              </div>
            </div>
          )}

          {filteredCategories.length === 0 &&
          <div className="text-center py-8">
              <p className="text-[13px] text-muted-foreground">
                No triggers found matching "{searchQuery}"
              </p>
            </div>
          }
        </div>
      </ScrollArea>
    </div>);

}