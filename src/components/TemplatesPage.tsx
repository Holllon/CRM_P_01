import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Eye,
  Plus,
  Grid3x3,
  Star,
  MessageSquare,
  Mail,
  CheckSquare,
  Clock,
  Pin,
  Briefcase,
  Heart,
  DollarSign,
  User,
  Target,
  FileText,
  BarChart3,
  Kanban,
  List,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  X } from
'lucide-react';
import { Tabs, TabsList, TabsTrigger } from './ui/Tabs';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { ScrollArea } from './ui/ScrollArea';
import { Separator } from './ui/Separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
const categories = [
{
  id: 'sales',
  name: 'Sales'
},
{
  id: 'investing',
  name: 'Investing'
},
{
  id: 'recruiting',
  name: 'Recruiting'
},
{
  id: 'marketing',
  name: 'Marketing'
},
{
  id: 'customer-success',
  name: 'Customer Success'
},
{
  id: 'fundraising',
  name: 'Fundraising'
},
{
  id: 'finance',
  name: 'Finance'
},
{
  id: 'hr',
  name: 'HR'
},
{
  id: 'operations',
  name: 'Operations'
}];

const templatesData: Record<string, any> = {
  sales: {
    name: 'Sales',
    tag: 'Companies',
    pipelineName: 'Sales Pipeline',
    description:
    'Everything a Sales team needs to track their deals. Record important data like contract value, point of contact, and deal stage alongside automatic relationship analytics.',
    columns: [
    {
      id: 'prospecting',
      name: 'Prospecting',
      count: 14
    },
    {
      id: 'qualification',
      name: 'Qualification',
      count: 2
    },
    {
      id: 'meeting',
      name: 'Meeting',
      count: 1
    }],

    cards: {
      prospecting: [
      {
        id: 'c1',
        name: 'OpenAI',
        initial: 'O',
        value: '$15,200.00',
        date: 'Feb 20, 2023',
        rating: 3,
        owner: 'Rachel Baker',
        ownerAvatar: 'https://i.pravatar.cc/150?u=rachel',
        daysAgo: '6 days ago',
        tasks: 1,
        emails: 3,
        comments: 4,
        time: '3d'
      },
      {
        id: 'c2',
        name: 'Stripe',
        initial: 'S',
        value: '$150,500.00',
        date: 'Feb 22, 2023',
        rating: 4,
        owner: 'Catherine Turner',
        ownerAvatar: 'https://i.pravatar.cc/150?u=catherine',
        daysAgo: '2 days ago',
        tasks: 0,
        emails: 5,
        comments: 2,
        time: '1d'
      }],

      qualification: [
      {
        id: 'c3',
        name: 'Dropbox',
        initial: 'D',
        value: '$850,000.00',
        date: 'Jan 18, 2023',
        rating: 5,
        owner: 'Nicholas Green',
        ownerAvatar: 'https://i.pravatar.cc/150?u=nicholas',
        daysAgo: '4 days ago',
        tasks: 3,
        emails: 5,
        comments: 1,
        time: '5d'
      },
      {
        id: 'c4',
        name: 'Linear',
        initial: 'L',
        value: '$400,600.00',
        date: 'Jan 8, 2023',
        rating: 4,
        owner: 'Matthew King',
        ownerAvatar: 'https://i.pravatar.cc/150?u=matthew',
        daysAgo: '1 day ago',
        tasks: 2,
        emails: 8,
        comments: 3,
        time: '2d'
      }],

      meeting: [
      {
        id: 'c5',
        name: 'Miro',
        initial: 'M',
        value: '$60,000.00',
        date: 'Jan 27, 2023',
        rating: 3,
        owner: 'Jessica Hall',
        ownerAvatar: 'https://i.pravatar.cc/150?u=jessica',
        daysAgo: '2 days ago',
        tasks: 2,
        emails: 2,
        comments: 4,
        time: '5d'
      }]

    },
    attributes: [
    {
      name: 'Stage',
      icon: Kanban
    },
    {
      name: 'Main point of contact',
      icon: Mail
    },
    {
      name: 'Owner',
      icon: User
    },
    {
      name: 'Priority',
      icon: Target
    },
    {
      name: 'Estimated value',
      icon: DollarSign
    },
    {
      name: 'Projected close date',
      icon: Clock
    },
    {
      name: 'Close confidence',
      icon: Star
    },
    {
      name: 'Close-lost reason',
      icon: FileText
    },
    {
      name: 'Notes',
      icon: MessageSquare
    }],

    views: [
    {
      name: 'Pipeline',
      icon: Kanban
    },
    {
      name: 'Deals',
      icon: List
    },
    {
      name: 'High Value Opportunities',
      icon: LayoutGrid
    }]

  },
  recruiting: {
    name: 'Recruiting',
    tag: 'People',
    pipelineName: 'Candidate Pipeline',
    description:
    'Manage your hiring process from end to end. Track candidates through different interview stages, collect feedback, and manage offers all in one place.',
    columns: [
    {
      id: 'new',
      name: 'New',
      count: 24
    },
    {
      id: 'screening',
      name: 'Screening',
      count: 8
    },
    {
      id: 'interviewing',
      name: 'Interviewing',
      count: 4
    }],

    cards: {
      new: [
      {
        id: 'r1',
        name: 'Alex Chen',
        initial: 'A',
        value: 'Senior Engineer',
        date: 'Mar 15, 2023',
        rating: 0,
        owner: 'Sarah Jenkins',
        ownerAvatar: 'https://i.pravatar.cc/150?u=sarah',
        daysAgo: '1 day ago',
        tasks: 1,
        emails: 0,
        comments: 0,
        time: '1d'
      }],

      screening: [
      {
        id: 'r2',
        name: 'David Kim',
        initial: 'D',
        value: 'Product Designer',
        date: 'Mar 10, 2023',
        rating: 4,
        owner: 'Mike Ross',
        ownerAvatar: 'https://i.pravatar.cc/150?u=mike',
        daysAgo: '3 days ago',
        tasks: 2,
        emails: 4,
        comments: 1,
        time: '4d'
      }],

      interviewing: [
      {
        id: 'r3',
        name: 'Emily Davis',
        initial: 'E',
        value: 'Marketing Lead',
        date: 'Mar 1, 2023',
        rating: 5,
        owner: 'Sarah Jenkins',
        ownerAvatar: 'https://i.pravatar.cc/150?u=sarah',
        daysAgo: '2 days ago',
        tasks: 0,
        emails: 6,
        comments: 4,
        time: '12d'
      }]

    },
    attributes: [
    {
      name: 'Stage',
      icon: Kanban
    },
    {
      name: 'Role',
      icon: Briefcase
    },
    {
      name: 'Interviewer',
      icon: User
    },
    {
      name: 'Source',
      icon: Target
    },
    {
      name: 'Expected Salary',
      icon: DollarSign
    },
    {
      name: 'Interview Date',
      icon: Clock
    },
    {
      name: 'Rating',
      icon: Star
    },
    {
      name: 'Resume',
      icon: FileText
    }],

    views: [
    {
      name: 'Candidate Pipeline',
      icon: Kanban
    },
    {
      name: 'All Candidates',
      icon: List
    },
    {
      name: 'Active Interviews',
      icon: LayoutGrid
    }]

  },
  'customer-success': {
    name: 'Customer Success',
    tag: 'Companies',
    pipelineName: 'Health Tracking',
    description:
    'Monitor customer health, track onboarding progress, and manage renewals. Keep your churn low and expansion revenue high with proactive tracking.',
    columns: [
    {
      id: 'onboarding',
      name: 'Onboarding',
      count: 5
    },
    {
      id: 'active',
      name: 'Active',
      count: 142
    },
    {
      id: 'at-risk',
      name: 'At Risk',
      count: 3
    }],

    cards: {
      onboarding: [
      {
        id: 'cs1',
        name: 'Vercel',
        initial: 'V',
        value: '$45,000 ARR',
        date: 'Mar 12, 2023',
        rating: 5,
        owner: 'Emma Watson',
        ownerAvatar: 'https://i.pravatar.cc/150?u=emma',
        daysAgo: '5 days ago',
        tasks: 4,
        emails: 12,
        comments: 2,
        time: '5d'
      }],

      active: [
      {
        id: 'cs2',
        name: 'Figma',
        initial: 'F',
        value: '$120,000 ARR',
        date: 'Jan 15, 2022',
        rating: 5,
        owner: 'Emma Watson',
        ownerAvatar: 'https://i.pravatar.cc/150?u=emma',
        daysAgo: '14 days ago',
        tasks: 0,
        emails: 24,
        comments: 8,
        time: '420d'
      }],

      'at-risk': [
      {
        id: 'cs3',
        name: 'Acme Corp',
        initial: 'A',
        value: '$12,000 ARR',
        date: 'Jun 10, 2022',
        rating: 2,
        owner: 'John Doe',
        ownerAvatar: 'https://i.pravatar.cc/150?u=john',
        daysAgo: '1 day ago',
        tasks: 3,
        emails: 5,
        comments: 6,
        time: '280d'
      }]

    },
    attributes: [
    {
      name: 'Health Score',
      icon: Heart
    },
    {
      name: 'CSM',
      icon: User
    },
    {
      name: 'ARR',
      icon: DollarSign
    },
    {
      name: 'Renewal Date',
      icon: Clock
    },
    {
      name: 'NPS',
      icon: Star
    },
    {
      name: 'Last Contact',
      icon: Mail
    },
    {
      name: 'Plan',
      icon: Target
    }],

    views: [
    {
      name: 'Health Board',
      icon: Kanban
    },
    {
      name: 'All Customers',
      icon: List
    },
    {
      name: 'Upcoming Renewals',
      icon: Clock
    }]

  }
};
export function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState('sales');
  const [recommendedOpen, setRecommendedOpen] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  
  const template = templatesData[activeCategory] || templatesData['sales'];
  
  const [localCards, setLocalCards] = React.useState(template.cards);

  React.useEffect(() => {
    setLocalCards(templatesData[activeCategory]?.cards || templatesData['sales'].cards);
    setSelectedCard(null);
  }, [activeCategory]);

  const handleDragStart = (e: React.DragEvent, card: any, sourceColId: string) => {
    e.dataTransfer.setData('cardId', card.id);
    e.dataTransfer.setData('sourceColId', sourceColId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetColId: string) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('cardId');
    const sourceColId = e.dataTransfer.getData('sourceColId');
    
    if (sourceColId === targetColId || !cardId || !sourceColId) return;

    setLocalCards((prev: Record<string, any[]>) => {
      const newCards = { ...prev };
      // Copy arrays to avoid mutating the master template data
      Object.keys(newCards).forEach(key => {
        newCards[key] = [...newCards[key]];
      });

      const cardIndex = newCards[sourceColId].findIndex(c => c.id === cardId);
      if (cardIndex > -1) {
        const [card] = newCards[sourceColId].splice(cardIndex, 1);
        newCards[targetColId].push(card);
      }
      return newCards;
    });
  };
  const renderStars = (rating: number) =>
  <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) =>
    <Star
      key={star}
      className={`h-3 w-3 ${star <= rating ? 'fill-foreground text-foreground' : 'fill-muted text-muted'}`} />

    )}
    </div>;

  return (
    <div className="flex h-full bg-background relative overflow-hidden">
      {/* Left Panel */}
      <div 
        className={`flex-shrink-0 border-r border-border flex flex-col bg-sidebar transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'w-[260px]' : 'w-0 border-r-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="p-4 border-b border-border min-w-[260px]">
          <Tabs defaultValue="templates" className="w-full">
            <TabsList className="w-full grid grid-cols-2 bg-transparent p-0 h-10 border-b border-border rounded-none">
              <TabsTrigger
                value="create"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-0 pb-0 pt-0 text-[13px] font-medium text-muted-foreground data-[state=active]:text-foreground h-10 relative -mb-[1px]">
                
                Create List
              </TabsTrigger>
              <TabsTrigger
                value="templates"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-0 pb-0 pt-0 text-[13px] font-medium text-muted-foreground data-[state=active]:text-foreground h-10 relative -mb-[1px]">
                
                Templates
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="p-4 pb-2">
          <div className="relative">
            <Search
              className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
              strokeWidth={1.5} />
            
            <Input
              placeholder="Search templates, topics, goals..."
              className="pl-9 h-9 text-[13px]" />
            
          </div>
        </div>

        <ScrollArea className="flex-1 px-2">
          <div className="p-2 space-y-4">
            <button className="w-full flex items-center justify-between p-3 bg-background border border-border rounded-md hover:bg-muted/50 transition-colors group">
              <div className="flex items-center gap-3">
                <Sparkles
                  className="h-4 w-4 text-muted-foreground"
                  strokeWidth={1.5} />
                
                <span className="text-[13px] font-medium">
                  Start from scratch
                </span>
              </div>
              <ChevronRight
                className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors"
                strokeWidth={1.5} />
              
            </button>

            <div>
              <button
                onClick={() => setRecommendedOpen(!recommendedOpen)}
                className="w-full flex items-center gap-2 px-2 py-1.5 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors">
                
                {recommendedOpen ?
                <ChevronDown className="h-3.5 w-3.5" /> :

                <ChevronRight className="h-3.5 w-3.5" />
                }
                Recommended for you
              </button>
              {recommendedOpen &&
              <div className="mt-1 space-y-0.5">
                  {[
                {
                  id: 'sales',
                  name: 'Sales',
                  icon: Pin
                },
                {
                  id: 'recruiting',
                  name: 'Recruiting',
                  icon: Briefcase
                },
                {
                  id: 'customer-success',
                  name: 'Customer success',
                  icon: Heart
                }].
                map((item) =>
                <button
                  key={item.id}
                  onClick={() => setActiveCategory(item.id)}
                  className={`w-full flex items-center px-2 py-2 rounded-md text-[13px] transition-colors ${activeCategory === item.id ? 'bg-muted font-medium text-foreground' : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'}`}>
                  
                      <item.icon
                    className="mr-3 h-4 w-4 text-muted-foreground"
                    strokeWidth={1.5} />
                  
                      {item.name}
                    </button>
                )}
                </div>
              }
            </div>

            <div className="space-y-0.5 pt-2">
              {categories.map((category) =>
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`w-full flex items-center justify-between px-2 py-2 rounded-md text-[13px] transition-colors group ${activeCategory === category.id ? 'bg-muted font-medium text-foreground' : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'}`}>
                
                  <span>{category.name}</span>
                  <ChevronRight
                  className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground"
                  strokeWidth={1.5} />
                
                </button>
              )}
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Center Panel */}
      <div className="flex-1 flex flex-col min-w-0 bg-muted/30 transition-all duration-300 relative">
        <div className="p-6 pb-4 flex-shrink-0">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 -ml-2 text-muted-foreground hover:text-foreground"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                {isSidebarOpen ? (
                  <PanelLeftClose className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <PanelLeftOpen className="h-4 w-4" strokeWidth={1.5} />
                )}
              </Button>
              <h1 className="text-xl font-semibold tracking-tight">
                {template.name}
              </h1>
              <Badge variant="outline" className="font-normal text-[12px]">
                <LayoutGrid className="h-3 w-3 mr-1.5" strokeWidth={1.5} />
                {template.tag}
              </Badge>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-[13px]">
              <Eye className="h-4 w-4 mr-1.5" strokeWidth={1.5} />
              Preview
            </Button>
          </div>

          <button className="flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-md text-[13px] font-medium hover:bg-muted/50 transition-colors">
            <Kanban
              className="h-4 w-4 text-muted-foreground"
              strokeWidth={1.5} />
            
            {template.pipelineName}
            <ChevronDown
              className="h-3.5 w-3.5 text-muted-foreground ml-1"
              strokeWidth={1.5} />
            
          </button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6 pt-0 flex gap-4 min-w-max pb-8">
            {template.columns.map((column: any, colIdx: number) =>
            <div
              key={column.id}
              className="w-[280px] flex-shrink-0 flex flex-col gap-3"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <div
                    className="h-2 w-2 rounded-full bg-foreground"
                    style={{
                      opacity: 1 - colIdx * 0.25
                    }} />
                  
                    <span className="text-[13px] font-medium">
                      {column.name}
                    </span>
                    <span className="text-[12px] text-muted-foreground">
                      {localCards[column.id]?.length || 0}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <button className="p-1 hover:bg-muted rounded">
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                    <button className="p-1 hover:bg-muted rounded">
                      <Grid3x3 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                {localCards[column.id]?.map((card: any) =>
              <div
                key={card.id}
                draggable
                onDragStart={(e) => handleDragStart(e, card, column.id)}
                onClick={() => setSelectedCard(card)}
                className="bg-background border border-border rounded-md p-3.5 transition-all duration-300 hover:border-foreground/20 hover:shadow-md dark:hover:border-foreground/30 dark:hover:shadow-lg dark:hover:shadow-white/10 cursor-pointer cursor-grab active:cursor-grabbing flex flex-col gap-2.5">
                
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded bg-foreground flex items-center justify-center text-[11px] font-bold text-background">
                        {card.initial}
                      </div>
                      <span className="text-[13px] font-medium">
                        {card.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[12px] text-muted-foreground">
                      <span className="font-mono font-medium text-foreground">
                        {card.value}
                      </span>
                      <span>{card.date}</span>
                    </div>

                    {card.rating > 0 &&
                <div className="flex items-center gap-1.5">
                        {renderStars(card.rating)}
                      </div>
                }

                    <div className="flex items-center justify-between text-[12px] text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-5 w-5">
                          <AvatarImage src={card.ownerAvatar} />
                          <AvatarFallback className="text-[9px]">
                            {card.owner.substring(0, 1)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">
                          {card.owner}
                        </span>
                      </div>
                      <span>{card.daysAgo}</span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground pt-2 border-t border-border mt-0.5">
                      <div className="flex items-center gap-1">
                        <CheckSquare className="h-3 w-3" strokeWidth={1.5} />{' '}
                        {card.tasks}
                      </div>
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" strokeWidth={1.5} />{' '}
                        {card.emails}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" strokeWidth={1.5} />{' '}
                        {card.comments}
                      </div>
                      <div className="flex items-center gap-1 ml-auto">
                        <Clock className="h-3 w-3" strokeWidth={1.5} />{' '}
                        {card.time}
                      </div>
                    </div>
                  </div>
              )}
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Right Panel */}
      <div className="w-[300px] h-full flex-shrink-0 border-l border-border bg-background flex flex-col z-10 transition-all duration-300">
        <ScrollArea className="flex-1">
          {selectedCard ? (
            <div className="p-6 space-y-6">
              {/* Profile/Entity Header */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-foreground flex items-center justify-center text-[18px] font-bold text-background shadow-sm">
                    {selectedCard.initial}
                  </div>
                  <div className="flex flex-col">
                    <h2 className="text-[16px] font-semibold tracking-tight">{selectedCard.name}</h2>
                    <span className="text-[13px] font-mono text-muted-foreground mt-0.5">{selectedCard.value}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 p-1 -mr-2 text-muted-foreground hover:text-foreground" onClick={() => setSelectedCard(null)}>
                  <X className="h-4 w-4" strokeWidth={2} />
                </Button>
              </div>

              {selectedCard.rating !== undefined && (
                <div className="flex items-center gap-2">
                   <div className="text-[12px] font-medium text-foreground/80 w-16">Rating</div>
                   {renderStars(selectedCard.rating || 0)}
                </div>
              )}

              <Separator />

              {/* Data Properties */}
              <div className="space-y-4">
                 <h3 className="text-[13px] font-medium mb-3">Record Details</h3>
                 <div className="grid grid-cols-[100px_1fr] items-center gap-x-2 gap-y-3 text-[13px]">
                   <span className="text-muted-foreground flex items-center gap-2"><User className="h-3.5 w-3.5"/> Owner</span>
                   <div className="flex items-center gap-2">
                     <Avatar className="h-5 w-5">
                       <AvatarImage src={selectedCard.ownerAvatar} />
                       <AvatarFallback className="text-[10px]">{selectedCard.owner?.substring(0,2)}</AvatarFallback>
                     </Avatar>
                     <span className="font-medium">{selectedCard.owner}</span>
                   </div>

                   <span className="text-muted-foreground flex items-center gap-2"><Clock className="h-3.5 w-3.5"/> Created</span>
                   <span className="font-medium text-foreground">{selectedCard.date} ({selectedCard.daysAgo})</span>

                   <span className="text-muted-foreground flex items-center gap-2"><CheckSquare className="h-3.5 w-3.5"/> Tasks</span>
                   <span className="font-medium text-foreground">{selectedCard.tasks} open</span>

                   <span className="text-muted-foreground flex items-center gap-2"><Mail className="h-3.5 w-3.5"/> Emails</span>
                   <span className="font-medium text-foreground">{selectedCard.emails} sent</span>
                 </div>
              </div>

              <Separator />
              
              {/* Activity Feeds / Action */}
              <div className="pt-2">
                 <h3 className="text-[13px] font-medium mb-3">Quick Actions</h3>
                 <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="h-8 text-[12px] gap-2"><Mail className="h-3.5 w-3.5" /> Email</Button>
                    <Button variant="outline" className="h-8 text-[12px] gap-2"><CheckSquare className="h-3.5 w-3.5" /> Task</Button>
                 </div>
              </div>
            </div>
          ) : (
            <div className="p-6 space-y-6 animate-in fade-in duration-300">
              <div>
                <h2 className="text-[15px] font-semibold tracking-tight mb-2">
                  What's included
                </h2>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {template.description}
                </p>
              </div>

            <Separator />

            <div>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-[13px] font-medium">Attributes</h3>
                <Badge
                  variant="secondary"
                  className="font-normal px-1.5 py-0 text-[11px]">
                  
                  {template.attributes.length}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-2">
                {template.attributes.map((attr: any, i: number) =>
                <div
                  key={i}
                  className="flex items-center gap-2 text-[13px] text-muted-foreground">
                  
                    <attr.icon
                    className="h-3.5 w-3.5 flex-shrink-0"
                    strokeWidth={1.5} />
                  
                    <span className="truncate">{attr.name}</span>
                  </div>
                )}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-[13px] font-medium">Views</h3>
                <Badge
                  variant="secondary"
                  className="font-normal px-1.5 py-0 text-[11px]">
                  
                  {template.views.length}
                </Badge>
              </div>
              <div className="space-y-2.5">
                {template.views.map((view: any, i: number) =>
                <div
                  key={i}
                  className="flex items-center gap-2 text-[13px] text-muted-foreground">
                  
                    <view.icon
                    className="h-3.5 w-3.5 flex-shrink-0"
                    strokeWidth={1.5} />
                  
                    <span>{view.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          )}
        </ScrollArea>

        {!selectedCard && (
          <div className="p-6 pt-4 border-t border-border bg-background">
            <Button className="w-full shadow-sm hover:shadow-md transition-shadow">Use this template</Button>
          </div>
        )}
      </div>
    </div>);

}