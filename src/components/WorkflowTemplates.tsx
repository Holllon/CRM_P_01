import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/Dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { ScrollArea } from './ui/ScrollArea';
import { Badge } from './ui/Badge';
import {
  Search,
  Sparkles,
  Zap,
  Mail,
  MessageSquare,
  UserPlus,
  AlertCircle,
  Calendar,
  FileText,
  Briefcase,
  ArrowRight,
  X,
  CreditCard,
  Network
} from 'lucide-react';

interface FlowTemplatesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectTemplate: (templateId: string) => void;
}

const categories = ['All', 'Sales', 'Marketing', 'Support', 'Operations', 'Finance'];

const templates = [
  {
    id: 't-1',
    title: 'Lead Grading & Routing',
    description: 'Score new leads based on enrichment data and assign them to the correct territory rep.',
    category: 'Sales',
    icon: Network,
    popular: true,
    accent: 'bg-violet-500'
  },
  {
    id: 't-2',
    title: 'Post-Demo Follow Up Sequence',
    description: 'Send a personalized drip campaign and create tasks for the sales rep after a demo.',
    category: 'Sales',
    icon: Calendar,
    popular: true,
    accent: 'bg-blue-500'
  },
  {
    id: 't-3',
    title: 'Onboarding Check-in',
    description: 'Trigger emails and CSM tasks on day 1, 7, and 14 for new customers.',
    category: 'Operations',
    icon: UserPlus,
    popular: false,
    accent: 'bg-emerald-500'
  },
  {
    id: 't-4',
    title: 'High-Priority Ticket Alert',
    description: 'Instantly notify the #engineering Slack channel when a critical ticket is opened.',
    category: 'Support',
    icon: AlertCircle,
    popular: true,
    accent: 'bg-rose-500'
  },
  {
    id: 't-5',
    title: 'Overdue Invoice Reminder',
    description: 'Send automated email reminders at 3, 7, and 14 days past the invoice due date.',
    category: 'Finance',
    icon: CreditCard,
    popular: false,
    accent: 'bg-amber-500'
  },
  {
    id: 't-6',
    title: 'NPS Survey Trigger',
    description: 'Send a feedback request exactly 30 days after a successful deal close.',
    category: 'Marketing',
    icon: MessageSquare,
    popular: false,
    accent: 'bg-sky-500'
  }
];

export function WorkflowTemplates({
  open,
  onOpenChange,
  onSelectTemplate
}: FlowTemplatesModalProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = templates.filter((t) => {
    const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-5xl w-[90vw] h-[85vh] flex flex-col p-0 gap-0 overflow-hidden bg-background border-border shadow-2xl"
        showCloseButton={false}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-5 border-b border-border bg-muted/[0.02]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Create a New Flow
            </h2>
            <p className="text-[14px] text-muted-foreground mt-1">
              Start with a pre-configured template or build your automation from scratch.
            </p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-md p-1.5"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <div className="w-[260px] border-r border-border bg-sidebar flex flex-col flex-shrink-0 relative">
            <div className="p-5 border-b border-border relative z-10">
              <Button
                className="w-full justify-start gap-2.5 h-11 text-[14px] font-medium bg-foreground text-background hover:bg-foreground/90 shadow-sm"
                onClick={() => onSelectTemplate('scratch')}
              >
                <div className="h-6 w-6 rounded-md bg-background/20 flex items-center justify-center -ml-1">
                  <Zap className="h-3.5 w-3.5 text-background" strokeWidth={2} />
                </div>
                Start from scratch
              </Button>
            </div>
            <ScrollArea className="flex-1 relative z-10">
              <div className="p-5 pt-6 space-y-1">
                <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-4 px-2">
                  Browse by Category
                </h3>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-[13px] transition-all flex items-center justify-between group ${
                      activeCategory === category
                        ? 'bg-foreground text-background font-medium shadow-sm'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground font-medium'
                    }`}
                  >
                    {category}
                    {activeCategory === category && (
                      <ArrowRight className="h-3.5 w-3.5" opacity={0.6} />
                    )}
                  </button>
                ))}
              </div>
            </ScrollArea>
            {/* Soft shadow edge */}
            <div className="absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-border to-transparent shadow-[1px_0_10px_rgba(0,0,0,0.05)] pointer-events-none" />
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col bg-muted/[0.01] min-w-0 relative">
            <div className="p-8 pb-0 flex-shrink-0">
              <div className="relative max-w-lg mb-6 group">
                <Search
                  className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-foreground transition-colors"
                  strokeWidth={1.5}
                />
                <Input
                  placeholder="Search templates by keyword..."
                  className="pl-10 h-10 bg-background border-border rounded-full shadow-sm focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-foreground/10 text-[14px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-8 pt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {filteredTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="group flex flex-col bg-background border border-border rounded-xl p-5 hover:border-foreground/20 hover:shadow-lg hover:shadow-foreground/[0.03] dark:hover:bg-muted/10 dark:hover:border-foreground/30 dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-200 cursor-pointer relative overflow-hidden"
                      onClick={() => onSelectTemplate(template.id)}
                    >
                      {/* Popular badge */}
                      {template.popular && (
                        <div className="absolute top-4 right-4 flex items-center gap-1 bg-amber-50 text-amber-600 border border-amber-100 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          <Sparkles className="h-3 w-3" /> Popular
                        </div>
                      )}

                      <div className="flex items-start mb-4">
                        <div className={`h-12 w-12 rounded-xl ${template.accent} bg-opacity-10 flex items-center justify-center transition-transform group-hover:scale-105 group-hover:shadow-sm`}>
                          <template.icon
                            className={`h-6 w-6 ${template.accent.replace('bg-', 'text-')}`}
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>

                      <h4 className="text-[16px] font-semibold tracking-tight mb-2 group-hover:text-blue-600 transition-colors">
                        {template.title}
                      </h4>
                      <p className="text-[13px] text-muted-foreground leading-relaxed flex-1 mb-5 min-h-[40px]">
                        {template.description}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/40">
                        <Badge
                          variant="secondary"
                          className="font-medium text-[11px] text-muted-foreground bg-muted/50 border-border"
                        >
                          {template.category}
                        </Badge>
                        <span className="text-[13px] font-medium text-muted-foreground group-hover:text-foreground flex items-center gap-1.5 transition-colors">
                          Use Template
                          <ArrowRight
                            className="h-4 w-4 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                            strokeWidth={2}
                          />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredTemplates.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
                    <div className="h-16 w-16 rounded-2xl bg-muted/50 border border-border flex items-center justify-center mb-5">
                      <Search
                        className="h-8 w-8 text-muted-foreground"
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="text-[16px] font-semibold mb-2">
                      No templates found
                    </h3>
                    <p className="text-[14px] text-muted-foreground max-w-sm">
                      We couldn't find any templates matching "{searchQuery}". Try a different keyword or category.
                    </p>
                    <Button 
                      variant="outline" 
                      className="mt-6 font-medium"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('All');
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}