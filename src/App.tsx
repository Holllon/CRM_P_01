import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardHeader } from './components/DashboardHeader';
import { KpiCards } from './components/KpiCards';
import { RevenueChart } from './components/RevenueChart';
import { RecentDeals } from './components/RecentDeals';
import { PipelineSummary } from './components/PipelineSummary';
import { RecentActivity } from './components/RecentActivity';
import { CallsPage } from './components/CallsPage';
import { TemplatesPage } from './components/TemplatesPage';
import { WorkflowsPage } from './components/WorkflowsPage';
import { NotificationsPage } from './components/NotificationsPage';
import { TasksPage } from './components/TasksPage';
import { NotesPage } from './components/NotesPage';
import { FlowLogsPage } from './components/FlowLogsPage';
import { EmailsPage } from './components/EmailsPage';
import { SettingsPage } from './components/SettingsPage';
import { SequencesPage } from './components/SequencesPage';
import { CommandPalette } from './components/CommandPalette';
import { GlobalSearch } from './components/GlobalSearch';
import { ReportsPage } from './components/ReportsPage';
import { PQLWorkflowsPage } from './components/PQLWorkflowsPage';
export function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      // ⌘K or Ctrl+K for Command Palette
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCmdPaletteOpen((open) => !open);
      }
      // / for Global Search
      if (e.key === '/' && !cmdPaletteOpen && !searchOpen) {
        if (
          document.activeElement?.tagName === 'INPUT' ||
          document.activeElement?.tagName === 'TEXTAREA' ||
          (document.activeElement as HTMLElement)?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [cmdPaletteOpen, searchOpen]);
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar 
        activePage={activePage} 
        onNavigate={setActivePage} 
        onOpenCommandPalette={() => setCmdPaletteOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <CommandPalette 
        open={cmdPaletteOpen} 
        onOpenChange={setCmdPaletteOpen} 
        onNavigate={setActivePage}
        activePage={activePage}
      />

      <GlobalSearch 
        open={searchOpen} 
        onOpenChange={setSearchOpen} 
        onNavigate={setActivePage}
      />

      <div className="flex-1 flex flex-col lg:pl-[280px] min-w-0">
        <DashboardHeader activePage={activePage} />

        <main className="flex-1 overflow-hidden relative">
          {activePage === 'dashboard' ?
          <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto space-y-8">
                <KpiCards />

                <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
                  <div className="xl:col-span-3 space-y-8">
                    <RevenueChart />
                    <RecentDeals />
                  </div>

                  <div className="xl:col-span-2 space-y-8">
                    <PipelineSummary />
                    <RecentActivity />
                  </div>
                </div>
              </div>
            </div> :
          activePage === 'notifications' ?
          <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                <NotificationsPage />
              </div>
            </div> :
          activePage === 'tasks' ?
          <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                <TasksPage />
              </div>
            </div> :
          activePage === 'contacts' ?
          <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                <NotesPage />
              </div>
            </div> :
          activePage === 'companies' ?
          <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                <EmailsPage />
              </div>
            </div> :
          activePage === 'calls' ?
          <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto h-full">
                <CallsPage />
              </div>
            </div> :
          activePage === 'templates' ?
          <div className="h-full w-full">
              <TemplatesPage />
            </div> :
          activePage === 'workflows' ?
          <div className="h-full w-full">
              <WorkflowsPage />
            </div> :
          activePage === 'run-logs' ?
          <div className="h-full w-full">
              <FlowLogsPage onNavigate={setActivePage} />
            </div> :
          activePage === 'settings' ?
          <div className="h-full w-full">
              <SettingsPage />
            </div> :
          activePage === 'sequences' ?
          <div className="h-full w-full">
              <SequencesPage />
            </div> :
          activePage === 'reports' ?
          <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
              <ReportsPage />
            </div> :
          activePage === 'pql-workflows' ?
          <div className="h-full w-full">
              <PQLWorkflowsPage />
            </div> :

          <div className="flex items-center justify-center h-full text-muted-foreground">
              Page under construction
            </div>
          }
        </main>
      </div>
    </div>);

}