import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Dialog, DialogContent } from './ui/Dialog';
import {
  House, Bell, CircleCheck, StickyNote, AtSign, PhoneCall,
  BarChart2, Blocks, ArrowUpRight, GitBranch, ScrollText,
  Settings2, Plus, UserPlus, Mail, CheckSquare, Zap,
  Moon, Sun, ChevronRight, Clock, Search
} from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  subtitle?: string;
  icon: React.ElementType;
  iconColor?: string;
  group: string;
  shortcut?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (page: string) => void;
  activePage: string;
}

const RECENT_PAGES_KEY = 'axon_recent_pages';

export function CommandPalette({ open, onOpenChange, onNavigate, activePage }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [recentPages, setRecentPages] = useState<{ id: string; label: string; icon: React.ElementType }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, [open]);

  // Track recent page visits
  useEffect(() => {
    const pageMap: Record<string, { label: string; icon: React.ElementType }> = {
      dashboard: { label: 'Home', icon: House },
      notifications: { label: 'Notifications', icon: Bell },
      tasks: { label: 'Tasks', icon: CircleCheck },
      contacts: { label: 'Notes', icon: StickyNote },
      companies: { label: 'Emails', icon: AtSign },
      calls: { label: 'Calls', icon: PhoneCall },
      reports: { label: 'Reports', icon: BarChart2 },
      templates: { label: 'Templates', icon: Blocks },
      sequences: { label: 'Sequences', icon: ArrowUpRight },
      workflows: { label: 'Flows', icon: GitBranch },
      'run-logs': { label: 'Run Logs', icon: ScrollText },
      settings: { label: 'Settings', icon: Settings2 },
    };
    if (pageMap[activePage]) {
      const stored: { id: string; label: string; icon: React.ElementType }[] =
        JSON.parse(localStorage.getItem(RECENT_PAGES_KEY) || '[]');
      const filtered = stored.filter((p) => p.id !== activePage);
      const updated = [{ id: activePage, ...pageMap[activePage] }, ...filtered].slice(0, 4);
      localStorage.setItem(RECENT_PAGES_KEY, JSON.stringify(updated.map((p) => ({ id: p.id, label: p.label }))));
      setRecentPages(updated.map((p) => ({ id: p.id, label: p.label, icon: pageMap[p.id]?.icon || House })));
    }
  }, [activePage]);

  const handleNavigate = useCallback((page: string) => {
    onNavigate(page);
    onOpenChange(false);
    setQuery('');
  }, [onNavigate, onOpenChange]);

  const handleToggleTheme = useCallback(() => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    onOpenChange(false);
    setQuery('');
  }, [isDark, onOpenChange]);

  const allCommands: CommandItem[] = [
    // Navigate
    { id: 'nav-home',          label: 'Home',          icon: House,         group: 'Navigate', action: () => handleNavigate('dashboard') },
    { id: 'nav-notifications', label: 'Notifications', icon: Bell,          group: 'Navigate', action: () => handleNavigate('notifications') },
    { id: 'nav-tasks',         label: 'Tasks',         icon: CircleCheck,   group: 'Navigate', action: () => handleNavigate('tasks') },
    { id: 'nav-notes',         label: 'Notes',         icon: StickyNote,    group: 'Navigate', action: () => handleNavigate('contacts') },
    { id: 'nav-emails',        label: 'Emails',        icon: AtSign,        group: 'Navigate', action: () => handleNavigate('companies') },
    { id: 'nav-calls',         label: 'Calls',         icon: PhoneCall,     group: 'Navigate', action: () => handleNavigate('calls') },
    { id: 'nav-reports',       label: 'Reports',       icon: BarChart2,     group: 'Navigate', action: () => handleNavigate('reports') },
    { id: 'nav-templates',     label: 'Templates',     icon: Blocks,        group: 'Navigate', action: () => handleNavigate('templates') },
    { id: 'nav-sequences',     label: 'Sequences',     icon: ArrowUpRight,  group: 'Navigate', action: () => handleNavigate('sequences') },
    { id: 'nav-flows',         label: 'Flows',         icon: GitBranch,     group: 'Navigate', action: () => handleNavigate('workflows') },
    { id: 'nav-runlogs',       label: 'Run Logs',      icon: ScrollText,    group: 'Navigate', action: () => handleNavigate('run-logs') },
    { id: 'nav-settings',      label: 'Settings',      icon: Settings2,     group: 'Navigate', action: () => handleNavigate('settings') },
    // Create
    { id: 'create-contact',    label: 'New Contact',   subtitle: 'Add a contact to your CRM',  icon: UserPlus,    iconColor: 'text-blue-500',    group: 'Create', action: () => handleNavigate('contacts') },
    { id: 'create-task',       label: 'New Task',      subtitle: 'Create and assign a task',   icon: CheckSquare, iconColor: 'text-emerald-500', group: 'Create', action: () => handleNavigate('tasks') },
    { id: 'create-email',      label: 'Compose Email', subtitle: 'Draft a new email',          icon: Mail,        iconColor: 'text-violet-500',  group: 'Create', action: () => handleNavigate('companies') },
    { id: 'create-flow',       label: 'New Flow',      subtitle: 'Build an automation flow',   icon: Zap,         iconColor: 'text-amber-500',   group: 'Create', action: () => handleNavigate('workflows') },
    { id: 'create-sequence',   label: 'New Sequence',  subtitle: 'Set up an email sequence',   icon: Plus,        iconColor: 'text-rose-500',    group: 'Create', action: () => handleNavigate('sequences') },
    // Settings
    { id: 'toggle-theme', label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode', icon: isDark ? Sun : Moon, group: 'Settings', action: handleToggleTheme },
    { id: 'open-settings', label: 'Open Settings', icon: Settings2, group: 'Settings', action: () => handleNavigate('settings') },
  ];

  const filtered = query.trim() === ''
    ? allCommands
    : allCommands.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(query.toLowerCase()) ||
          cmd.subtitle?.toLowerCase().includes(query.toLowerCase()) ||
          cmd.group.toLowerCase().includes(query.toLowerCase())
      );

  // Group the results
  const groups = filtered.reduce<Record<string, CommandItem[]>>((acc, cmd) => {
    if (!acc[cmd.group]) acc[cmd.group] = [];
    acc[cmd.group].push(cmd);
    return acc;
  }, {});

  // Flat index for keyboard nav
  const flatItems = filtered;

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, flatItems.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      flatItems[activeIndex]?.action();
    } else if (e.key === 'Escape') {
      onOpenChange(false);
      setQuery('');
    }
  }, [flatItems, activeIndex, onOpenChange]);

  // Scroll active item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const groupOrder = ['Navigate', 'Create', 'Settings'];
  const orderedGroups = groupOrder.filter((g) => groups[g]);

  let globalIndex = 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="p-0 gap-0 max-w-[560px] overflow-hidden border-border shadow-2xl"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="h-4 w-4 text-muted-foreground flex-shrink-0" strokeWidth={1.5} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent outline-none text-[14px] text-foreground placeholder:text-muted-foreground"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-muted-foreground hover:text-foreground transition-colors text-[11px] border border-border rounded px-1.5 py-0.5"
            >
              Clear
            </button>
          )}
          <kbd className="text-[11px] text-muted-foreground border border-border rounded px-1.5 py-0.5 font-mono hidden sm:flex items-center gap-0.5">
            Esc
          </kbd>
        </div>

        {/* Recent Pages — only shown when no query */}
        {query === '' && recentPages.length > 0 && (
          <div className="px-3 pt-3 pb-1">
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider px-2 mb-1.5 flex items-center gap-1.5">
              <Clock className="h-3 w-3" /> Recent
            </p>
            <div className="flex flex-wrap gap-1.5 px-1">
              {recentPages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => handleNavigate(page.id)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted hover:bg-muted/80 text-[12px] text-foreground transition-colors border border-border/50"
                >
                  <page.icon className="h-3 w-3 text-muted-foreground" strokeWidth={1.5} />
                  {page.label}
                </button>
              ))}
            </div>
            <div className="h-px bg-border mt-3" />
          </div>
        )}

        {/* Command Groups */}
        <div ref={listRef} className="overflow-y-auto max-h-[360px] pb-2">
          {flatItems.length === 0 ? (
            <div className="py-14 text-center text-muted-foreground">
              <Search className="h-8 w-8 mx-auto mb-3 opacity-30" strokeWidth={1.5} />
              <p className="text-[13px]">No commands found for "<span className="font-medium">{query}</span>"</p>
            </div>
          ) : (
            orderedGroups.map((groupName) => {
              const items = groups[groupName];
              return (
                <div key={groupName} className="px-3 pt-3">
                  <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider px-2 mb-1">
                    {groupName}
                  </p>
                  {items.map((cmd) => {
                    const idx = globalIndex++;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={cmd.id}
                        data-index={idx}
                        onClick={cmd.action}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left group ${
                          isActive ? 'bg-muted' : 'hover:bg-muted/50'
                        }`}
                      >
                        <div className={`flex-shrink-0 h-7 w-7 rounded-md flex items-center justify-center ${
                          isActive ? 'bg-background border border-border' : 'bg-muted/60'
                        }`}>
                          <cmd.icon
                            className={`h-3.5 w-3.5 ${cmd.iconColor || 'text-muted-foreground'}`}
                            strokeWidth={1.5}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-foreground truncate">{cmd.label}</p>
                          {cmd.subtitle && (
                            <p className="text-[11px] text-muted-foreground truncate">{cmd.subtitle}</p>
                          )}
                        </div>
                        {isActive && (
                          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" strokeWidth={1.5} />
                        )}
                        {cmd.shortcut && (
                          <kbd className="text-[10px] text-muted-foreground border border-border rounded px-1 py-0.5 font-mono hidden sm:block">
                            {cmd.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2 border-t border-border flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1"><kbd className="border border-border rounded px-1 font-mono">↑↓</kbd> Navigate</span>
          <span className="flex items-center gap-1"><kbd className="border border-border rounded px-1 font-mono">↵</kbd> Select</span>
          <span className="flex items-center gap-1"><kbd className="border border-border rounded px-1 font-mono">Esc</kbd> Close</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
