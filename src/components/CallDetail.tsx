import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/Tabs';
import { Button } from './ui/Button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
import { ScrollArea } from './ui/ScrollArea';
import {
  Mic,
  MicOff,
  Pause,
  PhoneOff,
  Play,
  ArrowRightLeft,
  Sparkles,
  FileText } from
'lucide-react';
import { CallInsights } from './CallInsights';
interface CallDetailProps {
  call: any;
  isActiveCall: boolean;
  onEndCall: () => void;
  onOpenContactCard: (name: string, company: string) => void;
}
export function CallDetail({
  call,
  isActiveCall,
  onEndCall,
  onOpenContactCard
}: CallDetailProps) {
  const [seconds, setSeconds] = useState(225);
  const [isMuted, setIsMuted] = useState(false);
  useEffect(() => {
    if (!isActiveCall) return;
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [isActiveCall]);
  const formatTime = (s: number) =>
  `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  if (isActiveCall) {
    return (
      <div className="flex flex-col h-full space-y-4">
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-background border border-border rounded-md p-6 relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-px bg-muted">
            <motion.div
              className="h-full bg-foreground"
              animate={{
                width: ['0%', '100%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear'
              }} />
            
          </div>

          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Avatar
                className="h-14 w-14 cursor-pointer"
                onClick={() =>
                onOpenContactCard(call.contactName, call.company)
                }>
                
                <AvatarImage src={call.avatar} />
                <AvatarFallback>
                  {call.contactName.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2
                  className="text-xl font-semibold tracking-tight cursor-pointer hover:underline"
                  onClick={() =>
                  onOpenContactCard(call.contactName, call.company)
                  }>
                  
                  {call.contactName}
                </h2>
                <p className="text-[13px] text-muted-foreground">
                  {call.company}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 bg-muted text-foreground px-3 py-1 rounded-full text-[13px] font-medium">
                <span className="h-2 w-2 rounded-full bg-foreground animate-pulse"></span>
                In Progress
              </div>
              <div className="text-3xl font-mono font-light tracking-wider">
                {formatTime(seconds)}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-8">
            <Button
              variant={isMuted ? 'secondary' : 'outline'}
              size="icon"
              className="h-12 w-12 rounded-full"
              onClick={() => setIsMuted(!isMuted)}>
              
              {isMuted ?
              <MicOff className="h-5 w-5" strokeWidth={1.5} /> :

              <Mic className="h-5 w-5" strokeWidth={1.5} />
              }
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full">
              
              <Pause className="h-5 w-5" strokeWidth={1.5} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full">
              
              <ArrowRightLeft className="h-5 w-5" strokeWidth={1.5} />
            </Button>
            <Button
              variant="destructive"
              size="icon"
              className="h-12 w-12 rounded-full"
              onClick={onEndCall}>
              
              <PhoneOff className="h-5 w-5" strokeWidth={1.5} />
            </Button>
          </div>

          <div className="bg-muted/50 rounded-md p-4 border border-border">
            <div className="flex items-center gap-2 mb-2 text-[13px] font-medium text-foreground">
              <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              <span className="flex items-center gap-0.5">
                AI is listening
                <motion.span
                  animate={{
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5
                  }}>
                  
                  .
                </motion.span>
                <motion.span
                  animate={{
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    delay: 0.2
                  }}>
                  
                  .
                </motion.span>
                <motion.span
                  animate={{
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    delay: 0.4
                  }}>
                  
                  .
                </motion.span>
              </span>
            </div>
            <textarea
              className="w-full bg-transparent border-none resize-none focus:ring-0 p-0 text-[13px] text-foreground placeholder:text-muted-foreground outline-none"
              rows={3}
              placeholder="Type manual notes here..." />
            
          </div>
        </motion.div>
      </div>);

  }
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader className="border-b border-border pb-5">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <Avatar
              className="h-10 w-10 cursor-pointer"
              onClick={() => onOpenContactCard(call.contactName, call.company)}>
              
              <AvatarImage src={call.avatar} />
              <AvatarFallback>
                {call.contactName.substring(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle
                className="text-[15px] cursor-pointer hover:underline"
                onClick={() =>
                onOpenContactCard(call.contactName, call.company)
                }>
                
                {call.contactName}
              </CardTitle>
              <p className="text-[13px] text-muted-foreground">
                {call.company} · {call.date}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-[13px]"
            onClick={() => onOpenContactCard(call.contactName, call.company)}>
            
            View Contact
          </Button>
        </div>

        <div className="mt-4 flex items-center gap-3 bg-muted/30 p-3 rounded-md border border-border">
          <Button
            variant="secondary"
            size="icon"
            className="h-7 w-7 rounded-full flex-shrink-0">
            
            <Play className="h-3.5 w-3.5 ml-0.5" strokeWidth={1.5} />
          </Button>
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-foreground w-1/3 rounded-full" />
          </div>
          <span className="text-[12px] font-mono text-muted-foreground">
            {call.duration}
          </span>
        </div>
      </CardHeader>

      <Tabs defaultValue="insights" className="flex-1 flex flex-col min-h-0">
        <div className="px-6 border-b border-border flex-shrink-0">
          <TabsList className="bg-transparent h-10 p-0 space-x-6">
            <TabsTrigger
              value="insights"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-0 h-10 text-[13px] flex items-center gap-1.5">
              
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} /> AI Insights
            </TabsTrigger>
            <TabsTrigger
              value="transcript"
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-0 h-10 text-[13px] flex items-center gap-1.5">
              
              <FileText className="h-3.5 w-3.5" strokeWidth={1.5} /> Transcript
            </TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6">
            <TabsContent value="insights" className="mt-0">
              <CallInsights />
            </TabsContent>

            <TabsContent value="transcript" className="mt-0 space-y-5">
              {call.transcript.map((msg: any, i: number) =>
              <div
                key={i}
                className={`flex gap-3 ${msg.speaker === 'agent' ? 'flex-row-reverse' : ''}`}>
                
                  <Avatar className="h-7 w-7 flex-shrink-0 mt-1">
                    {msg.speaker === 'agent' ?
                  <>
                        <AvatarImage src="https://i.pravatar.cc/150?u=sarah" />
                        <AvatarFallback>SJ</AvatarFallback>
                      </> :

                  <>
                        <AvatarImage src={call.avatar} />
                        <AvatarFallback>
                          {call.contactName.substring(0, 2)}
                        </AvatarFallback>
                      </>
                  }
                  </Avatar>
                  <div
                  className={`flex flex-col ${msg.speaker === 'agent' ? 'items-end' : 'items-start'} max-w-[80%]`}>
                  
                    <span className="text-[11px] text-muted-foreground mb-1">
                      {msg.speaker === 'agent' ?
                    'Sarah Jenkins' :
                    call.contactName}{' '}
                      · {msg.time}
                    </span>
                    <div
                    className={`p-3 rounded-md text-[13px] leading-relaxed ${msg.speaker === 'agent' ? 'bg-foreground text-background rounded-tr-none' : 'bg-muted text-foreground rounded-tl-none'}`}>
                    
                      {msg.text}
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </Card>);

}