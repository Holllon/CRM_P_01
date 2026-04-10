import React, { useState } from 'react';
import { CallLog } from './CallLog';
import { CallDetail } from './CallDetail';
import { ContactCard } from './ContactCard';
import { Button } from './ui/Button';
import { Phone } from 'lucide-react';
const mockCalls = [
{
  id: '1',
  contactName: 'Alex Mercer',
  company: 'TechNova Solutions',
  avatar: 'https://i.pravatar.cc/150?u=alex',
  direction: 'incoming' as const,
  duration: '12:45',
  timeAgo: '10 min ago',
  date: 'Oct 24, 2023 at 2:30 PM',
  hasInsights: true,
  transcript: [
  {
    speaker: 'agent',
    time: '0:00',
    text: 'Hi Alex, this is Sarah from Acme CRM. How are you doing today?'
  },
  {
    speaker: 'client',
    time: '0:05',
    text: 'Hi Sarah, doing well thanks. I was hoping we could discuss the pricing for the enterprise tier.'
  },
  {
    speaker: 'agent',
    time: '0:12',
    text: 'Absolutely. I know you were looking at rolling this out to about 50 users, correct?'
  },
  {
    speaker: 'client',
    time: '0:18',
    text: 'Actually, we just acquired another agency, so it might be closer to 85 users now. Our budget is around $100k annually.'
  },
  {
    speaker: 'agent',
    time: '0:30',
    text: 'Congratulations on the acquisition! With 85 users, we can definitely put together a custom package that fits within that $100k budget.'
  },
  {
    speaker: 'client',
    time: '0:45',
    text: 'That sounds great. The main concern from my CTO is the API integration with our existing ERP. Can you send over the documentation?'
  },
  {
    speaker: 'agent',
    time: '0:55',
    text: 'I will send that over right after this call. I can also schedule a technical deep-dive with our engineering team for next week.'
  },
  {
    speaker: 'client',
    time: '1:10',
    text: "Perfect. Let's aim for Tuesday. I need to get this finalized by Q1."
  }]

},
{
  id: '2',
  contactName: 'Elena Rodriguez',
  company: 'Global Industries',
  avatar: 'https://i.pravatar.cc/150?u=elena',
  direction: 'outgoing' as const,
  duration: '08:22',
  timeAgo: '2 hours ago',
  date: 'Oct 24, 2023 at 11:15 AM',
  hasInsights: true,
  transcript: [
  {
    speaker: 'agent',
    time: '0:00',
    text: 'Hi Elena, just following up on the proposal I sent over on Tuesday.'
  },
  {
    speaker: 'client',
    time: '0:08',
    text: 'Yes, I reviewed it. The numbers look good, but we need to adjust the implementation timeline.'
  }]

},
{
  id: '3',
  contactName: 'Marcus Johnson',
  company: 'Apex Dynamics',
  avatar: 'https://i.pravatar.cc/150?u=marcus',
  direction: 'missed' as const,
  duration: '00:00',
  timeAgo: '4 hours ago',
  date: 'Oct 24, 2023 at 9:00 AM',
  hasInsights: false,
  transcript: []
},
{
  id: '4',
  contactName: 'David Chen',
  company: 'Quantum Logistics',
  avatar: 'https://i.pravatar.cc/150?u=david',
  direction: 'incoming' as const,
  duration: '24:15',
  timeAgo: 'Yesterday',
  date: 'Oct 23, 2023 at 4:20 PM',
  hasInsights: true,
  transcript: [
  {
    speaker: 'client',
    time: '0:00',
    text: 'We are ready to move forward with the contract.'
  }]

},
{
  id: '5',
  contactName: 'Sarah Williams',
  company: 'Nexus Health',
  avatar: 'https://i.pravatar.cc/150?u=sarahw',
  direction: 'outgoing' as const,
  duration: '05:40',
  timeAgo: 'Yesterday',
  date: 'Oct 23, 2023 at 1:10 PM',
  hasInsights: true,
  transcript: []
},
{
  id: '6',
  contactName: 'James Wilson',
  company: 'Pioneer Tech',
  avatar: 'https://i.pravatar.cc/150?u=james',
  direction: 'incoming' as const,
  duration: '18:30',
  timeAgo: 'Oct 22',
  date: 'Oct 22, 2023 at 10:00 AM',
  hasInsights: true,
  transcript: []
},
{
  id: '7',
  contactName: 'Emily Davis',
  company: 'Starlight Media',
  avatar: 'https://i.pravatar.cc/150?u=emily',
  direction: 'missed' as const,
  duration: '00:00',
  timeAgo: 'Oct 21',
  date: 'Oct 21, 2023 at 3:45 PM',
  hasInsights: false,
  transcript: []
},
{
  id: '8',
  contactName: 'Michael Brown',
  company: 'Horizon Ventures',
  avatar: 'https://i.pravatar.cc/150?u=michaelb',
  direction: 'outgoing' as const,
  duration: '11:20',
  timeAgo: 'Oct 20',
  date: 'Oct 20, 2023 at 11:30 AM',
  hasInsights: true,
  transcript: []
}];

export function CallsPage() {
  const [selectedCallId, setSelectedCallId] = useState(mockCalls[0].id);
  const [isActiveCall, setIsActiveCall] = useState(false);
  const [contactCardOpen, setContactCardOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState({
    name: '',
    company: ''
  });
  const selectedCall =
  mockCalls.find((c) => c.id === selectedCallId) || mockCalls[0];
  const handleOpenContactCard = (name: string, company: string) => {
    setSelectedContact({
      name,
      company
    });
    setContactCardOpen(true);
  };
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center mb-5 flex-shrink-0">
        <h2 className="text-[15px] font-medium">Recent Calls</h2>
        <Button
          variant={isActiveCall ? 'destructive' : 'default'}
          size="sm"
          onClick={() => setIsActiveCall(!isActiveCall)}
          className="gap-2 h-8 text-[13px]">
          
          <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
          {isActiveCall ? 'End Demo Call' : 'Simulate Active Call'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">
        <div className="lg:col-span-4 xl:col-span-3 h-full">
          <CallLog
            calls={mockCalls}
            selectedCallId={selectedCallId}
            onSelectCall={setSelectedCallId}
            onOpenContactCard={handleOpenContactCard} />
          
        </div>
        <div className="lg:col-span-8 xl:col-span-9 h-full">
          <CallDetail
            call={selectedCall}
            isActiveCall={isActiveCall}
            onEndCall={() => setIsActiveCall(false)}
            onOpenContactCard={handleOpenContactCard} />
          
        </div>
      </div>

      <ContactCard
        open={contactCardOpen}
        onOpenChange={setContactCardOpen}
        contactName={selectedContact.name}
        company={selectedContact.company} />
      
    </div>);

}