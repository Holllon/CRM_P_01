import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Dialog, DialogContent } from './ui/Dialog';
import {
  Search,
  User,
  GitBranch,
  ScrollText,
  Clock,
  ArrowRight,
  SearchX,
  Building2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'contact' | 'flow' | 'log' | 'company';
  title: string;
  subtitle: string;
  status?: 'success' | 'error' | 'active' | 'paused';
  time?: string;
}

interface GlobalSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (page: string, id?: string) => void;
}

const mockResults: SearchResult[] = [
  { id: 'c1', type: 'contact', title: 'John Smith', subtitle: 'Acme Corp • Decision Maker' },
  { id: 'c2', type: 'contact', title: 'Sarah Jenkins', subtitle: 'Basepoint • Admin' },
  { id: 'p1', type: 'company', title: 'Acme Corp', subtitle: 'Technology • Enterprise' },
  { id: 'p2', type: 'company', title: 'Startups Inc', subtitle: 'SaaS • Growth' },
  { id: 'f1', type: 'flow', title: 'Lead Grading & Routing', subtitle: 'Automations', status: 'active' },
  { id: 'f2', type: 'flow', title: 'Churn Risk Alert', subtitle: 'Automations', status: 'paused' },
  { id: 'l1', type: 'log', title: 'log-1029', subtitle: 'Lead Grading & Routing', status: 'success', time: '2 mins ago' },
  { id: 'l2', type: 'log', title: 'log-1027', subtitle: 'High-Priority Ticket Alert', status: 'error', time: '1 hour ago' },
];

export function GlobalSearch({ open, onOpenChange, onNavigate }: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  const filtered = query.trim() === ''
    ? []
    : mockResults.filter(
        (res) =>
          res.title.toLowerCase().includes(query.toLowerCase()) ||
          res.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          res.type.toLowerCase().includes(query.toLowerCase())
      );

  const groups = filtered.reduce<Record<string, SearchResult[]>>((acc, res) => {
    const groupName = res.type.charAt(0).toUpperCase() + res.type.slice(1) + 's';
    if (!acc[groupName]) acc[groupName] = [];
    acc[groupName].push(res);
    return acc;
  }, {});

  const flatItems = filtered;

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelect = (res: SearchResult) => {
    if (res.type === 'flow') onNavigate('workflows');
    else if (res.type === 'log') onNavigate('run-logs');
    else if (res.type === 'contact') onNavigate('contacts');
    else if (res.type === 'company') onNavigate('companies');
    onOpenChange(false);
  };

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, flatItems.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (flatItems[activeIndex]) handleSelect(flatItems[activeIndex]);
    } else if (e.key === 'Escape') {
      onOpenChange(false);
    }
  }, [flatItems, activeIndex, onOpenChange]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'contact': return User;
      case 'flow': return GitBranch;
      case 'log': return ScrollText;
      case 'company': return Building2;
      default: return Search;
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === 'success' || status === 'active') return <CheckCircle2 className="h-3 w-3 text-emerald-500" />;
    if (status === 'error' || status === 'paused') return <AlertCircle className="h-3 w-3 text-rose-500" />;
    return null;
  };

  let globalIndex = 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="p-0 gap-0 max-w-[640px] overflow-hidden border-border shadow-2xl"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
          <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" strokeWidth={1.5} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search contacts, flows, logs..."
            className="flex-1 bg-transparent outline-none text-[16px] text-foreground placeholder:text-muted-foreground"
          />
          <kbd className="text-[11px] text-muted-foreground border border-border rounded px-1.5 py-0.5 font-mono flex items-center gap-0.5">
            Esc
          </kbd>
        </div>

        <div ref={listRef} className="overflow-y-auto max-h-[440px] pb-2">
          {query.trim() === '' ? (
            <div className="py-20 text-center text-muted-foreground">
              <Search className="h-10 w-10 mx-auto mb-4 opacity-20" strokeWidth={1.5} />
              <p className="text-[14px]">Start typing to search across your CRM</p>
            </div>
          ) : flatItems.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              <SearchX className="h-10 w-10 mx-auto mb-4 opacity-20" strokeWidth={1.5} />
              <p className="text-[14px]">No results found for "{query}"</p>
            </div>
          ) : (
            Object.entries(groups).map(([groupName, items]) => (
              <div key={groupName} className="px-3 pt-3">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest px-3 mb-1.5">
                  {groupName}
                </p>
                {items.map((res) => {
                  const idx = globalIndex++;
                  const isActive = idx === activeIndex;
                  const Icon = getTypeIcon(res.type);
                  return (
                    <button
                      key={res.id}
                      data-index={idx}
                      onClick={() => handleSelect(res)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-colors text-left group ${
                        isActive ? 'bg-muted' : 'hover:bg-muted/50'
                      }`}
                    >
                      <div className={`flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center ${
                        isActive ? 'bg-background shadow-sm border border-border' : 'bg-muted/60'
                      }`}>
                        <Icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-[14px] font-medium text-foreground truncate">{res.title}</p>
                          {res.status && getStatusIcon(res.status)}
                        </div>
                        <p className="text-[12px] text-muted-foreground truncate">{res.subtitle}</p>
                      </div>
                      {res.time && (
                        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground mr-2">
                          <Clock className="h-3 w-3" strokeWidth={1.5} />
                          {res.time}
                        </div>
                      )}
                      <ArrowRight className={`h-4 w-4 text-muted-foreground transition-transform ${
                        isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                      }`} strokeWidth={1.5} />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="px-4 py-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground bg-muted/[0.02]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><kbd className="border border-border rounded px-1 font-mono">↑↓</kbd> Navigate</span>
            <span className="flex items-center gap-1"><kbd className="border border-border rounded px-1 font-mono">↵</kbd> Open result</span>
          </div>
          <p>Global Search v1.0</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
