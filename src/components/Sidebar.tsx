import React, { useState } from 'react';
import {
  House,
  Bell,
  CircleCheck,
  StickyNote,
  AtSign,
  PhoneCall,
  BarChart2,
  Zap,
  ArrowUpRight,
  GitBranch,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  Command,
  Search,
  Bookmark,
  Settings2,
  LogOut,
  Hexagon,
  Blocks,
  Database } from
'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onOpenCommandPalette: () => void;
  onOpenSearch: () => void;
}
const mainNavigation = [
{
  name: 'Home',
  id: 'dashboard',
  icon: House
},
{
  name: 'Notifications',
  id: 'notifications',
  icon: Bell
},
{
  name: 'Tasks',
  id: 'tasks',
  icon: CircleCheck
},
{
  name: 'Notes',
  id: 'contacts',
  icon: StickyNote
},
{
  name: 'Emails',
  id: 'companies',
  icon: AtSign
},
{
  name: 'Calls',
  id: 'calls',
  icon: PhoneCall
},
{
  name: 'Reports',
  id: 'reports',
  icon: BarChart2
},
{
  name: 'Templates',
  id: 'templates',
  icon: Blocks
}];

export function Sidebar({ activePage, onNavigate, onOpenCommandPalette, onOpenSearch }: SidebarProps) {
  const [automationsOpen, setAutomationsOpen] = useState(true);
  const [favoritesOpen, setFavoritesOpen] = useState(true);
  return (
    <div className="hidden lg:flex lg:flex-col lg:w-[280px] lg:fixed lg:inset-y-0 bg-sidebar border-r border-border">
      {/* Header */}
      <div className="flex items-center justify-between h-14 px-4 flex-shrink-0 mt-2">
        <button className="flex items-center gap-2.5 hover:opacity-70 transition-opacity">
          <div className="w-7 h-7 bg-foreground rounded-md flex items-center justify-center">
            <Hexagon className="h-4 w-4 text-background" strokeWidth={2} />
          </div>
          <span className="font-medium text-[15px] text-foreground tracking-tight">
            Axon
          </span>
          <ChevronDown
            className="h-3.5 w-3.5 text-muted-foreground ml-0.5"
            strokeWidth={2} />
          
        </button>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <PanelLeftClose className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </button>
      </div>

      <div className="px-4 py-3 border-b border-border">
        <div className="flex gap-2">
          <button 
            onClick={onOpenCommandPalette}
            className="flex-1 flex items-center justify-between px-3 py-1.5 bg-background border border-border rounded-md hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Command
                className="h-4 w-4 text-muted-foreground"
                strokeWidth={1.5} />
              
              <span className="text-[13px] font-medium text-foreground">
                Quick Actions
              </span>
            </div>
            <div className="flex items-center justify-center px-1.5 py-0.5 rounded bg-muted text-[11px] font-medium text-muted-foreground border border-border">
              ⌘K
            </div>
          </button>
          <button 
            onClick={onOpenSearch}
            className="flex items-center justify-center px-2.5 py-1.5 bg-background border border-border rounded-md hover:bg-muted/50 transition-colors gap-1.5"
          >
            <Search
              className="h-4 w-4 text-muted-foreground"
              strokeWidth={1.5} />
            
            <div className="flex items-center justify-center px-1.5 py-0.5 rounded bg-muted text-[11px] font-medium text-muted-foreground border border-border">
              /
            </div>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-y-auto py-4 px-3">
        <nav className="space-y-0.5 mb-6">
          {mainNavigation.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.name}
                onClick={() => onNavigate(item.id)}
                className="w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group">
                
                <item.icon
                  className={`mr-3 flex-shrink-0 h-[18px] w-[18px] ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}
                  strokeWidth={1.5} />
                
                <span
                  className={`text-[14px] ${isActive ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                  
                  {item.name}
                </span>
              </button>);

          })}
        </nav>

        {/* Automations Section */}
        <div className="mb-6">
          <button
            onClick={() => setAutomationsOpen(!automationsOpen)}
            className="w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group">
            
            <Zap
              className="mr-3 flex-shrink-0 h-[18px] w-[18px] text-muted-foreground group-hover:text-foreground"
              strokeWidth={1.5} />
            
            <span className="text-[14px] text-muted-foreground group-hover:text-foreground flex-1 text-left">
              Automations
            </span>
            {automationsOpen ?
            <ChevronDown
              className="h-3.5 w-3.5 text-muted-foreground"
              strokeWidth={1.5} /> :


            <ChevronRight
              className="h-3.5 w-3.5 text-muted-foreground"
              strokeWidth={1.5} />

            }
          </button>
          {automationsOpen &&
          <div className="mt-1 ml-4 pl-4 border-l border-border space-y-0.5">
              <button
              onClick={() => onNavigate('sequences')}
              className={`w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group ${activePage === 'sequences' ? 'bg-muted' : ''}`}>
              
                <ArrowUpRight
                className="mr-3 flex-shrink-0 h-[18px] w-[18px] text-muted-foreground group-hover:text-foreground"
                strokeWidth={1.5} />
              
                <span
                className={`text-[13px] ${activePage === 'sequences' ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                
                  Sequences
                </span>
              </button>
              <button
              onClick={() => onNavigate('workflows')}
              className={`w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group ${activePage === 'workflows' ? 'bg-muted' : ''}`}>
              
                <GitBranch
                className="mr-3 flex-shrink-0 h-[18px] w-[18px] text-muted-foreground group-hover:text-foreground"
                strokeWidth={1.5} />
              
                <span
                className={`text-[13px] ${activePage === 'workflows' ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                
                  Flows
                </span>
              </button>
              <button
              onClick={() => onNavigate('run-logs')}
              className={`w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group ${activePage === 'run-logs' ? 'bg-muted' : ''}`}>
              
                <AtSign
                className="mr-3 flex-shrink-0 h-[18px] w-[18px] text-muted-foreground group-hover:text-foreground"
                strokeWidth={1.5} />
              
                <span
                className={`text-[13px] ${activePage === 'run-logs' ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                
                  Run Logs
                </span>
              </button>
              <button
              onClick={() => onNavigate('pql-workflows')}
              className={`w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group ${activePage === 'pql-workflows' ? 'bg-muted' : ''}`}>
              
                <Database
                className="mr-3 flex-shrink-0 h-[18px] w-[18px] text-muted-foreground group-hover:text-foreground"
                strokeWidth={1.5} />
              
                <span
                className={`text-[13px] ${activePage === 'pql-workflows' ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                
                  PQL Workflows
                </span>
              </button>
            </div>
          }
        </div>

        {/* Favorites Section */}
        <div>
          <button
            onClick={() => setFavoritesOpen(!favoritesOpen)}
            className="w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group mb-1">
            
            {favoritesOpen ?
            <ChevronDown
              className="mr-3 flex-shrink-0 h-3.5 w-3.5 text-muted-foreground"
              strokeWidth={1.5} /> :


            <ChevronRight
              className="mr-3 flex-shrink-0 h-3.5 w-3.5 text-muted-foreground"
              strokeWidth={1.5} />

            }
            <span className="text-[13px] text-muted-foreground group-hover:text-foreground flex-1 text-left">
              Favorites
            </span>
          </button>
          {favoritesOpen &&
          <div className="space-y-0.5">
            </div>
          }
        </div>
      </div>

      <div className="flex-shrink-0 p-3 border-t border-border">
        <button 
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center px-3 py-2 rounded-md transition-colors hover:bg-muted group mb-2 ${activePage === 'settings' ? 'bg-muted' : ''}`}
        >
          <Settings2
            className={`mr-3 flex-shrink-0 h-[18px] w-[18px] ${activePage === 'settings' ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}
            strokeWidth={1.5} />
          
          <span className={`text-[14px] ${activePage === 'settings' ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
            Settings
          </span>
        </button>
        <div className="flex items-center px-3 py-2 rounded-md hover:bg-muted transition-colors cursor-pointer group">
          <Avatar className="h-7 w-7">
            <AvatarImage
              src="https://i.pravatar.cc/150?u=sarah"
              alt="Sarah Jenkins" />
            
            <AvatarFallback>SJ</AvatarFallback>
          </Avatar>
          <div className="ml-3 flex-1 min-w-0 text-left">
            <p className="text-[13px] font-medium text-foreground truncate">
              Sarah Jenkins
            </p>
          </div>
          <LogOut
            className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
            strokeWidth={1.5} />
          
        </div>
      </div>
    </div>);

}