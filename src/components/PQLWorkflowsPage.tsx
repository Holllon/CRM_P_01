import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Tabs, TabsList, TabsTrigger } from './ui/Tabs';
import { 
  Play, 
  Pause, 
  Settings, 
  MoreHorizontal, 
  Search, 
  Plus,
  Star,
  Database,
  Clock,
  Users,
  CheckCircle,
  Zap,
  Save,
  Mail,
  Bell,
  ArrowUpRight,
  User,
  CheckSquare,
  X,
  ArrowLeft,
  TestTube
} from 'lucide-react';
import { cn } from './ui/utils';

type PQLView = 'list' | 'builder' | 'favorites';

interface PQLCondition {
  id: string;
  field: string;
  operator: string;
  value: string;
  logic: 'AND' | 'OR';
}

interface PQLTrigger {
  id: string;
  type: 'email' | 'notification' | 'sequence' | 'owner' | 'task';
  name: string;
  config: Record<string, any>;
}

interface PQLWorkflow {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft';
  objectType: string;
  conditions: PQLCondition[];
  triggers: PQLTrigger[];
  lastRun: string;
  results: number;
  avgExecutionTime: string;
  isFavorite: boolean;
}

const mockPQLWorkflows: PQLWorkflow[] = [
  {
    id: 'pql-1',
    name: 'High-Value Lead Scoring',
    status: 'active',
    objectType: 'leads',
    conditions: [
      { id: 'c1', field: 'score', operator: '>', value: '80', logic: 'AND' },
      { id: 'c2', field: 'status', operator: '=', value: 'active', logic: 'AND' }
    ],
    triggers: [
      { id: 't1', type: 'notification', name: 'Slack Alert', config: {} },
      { id: 't2', type: 'sequence', name: 'High Value Sequence', config: {} }
    ],
    lastRun: '5 minutes ago',
    results: 1240,
    avgExecutionTime: '120ms',
    isFavorite: true
  },
  {
    id: 'pql-2',
    name: 'At-Risk Customer Detection',
    status: 'active',
    objectType: 'customers',
    conditions: [
      { id: 'c1', field: 'health_score', operator: '<', value: '30', logic: 'AND' },
      { id: 'c2', field: 'renewal_date', operator: '<', value: '30 days', logic: 'AND' }
    ],
    triggers: [
      { id: 't1', type: 'task', name: 'Create Check-in Task', config: {} }
    ],
    lastRun: '1 hour ago',
    results: 89,
    avgExecutionTime: '85ms',
    isFavorite: false
  },
  {
    id: 'pql-3',
    name: 'New Enterprise Accounts',
    status: 'active',
    objectType: 'accounts',
    conditions: [
      { id: 'c1', field: 'employee_count', operator: '>', value: '500', logic: 'AND' },
      { id: 'c2', field: 'industry', operator: '=', value: 'technology', logic: 'AND' }
    ],
    triggers: [
      { id: 't1', type: 'owner', name: 'Assign to Enterprise Team', config: {} },
      { id: 't2', type: 'email', name: 'Welcome Email', config: {} }
    ],
    lastRun: 'Just now',
    results: 156,
    avgExecutionTime: '45ms',
    isFavorite: true
  },
  {
    id: 'pql-4',
    name: 'Inactive User Re-engagement',
    status: 'paused',
    objectType: 'users',
    conditions: [
      { id: 'c1', field: 'last_login', operator: '<', value: '30 days', logic: 'AND' },
      { id: 'c2', field: 'email_verified', operator: '=', value: 'true', logic: 'AND' }
    ],
    triggers: [
      { id: 't1', type: 'sequence', name: 'Re-engagement Sequence', config: {} }
    ],
    lastRun: '3 days ago',
    results: 4520,
    avgExecutionTime: '200ms',
    isFavorite: false
  },
  {
    id: 'pql-5',
    name: 'Hot Lead Notifications',
    status: 'draft',
    objectType: 'leads',
    conditions: [
      { id: 'c1', field: 'engagement_score', operator: '>', value: '90', logic: 'AND' },
      { id: 'c2', field: 'source', operator: '=', value: 'organic', logic: 'AND' }
    ],
    triggers: [],
    lastRun: 'Never',
    results: 0,
    avgExecutionTime: '-',
    isFavorite: false
  }
];

