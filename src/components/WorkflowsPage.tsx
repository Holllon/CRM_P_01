import React, { useState } from 'react';
import { WorkflowsList } from './WorkflowsList';
import { WorkflowTemplates } from './WorkflowTemplates';
import { WorkflowCanvas } from './WorkflowCanvas';
import { PublishDialog } from './PublishDialog';
import { WorkflowMonitor } from './WorkflowMonitor';
type ViewState = 'list' | 'builder' | 'monitor';
export function WorkflowsPage() {
  const [view, setView] = useState<ViewState>('list');
  const [workflowId, setWorkflowId] = useState<string | null>(null);
  // Dialog states
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  // Navigation handlers
  const handleCreateNew = () => {
    setTemplatesOpen(true);
  };
  const handleSelectTemplate = (id: string) => {
    setTemplatesOpen(false);
    setWorkflowId(id);
    setView('builder');
  };
  const handleOpenBuilder = (id: string) => {
    setWorkflowId(id);
    setView('builder');
  };
  const handleOpenMonitor = (id: string) => {
    setWorkflowId(id);
    setView('monitor');
  };
  const handleBackToList = () => {
    setView('list');
    setWorkflowId(null);
  };
  const handlePublishConfirm = () => {
    setPublishOpen(false);
    // In a real app, this would save and activate the workflow
    // Then redirect to the monitor view
    if (workflowId) {
      handleOpenMonitor(workflowId);
    }
  };
  return (
    <div className="h-full bg-background relative">
      {/* Main Views */}
      {view === 'list' &&
      <WorkflowsList
        onCreateNew={handleCreateNew}
        onOpenBuilder={handleOpenBuilder}
        onOpenMonitor={handleOpenMonitor} />

      }

      {view === 'builder' && workflowId &&
      <WorkflowCanvas
        workflowId={workflowId}
        onBack={handleBackToList}
        onPublish={() => setPublishOpen(true)} />

      }

      {view === 'monitor' && workflowId &&
      <WorkflowMonitor workflowId={workflowId} onBack={handleBackToList} />
      }

      {/* Dialogs */}
      <WorkflowTemplates
        open={templatesOpen}
        onOpenChange={setTemplatesOpen}
        onSelectTemplate={handleSelectTemplate} />
      

      <PublishDialog
        open={publishOpen}
        onOpenChange={setPublishOpen}
        onConfirm={handlePublishConfirm} />
      
    </div>);

}