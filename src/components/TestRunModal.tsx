import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/Dialog';
import { Button } from './ui/Button';
import { ScrollArea } from './ui/ScrollArea';
import { Badge } from './ui/Badge';
import { Progress } from './ui/Progress';
import {
  Play,
  CheckCircle2,
  AlertCircle,
  Clock,
  Loader2,
  ChevronRight,
} from 'lucide-react';

interface TestRunModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nodes?: any[];
}

export function TestRunModal({ open, onOpenChange, nodes = [] }: TestRunModalProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  
  const testSteps = nodes.map(node => ({
    id: node.id,
    name: node.title,
    time: '12ms',
    details: 'Simulated execution for node testing.'
  }));
  
  // Provide fallbacks if canvas is empty
  const activeSteps = testSteps.length > 0 ? testSteps : [
    { id: '1', name: 'Empty Canvas', time: '0ms', details: 'No nodes configured.' }
  ];
  // Simulate a test run
  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsRunning(false);
            return 100;
          }
          return prev + 25;
        });
        setCurrentStep((prev) => Math.min(prev + 1, activeSteps.length - 1));
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [isRunning]);
  const handleStartTest = () => {
    setIsRunning(true);
    setProgress(0);
    setCurrentStep(0);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-4 border-b border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-lg tracking-tight">
                Test Workflow Run
              </DialogTitle>
              <p className="text-[13px] text-muted-foreground mt-1">
                Simulate a run using recent data to ensure everything works
                correctly.
              </p>
            </div>
            <Badge
              variant="outline"
              className="font-normal text-[11px] bg-background">
              
              <Clock className="h-3 w-3 mr-1" strokeWidth={1.5} />
              Simulation Mode
            </Badge>
          </div>
        </DialogHeader>

        <div className="p-6">
          {/* Controls & Progress */}
          <div className="flex items-center gap-4 mb-6">
            <Button
              onClick={handleStartTest}
              disabled={isRunning}
              className="gap-2 min-w-[140px]">
              
              {isRunning ?
              <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                  Running...
                </> :
              progress === 100 ?
              <>
                  <RefreshCw className="h-4 w-4" strokeWidth={1.5} />
                  Run Again
                </> :

              <>
                  <Play className="h-4 w-4" strokeWidth={1.5} />
                  Start Test
                </>
              }
            </Button>

            <div className="flex-1 space-y-1.5">
              <div className="flex justify-between text-[12px] font-medium text-muted-foreground">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>

          {/* Execution Log */}
          <div className="border border-border rounded-md bg-muted/10 overflow-hidden">
            <div className="bg-muted/30 px-4 py-2 border-b border-border flex items-center justify-between">
              <span className="text-[12px] font-medium uppercase tracking-wider text-muted-foreground">
                Execution Log
              </span>
              <span className="text-[12px] font-mono text-muted-foreground">
                Run ID: tr_8f92a1b
              </span>
            </div>

            <ScrollArea className="h-[280px]">
              <div className="p-2">
                {activeSteps.map((step, idx) => {
                  // Determine status based on simulation progress
                  let status = 'pending';
                  if (progress === 100) status = 'success';else
                  if (idx < currentStep) status = 'success';else
                  if (idx === currentStep && isRunning) status = 'running';
                  return (
                    <div
                      key={step.id}
                      className={`flex gap-3 p-3 rounded-md transition-colors ${status === 'running' ? 'bg-muted/50 border border-border/50' : 'border border-transparent'}`}>
                      
                      <div className="mt-0.5 flex-shrink-0">
                        {status === 'success' ?
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-500"
                          strokeWidth={2} /> :

                        status === 'running' ?
                        <Loader2
                          className="h-4 w-4 text-blue-500 animate-spin"
                          strokeWidth={2} /> :

                        status === 'error' ?
                        <AlertCircle
                          className="h-4 w-4 text-destructive"
                          strokeWidth={2} /> :


                        <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/30" />
                        }
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h5
                            className={`text-[13px] font-medium ${status === 'pending' ? 'text-muted-foreground' : 'text-foreground'}`}>
                            
                            {step.name}
                          </h5>
                          <span className="text-[11px] font-mono text-muted-foreground">
                            {status === 'success' ?
                            step.time :
                            status === 'running' ?
                            '...' :
                            ''}
                          </span>
                        </div>

                        {(status === 'success' || status === 'running') &&
                        <div className="text-[12px] text-muted-foreground bg-background border border-border/50 rounded p-2 mt-2 font-mono">
                            <div className="flex items-start gap-2">
                              <ChevronRight
                              className="h-3 w-3 mt-0.5 flex-shrink-0"
                              strokeWidth={1.5} />
                            
                              <span className="line-clamp-2">
                                {step.details}
                              </span>
                            </div>

                            {/* Mock output for AI step */}
                            {step.id === 's3' && status === 'success' &&
                          <div className="mt-2 pt-2 border-t border-border/50 text-emerald-600">
                                Output: "Technical Issue"
                              </div>
                          }
                          </div>
                        }
                      </div>
                    </div>);

                })}
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>);

}