const objectTypes = [
  { id: 'leads', name: 'Leads', fields: ['score', 'status', 'source', 'industry', 'company_size', 'last_activity'] },
  { id: 'accounts', name: 'Accounts', fields: ['employee_count', 'industry', 'revenue', 'tier', 'health_score'] },
  { id: 'customers', name: 'Customers', fields: ['health_score', 'arr', 'renewal_date', 'nps', 'plan'] },
  { id: 'users', name: 'Users', fields: ['last_login', 'email_verified', 'plan', 'activity_count', 'invites_sent'] },
  { id: 'contacts', name: 'Contacts', fields: ['role', 'department', 'company', 'last_email_open'] }
];

const operators = ['=', '!=', '>', '<', '>=', '<=', 'contains', 'in'];
const logicOptions = ['AND', 'OR'];

const triggerTypes = [
  { id: 'email', name: 'Send Email', icon: Mail },
  { id: 'notification', name: 'Send Notification', icon: Bell },
  { id: 'sequence', name: 'Add to Sequence', icon: ArrowUpRight },
  { id: 'owner', name: 'Assign Owner', icon: User },
  { id: 'task', name: 'Create Task', icon: CheckSquare }
];

const stats = [
  { label: 'Active Queries', value: '8', icon: Database, color: 'text-emerald-500' },
  { label: 'Total Results', value: '52.4K', icon: Users, color: 'text-blue-500' },
  { label: 'Avg. Execution', value: '98ms', icon: Clock, color: 'text-violet-500' },
  { label: 'Triggers Fired', value: '1,247', icon: Zap, color: 'text-rose-500', trend: '+12%' },
];

