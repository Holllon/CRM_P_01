import React, { useEffect, useState } from 'react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { ScrollArea } from './ui/ScrollArea';
import {
  ZoomIn,
  ZoomOut,
  MousePointer2,
  Hand,
  Play,
  Save,
  Rocket,
  ArrowLeft,
  MoreHorizontal,
  Mail,
  MessageSquare,
  AlertCircle,
  Zap,
  GitBranch,
  Clock,
  Code,
  Box,
  ChevronRight,
  Database,
  Search,
  Settings,
  MoreVertical,
  Trash2,
  Plus
} from 'lucide-react';
import { WorkflowNodeBlock, NodeType, NodeStatus } from './WorkflowNodeBlock';
import { BlockConfigPanel } from './BlockConfigPanel';
import { FlowConfigModal } from './FlowConfigModal';
import { TestRunModal } from './TestRunModal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from './ui/DropdownMenu';

interface WorkflowCanvasProps {
  workflowId: string;
  onBack: () => void;
  onPublish: () => void;
}

interface CanvasNode {
  id: string;
  type: NodeType;
  title: string;
  subtitle: string;
  icon: any;
  status: NodeStatus;
}

export function WorkflowCanvas({
  workflowId,
  onBack,
  onPublish
}: WorkflowCanvasProps) {
  const [zoom, setZoom] = useState(100);
  const [tool, setTool] = useState<'select' | 'pan'>('select');
  const [activePanel, setActivePanel] = useState<'none' | 'config'>('none');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [testRunOpen, setTestRunOpen] = useState(false);

  const [nodes, setNodes] = useState<CanvasNode[]>([]);

  useEffect(() => {
    if (workflowId === 'scratch' || workflowId === 'new') {
      setNodes([]);
    } else {
      // Flow 1: Build from template
      setNodes([
        {
          id: 'node-1',
          type: 'trigger',
          title: 'New Lead Created',
          subtitle: 'Triggered when a lead is added',
          icon: Zap,
          status: 'ready'
        },
        {
          id: 'node-2',
          type: 'condition',
          title: 'Check Priority',
          subtitle: 'If priority is High or Urgent',
          icon: GitBranch,
          status: 'ready'
        },
        {
          id: 'node-3',
          type: 'action',
          title: 'Send Slack Alert',
          subtitle: 'Notify #sales-alerts channel',
          icon: MessageSquare,
          status: 'ready'
        }
      ]);
    }
  }, [workflowId]);

  const isNew = workflowId === 'new' || workflowId === 'scratch';

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setActivePanel('config');
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  const nodeLibrary = [
    {
      category: 'Triggers',
      items: [
        { id: 't1', title: 'Record Created', icon: Zap, type: 'trigger', desc: 'Runs when a new record is created' },
        { id: 't2', title: 'Record Updated', icon: Settings, type: 'trigger', desc: 'Runs when any field is updated' },
        { id: 't3', title: 'On Schedule', icon: Clock, type: 'trigger', desc: 'Runs at specific intervals' },
      ]
    },
    {
      category: 'Logic',
      items: [
        { id: 'l1', title: 'Condition', icon: GitBranch, type: 'condition', desc: 'Branch flow based on rules' },
        { id: 'l2', title: 'Delay / Wait', icon: Clock, type: 'logic', desc: 'Wait for specific time' },
        { id: 'l3', title: 'Code Block', icon: Code, type: 'logic', desc: 'Run custom JS logic' },
      ]
    },
    {
      category: 'Actions',
      items: [
        { id: 'a1', title: 'Send Email', icon: Mail, type: 'action', desc: 'Send a formatted email alert' },
        { id: 'a2', title: 'Slack Message', icon: MessageSquare, type: 'action', desc: 'Post to a Slack channel' },
        { id: 'a3', title: 'Update Record', icon: Database, type: 'action', desc: 'Update CRM fields' },
        { id: 'a4', title: 'Create Task', icon: Box, type: 'action', desc: 'Create a new follow-up task' },
      ]
    }
  ];

  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    e.dataTransfer.setData('itemId', itemId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleAddNode = (itemId: string) => {
    let selectedItem: any = null;
    nodeLibrary.forEach(cat => {
      const found = cat.items.find(i => i.id === itemId);
      if (found) selectedItem = found;
    });
    if (selectedItem) {
      setNodes(prev => [...prev, {
        id: `node-${Date.now()}`,
        type: selectedItem.type as NodeType,
        title: selectedItem.title,
        subtitle: 'Configuration required',
        icon: selectedItem.icon,
        status: 'ready'
      }]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('itemId');
    if (itemId) {
      handleAddNode(itemId);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden relative">
      {/* Visual Toolbar */}
      <div className="flex-shrink-0 h-14 border-b border-border bg-background flex items-center justify-between px-4 z-20">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="h-8 w-8 -ml-1" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </Button>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="text-[14px] font-semibold leading-tight">
                {isNew ? 'New Flow Builder' : 'Lead Qualification Process'}
              </h2>
              <Badge variant="secondary" className="font-normal text-[10px] h-4 px-1.5 bg-blue-50 text-blue-600 border-blue-100 uppercase tracking-wider">
                Draft
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground">Flow ID: {workflowId}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-muted/50 rounded-lg border border-border p-0.5 mr-4 ring-1 ring-border/5">
             <Button
                variant="ghost"
                size="icon"
                className={`h-7 w-7 rounded-md ${tool === 'select' ? 'bg-background shadow-xs text-foreground' : 'text-muted-foreground'}`}
                onClick={() => setTool('select')}>
               <MousePointer2 className="h-3.5 w-3.5" strokeWidth={1.5} />
             </Button>
             <Button
                variant="ghost"
                size="icon"
                className={`h-7 w-7 rounded-md ${tool === 'pan' ? 'bg-background shadow-xs text-foreground' : 'text-muted-foreground'}`}
                onClick={() => setTool('pan')}>
               <Hand className="h-3.5 w-3.5" strokeWidth={1.5} />
             </Button>
             <div className="w-px h-3 bg-border mx-1" />
             <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" onClick={() => setZoom(Math.max(50, zoom - 10))}>
               <ZoomOut className="h-3.5 w-3.5" strokeWidth={1.5} />
             </Button>
             <span className="text-[10px] font-semibold w-12 text-center text-foreground tabular-nums">{zoom}%</span>
             <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" onClick={() => setZoom(Math.min(150, zoom + 10))}>
               <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.5} />
             </Button>
          </div>

          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-muted relative mr-1" onClick={() => setConfigModalOpen(true)}>
             <Settings className="h-4 w-4" strokeWidth={1.5} />
             {/* Small indicator dot for settings */}
             <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-blue-500 ring-2 ring-background"></span>
          </Button>

          <Button variant="outline" size="sm" className="h-9 text-[13px] gap-2 font-medium" onClick={() => setTestRunOpen(true)}>
            <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
            Test Flow
          </Button>
          <Button size="sm" className="h-9 text-[13px] gap-2 font-medium bg-foreground text-background hover:bg-foreground/90" onClick={onPublish}>
            <Rocket className="h-3.5 w-3.5" strokeWidth={1.5} />
            Publish
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Node Library Panel */}
        <div className="w-72 border-r border-border bg-sidebar flex flex-col z-10 overflow-hidden">
          <div className="p-4 border-b border-border bg-background/50">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input 
                placeholder="Search nodes..." 
                className="w-full h-9 bg-background border border-border rounded-md pl-9 pr-3 text-[13px] focus:outline-none focus:ring-1 focus:ring-foreground/10"
              />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-8">
              {nodeLibrary.map((cat, i) => (
                <div key={i} className="space-y-3">
                  <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest px-1">
                    {cat.category}
                  </h3>
                  <div className="space-y-2">
                    {cat.items.map((item) => (
                      <div 
                        key={item.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, item.id)}
                        className="group flex items-center gap-3 p-3 rounded-xl border border-border bg-background hover:border-foreground/20 hover:shadow-sm transition-all cursor-grab active:cursor-grabbing"
                      >
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-muted/30 text-muted-foreground group-hover:text-foreground transition-colors`}>
                          <item.icon className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium leading-tight">{item.title}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">{item.desc}</p>
                        </div>
                        <button 
                          onClick={() => handleAddNode(item.id)}
                          className="h-7 w-7 flex items-center justify-center rounded-md bg-muted/50 border border-transparent hover:bg-muted hover:border-border text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none flex-shrink-0"
                          aria-label={`Add ${item.title} to canvas`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Canvas Area */}
        <div 
          className="flex-1 relative overflow-auto bg-muted/[0.03] cursor-crosshair"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {/* Dot Grid Background */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            opacity: 0.5
          }} />
          
          <div 
            className="absolute top-12 left-1/2 -translate-x-1/2 flex flex-col items-center min-w-[300px]"
            style={{ 
              transform: `translateX(-50%) scale(${zoom / 100})`,
              transformOrigin: 'top center'
            }}
          >
            {nodes.map((node, index) => (
              <React.Fragment key={node.id}>
                <WorkflowNodeBlock
                  type={node.type}
                  title={node.title}
                  subtitle={node.subtitle}
                  icon={node.icon}
                  status={node.status}
                  selected={selectedNodeId === node.id}
                  onClick={() => handleNodeClick(node.id)}
                  showAddButton={index < nodes.length - 1}
                />
                
                {index < nodes.length - 1 && (
                  <div className="flex flex-col items-center">
                    <div className="w-px h-8 bg-border" />
                    <div className="h-2 w-2 rounded-full bg-border" />
                    <div className="w-px h-8 bg-border" />
                  </div>
                )}
              </React.Fragment>
            ))}

            {/* Empty State / Add Bottom */}
            {nodes.length > 0 ? (
              <div className="mt-8 flex flex-col items-center">
                 <button className="h-10 w-10 rounded-full bg-background border border-border shadow-sm hover:border-foreground/30 hover:shadow-md flex items-center justify-center transition-all group">
                   <Plus className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
                 </button>
                 <p className="text-[11px] font-medium text-muted-foreground mt-2">Add End Node</p>
              </div>
            ) : (
              <div className="mt-32 flex flex-col items-center">
                 <div className="h-20 w-20 rounded-full bg-muted/50 border border-border flex items-center justify-center mb-6">
                   <Hand className="h-8 w-8 text-muted-foreground opacity-50" strokeWidth={1.5} />
                 </div>
                 <h3 className="text-[16px] font-semibold text-foreground">Canvas is empty</h3>
                 <p className="text-[13px] text-muted-foreground mt-2 max-w-[250px] text-center">
                   Drag and drop nodes from the library on the left to start building your flow.
                 </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel Configuration */}
        {activePanel === 'config' && selectedNode && (
          <div className="z-30 h-full shadow-2xl animate-in slide-in-from-right duration-200">
            <BlockConfigPanel
              blockType={selectedNode.type}
              blockTitle={selectedNode.title}
              onClose={() => {
                setActivePanel('none');
                setSelectedNodeId(null);
              }}
              onDelete={() => {
                setNodes(nodes.filter(n => n.id !== selectedNode.id));
                setActivePanel('none');
                setSelectedNodeId(null);
              }}
            />
          </div>
        )}
      </div>

      <FlowConfigModal 
        open={configModalOpen} 
        onOpenChange={setConfigModalOpen} 
        flowId={workflowId} 
      />
      
      <TestRunModal
        open={testRunOpen}
        onOpenChange={setTestRunOpen}
        nodes={nodes}
      />
    </div>
  );
}