export function PQLWorkflowsPage() {
  const [view, setView] = useState<PQLView>('list');
  const [workflows, setWorkflows] = useState<PQLWorkflow[]>(mockPQLWorkflows);
  const [selectedWorkflow, setSelectedWorkflow] = useState<PQLWorkflow | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Builder state
  const [builderName, setBuilderName] = useState('');
  const [builderObjectType, setBuilderObjectType] = useState('leads');
  const [builderConditions, setBuilderConditions] = useState<PQLCondition[]>([
    { id: 'c1', field: '', operator: '=', value: '', logic: 'AND' }
  ]);
  const [builderTriggers, setBuilderTriggers] = useState<PQLTrigger[]>([]);

  const filteredWorkflows = workflows.filter(workflow => {
    const matchesSearch = workflow.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || workflow.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const favoriteWorkflows = workflows.filter(w => w.isFavorite);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"><CheckCircle className="h-3 w-3 mr-1" />Active</Badge>;
      case 'paused':
        return <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20"><Pause className="h-3 w-3 mr-1" />Paused</Badge>;
      case 'draft':
        return <Badge variant="secondary"><span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mr-1.5 inline-block" />Draft</Badge>;
      default:
        return null;
    }
  };

  const toggleFavorite = (id: string) => {
    setWorkflows(workflows.map(w => 
      w.id === id ? { ...w, isFavorite: !w.isFavorite } : w
    ));
  };

  const handleCreateNew = () => {
    setBuilderName('');
    setBuilderObjectType('leads');
    setBuilderConditions([{ id: 'c1', field: '', operator: '=', value: '', logic: 'AND' }]);
    setBuilderTriggers([]);
    setSelectedWorkflow(null);
    setView('builder');
  };

  const handleEditWorkflow = (workflow: PQLWorkflow) => {
    setBuilderName(workflow.name);
    setBuilderObjectType(workflow.objectType);
    setBuilderConditions(workflow.conditions.length > 0 ? workflow.conditions : [{ id: 'c1', field: '', operator: '=', value: '', logic: 'AND' }]);
    setBuilderTriggers(workflow.triggers);
    setSelectedWorkflow(workflow);
    setView('builder');
  };

  const addCondition = () => {
    setBuilderConditions([
      ...builderConditions,
      { id: `c${Date.now()}`, field: '', operator: '=', value: '', logic: 'AND' }
    ]);
  };

  const removeCondition = (id: string) => {
    if (builderConditions.length > 1) {
      setBuilderConditions(builderConditions.filter(c => c.id !== id));
    }
  };

  const updateCondition = (id: string, field: string, value: string) => {
    setBuilderConditions(builderConditions.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const addTrigger = (type: PQLTrigger['type']) => {
    if (builderTriggers.length >= 5) return;
    const triggerType = triggerTypes.find(t => t.id === type);
    if (triggerType) {
      setBuilderTriggers([
        ...builderTriggers,
        { 
          id: `t${Date.now()}`, 
          type, 
          name: triggerType.name,
          config: {} 
        }
      ]);
    }
  };

  const removeTrigger = (id: string) => {
    setBuilderTriggers(builderTriggers.filter(t => t.id !== id));
  };

  const getTriggerIcon = (type: string) => {
    const triggerType = triggerTypes.find(t => t.id === type);
    return triggerType ? triggerType.icon : null;
  };

  const handleSave = () => {
    const newWorkflow: PQLWorkflow = {
      id: selectedWorkflow?.id || `pql-${Date.now()}`,
      name: builderName || 'Untitled PQL',
      status: 'draft',
      objectType: builderObjectType,
      conditions: builderConditions.filter(c => c.field),
      triggers: builderTriggers,
      lastRun: 'Never',
      results: 0,
      avgExecutionTime: '-',
      isFavorite: selectedWorkflow?.isFavorite || false
    };

    if (selectedWorkflow) {
      setWorkflows(workflows.map(w => w.id === selectedWorkflow.id ? newWorkflow : w));
    } else {
      setWorkflows([...workflows, newWorkflow]);
    }
    setView('list');
  };

  const renderListView = () => (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">PQL Workflows</h1>
          <p className="text-sm text-muted-foreground mt-1">Create and manage PQL (Product Qualified Lead) workflows</p>
        </div>
        <Button onClick={handleCreateNew}>
          <Plus className="h-4 w-4 mr-2" />
          Create PQL Workflow
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                  <p className="text-2xl font-semibold mt-1">{stat.value}</p>
                </div>
                <div className={cn("p-2 rounded-lg bg-background", stat.color)}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search workflows..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant={statusFilter === 'all' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setStatusFilter('all')}
          >
            All
          </Button>
          <Button 
            variant={statusFilter === 'active' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setStatusFilter('active')}
          >
            Active
          </Button>
          <Button 
            variant={statusFilter === 'paused' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setStatusFilter('paused')}
          >
            Paused
          </Button>
          <Button 
            variant={statusFilter === 'draft' ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setStatusFilter('draft')}
          >
            Draft
          </Button>
        </div>
      </div>

      {/* Workflow List */}
      <div className="flex-1 overflow-auto">
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {filteredWorkflows.map((workflow) => (
                <div 
                  key={workflow.id} 
                  className="p-4 px-6 hover:bg-neutral-200/50 dark:hover:bg-muted/50 transition-colors cursor-pointer group"
                  onClick={() => handleEditWorkflow(workflow)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <button 
                        className="p-1 hover:bg-muted rounded"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(workflow.id);
                        }}
                      >
                        <Star className={cn("h-4 w-4", workflow.isFavorite ? "fill-amber-500 text-amber-500" : "text-muted-foreground")} />
                      </button>
                      <div className="p-2 rounded-lg bg-background">
                        <Database className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-medium truncate">{workflow.name}</h3>
                          {getStatusBadge(workflow.status)}
                          <Badge variant="outline" className="text-[10px]">{workflow.objectType}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {workflow.conditions.length} conditions • {workflow.triggers.length} triggers
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 ml-4">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Triggers</p>
                        <p className="text-sm font-medium">{workflow.triggers.length}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Results</p>
                        <p className="text-sm font-medium">{workflow.results.toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Last Run</p>
                        <p className="text-sm font-medium">{workflow.lastRun}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Exec Time</p>
                        <p className="text-sm font-medium">{workflow.avgExecutionTime}</p>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderBuilderView = () => {
    const currentObject = objectTypes.find(o => o.id === builderObjectType);
    
    return (
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setView('list')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-xl font-semibold">
              {selectedWorkflow ? 'Edit PQL Workflow' : 'Create PQL Workflow'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <TestTube className="h-4 w-4 mr-2" />
              Test Query
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </div>

        <div className="flex-1 flex gap-4 min-h-0">
          {/* Left Panel - Query Builder */}
          <Card className="w-[400px] flex-shrink-0 flex flex-col">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Query Builder</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto space-y-4">
              {/* Workflow Name */}
              <div>
                <label className="text-xs font-medium text-muted-foreground">Name</label>
                <Input 
                  placeholder="Enter workflow name..."
                  value={builderName}
                  onChange={(e) => setBuilderName(e.target.value)}
                  className="mt-1"
                />
              </div>

              {/* Object Type */}
              <div>
                <label className="text-xs font-medium text-muted-foreground">Object</label>
                <div className="mt-1 flex gap-2 flex-wrap">
                  {objectTypes.map((obj) => (
                    <Button
                      key={obj.id}
                      variant={builderObjectType === obj.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setBuilderObjectType(obj.id)}
                    >
                      {obj.name}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Conditions */}
              <div>
                <label className="text-xs font-medium text-muted-foreground">Conditions</label>
                <div className="mt-2 space-y-2">
                  {builderConditions.map((condition, index) => (
                    <div key={condition.id} className="flex items-center gap-2">
                      {index > 0 && (
                        <select
                          value={condition.logic}
                          onChange={(e) => updateCondition(condition.id, 'logic', e.target.value)}
                          className="w-16 h-8 text-xs bg-muted border-0 rounded"
                        >
                          {logicOptions.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      )}
                      <select
                        value={condition.field}
                        onChange={(e) => updateCondition(condition.id, 'field', e.target.value)}
                        className="flex-1 h-8 text-xs bg-muted border-0 rounded"
                      >
                        <option value="">Select field...</option>
                        {currentObject?.fields.map(field => (
                          <option key={field} value={field}>{field}</option>
                        ))}
                      </select>
                      <select
                        value={condition.operator}
                        onChange={(e) => updateCondition(condition.id, 'operator', e.target.value)}
                        className="w-20 h-8 text-xs bg-muted border-0 rounded"
                      >
                        {operators.map(op => (
                          <option key={op} value={op}>{op}</option>
                        ))}
                      </select>
                      <Input 
                        placeholder="Value"
                        value={condition.value}
                        onChange={(e) => updateCondition(condition.id, 'value', e.target.value)}
                        className="w-24 h-8 text-xs"
                      />
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => removeCondition(condition.id)}
                        disabled={builderConditions.length === 1}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" onClick={addCondition} className="w-full">
                    <Plus className="h-3 w-3 mr-1" />
                    Add Condition
                  </Button>
                </div>
              </div>

              {/* Preview Query */}
              <div>
                <label className="text-xs font-medium text-muted-foreground">Preview</label>
                <div className="mt-1 p-3 bg-muted rounded-md font-mono text-xs">
                  SELECT * FROM {builderObjectType} WHERE{' '}
                  {builderConditions.filter(c => c.field).map((c, i) => (
                    <span key={c.id}>
                      {i > 0 && <span className="text-muted-foreground"> {c.logic} </span>}
                      {c.field} {c.operator} "{c.value}"
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Center Panel - Triggers Visualization */}
          <Card className="flex-1 flex flex-col">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Triggers</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              {/* Query Node */}
              <div className="flex flex-col items-center mb-8">
                <div className="w-[200px] p-4 bg-blue-500/10 border-2 border-blue-500 rounded-lg text-center">
                  <Database className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                  <p className="text-sm font-medium">PQL Query</p>
                  <p className="text-xs text-muted-foreground">{builderName || 'Untitled'}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {builderConditions.filter(c => c.field).length} conditions
                  </p>
                </div>
              </div>

              {/* Connection Line */}
              {builderTriggers.length > 0 && (
                <div className="flex justify-center mb-8">
                  <div className="h-8 w-0.5 bg-border"></div>
                </div>
              )}

              {/* Triggers */}
              <div className="flex flex-wrap gap-3 justify-center">
                {builderTriggers.map((trigger, index) => {
                  const Icon = getTriggerIcon(trigger.type);
                  return (
                    <div key={trigger.id} className="relative group">
                      {/* Connection line from center */}
                      {index === 0 && builderTriggers.length > 1 && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 h-8 w-0.5 bg-border"></div>
                      )}
                      <div className="w-[160px] p-3 bg-emerald-500/10 border border-emerald-500 rounded-lg text-center">
                        {Icon && <Icon className="h-5 w-5 mx-auto mb-1 text-emerald-500" />}
                        <p className="text-xs font-medium">{trigger.name}</p>
                        <p className="text-[10px] text-muted-foreground capitalize">{trigger.type}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="absolute -top-2 -right-2 h-6 w-6 bg-background rounded-full shadow opacity-0 group-hover:opacity-100"
                        onClick={() => removeTrigger(trigger.id)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  );
                })}
              </div>

              {/* Add Trigger Buttons */}
              {builderTriggers.length < 5 && (
                <div className="mt-8 pt-4 border-t border-border">
                  <p className="text-xs font-medium text-muted-foreground mb-3 text-center">
                    Add Trigger ({builderTriggers.length}/5)
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {triggerTypes.map((type) => (
                      <Button
                        key={type.id}
                        variant="outline"
                        size="sm"
                        onClick={() => addTrigger(type.id as PQLTrigger['type'])}
                        disabled={builderTriggers.length >= 5}
                      >
                        <type.icon className="h-3 w-3 mr-1" />
                        {type.name}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {builderTriggers.length === 0 && (
                <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                  <Zap className="h-8 w-8 mb-2 opacity-50" />
                  <p className="text-sm">Add triggers to execute when query matches</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  const renderFavoritesView = () => (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Favorites</h1>
          <p className="text-sm text-muted-foreground mt-1">Your favorite PQL workflows</p>
        </div>
      </div>

      {favoriteWorkflows.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
          <Star className="h-12 w-12 mb-4 opacity-50" />
          <p className="text-lg font-medium">No favorites yet</p>
          <p className="text-sm">Star workflows to add them to your favorites</p>
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {favoriteWorkflows.map((workflow) => (
                  <div 
                    key={workflow.id} 
                    className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group"
                    onClick={() => handleEditWorkflow(workflow)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <button 
                          className="p-1 hover:bg-muted rounded"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(workflow.id);
                          }}
                        >
                          <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                        </button>
                        <div className="p-2 rounded-lg bg-background">
                          <Database className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-medium truncate">{workflow.name}</h3>
                            {getStatusBadge(workflow.status)}
                            <Badge variant="outline" className="text-[10px]">{workflow.objectType}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {workflow.conditions.length} conditions • {workflow.triggers.length} triggers
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 ml-4">
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground">Results</p>
                          <p className="text-sm font-medium">{workflow.results.toLocaleString()}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground">Last Run</p>
                          <p className="text-sm font-medium">{workflow.lastRun}</p>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Play className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );

  return (
    <div className="h-full bg-background p-6">
      {/* View Tabs */}
      <div className="flex items-center gap-4 mb-6">
        <Tabs value={view} onValueChange={(v) => setView(v as PQLView)}>
          <TabsList>
            <TabsTrigger value="list">List</TabsTrigger>
            <TabsTrigger value="builder">Builder</TabsTrigger>
            <TabsTrigger value="favorites">
              <Star className="h-3 w-3 mr-1" />
              Favorites
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {view === 'list' && renderListView()}
      {view === 'builder' && renderBuilderView()}
      {view === 'favorites' && renderFavoritesView()}
    </div>
  );
}
