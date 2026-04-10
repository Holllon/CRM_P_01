import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Key, 
  Building2, 
  Users, 
  CreditCard, 
  Blocks,
  Shield,
  Upload,
  CheckCircle2
} from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Separator } from './ui/Separator';
import { Switch } from './ui/Switch';
import { Avatar, AvatarImage, AvatarFallback } from './ui/Avatar';

type SettingsTab = 
  | 'profile' 
  | 'notifications' 
  | 'security' 
  | 'workspace-general' 
  | 'members' 
  | 'billing' 
  | 'integrations';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  const navigation = [
    {
      group: 'My Account',
      items: [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Key },
      ]
    },
    {
      group: 'Workspace',
      items: [
        { id: 'workspace-general', label: 'General', icon: Building2 },
        { id: 'members', label: 'Members', icon: Users },
        { id: 'billing', label: 'Billing', icon: CreditCard },
        { id: 'integrations', label: 'Integrations', icon: Blocks },
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden relative">
      <div className="flex-1 flex max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 overflow-hidden gap-8">
        
        {/* Left Navigation Sidebar */}
        <div className="w-[240px] flex-shrink-0 flex flex-col h-full overflow-y-auto pr-4 hidden md:flex">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Settings</h1>
            <p className="text-[13px] text-muted-foreground mt-1">Manage your account and workspace preferences.</p>
          </div>

          <div className="space-y-6">
            {navigation.map((group, idx) => (
              <div key={idx}>
                <h4 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">
                  {group.group}
                </h4>
                <nav className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id as SettingsTab)}
                        className={`w-full flex items-center px-2 py-1.5 rounded-md transition-colors group ${
                          isActive 
                            ? 'bg-muted/50 text-foreground' 
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                        }`}
                      >
                        <item.icon 
                          className={`mr-2.5 h-[15px] w-[15px] ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`} 
                          strokeWidth={2} 
                        />
                        <span className={`text-[13px] ${isActive ? 'font-medium' : ''}`}>
                          {item.label}
                        </span>
                      </button>
                    )
                  })}
                </nav>
              </div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 max-w-2xl overflow-y-auto pb-12">
          {activeTab === 'profile' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h2 className="text-lg font-medium tracking-tight mb-1">Profile</h2>
                <p className="text-[13px] text-muted-foreground">Manage your personal information and how others see you.</p>
              </div>
              <Separator />

              <div className="space-y-6">
                <div>
                  <h3 className="text-[13px] font-medium mb-3">Avatar</h3>
                  <div className="flex items-center gap-5">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src="https://i.pravatar.cc/150?u=sarah" />
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2">
                       <Button variant="outline" size="sm" className="h-8 text-[12px] gap-2">
                         <Upload className="h-3.5 w-3.5" />
                         Upload new
                       </Button>
                       <p className="text-[11px] text-muted-foreground">JPG, GIF or PNG. 1MB max.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[13px]">First name</Label>
                    <Input defaultValue="Sarah" className="h-9 text-[13px]" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[13px]">Last name</Label>
                    <Input defaultValue="Jenkins" className="h-9 text-[13px]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[13px]">Email address</Label>
                  <Input defaultValue="sarah.j@axon.internal" className="h-9 text-[13px]" />
                </div>

                <div className="space-y-2">
                  <Label className="text-[13px]">Timezone</Label>
                  <Input defaultValue="Pacific Time (US & Canada)" className="h-9 text-[13px]" />
                  <p className="text-[11px] text-muted-foreground">Used for reminders and scheduling.</p>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <Button className="h-9 px-4 text-[13px]">Save Changes</Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'workspace-general' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div>
                <h2 className="text-lg font-medium tracking-tight mb-1">Workspace Settings</h2>
                <p className="text-[13px] text-muted-foreground">Manage details for your entire organization.</p>
              </div>
              <Separator />

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-[13px]">Workspace Name</Label>
                  <Input defaultValue="Acme Corp" className="h-9 text-[13px]" />
                </div>

                <div className="space-y-2">
                  <Label className="text-[13px]">Workspace URL</Label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-border bg-muted/50 text-muted-foreground sm:text-[13px]">
                      axon.crm/
                    </span>
                    <Input defaultValue="acmecorp" className="rounded-l-none h-9 text-[13px] flex-1" />
                  </div>
                </div>

                <Separator />
                
                <div className="space-y-4">
                  <h3 className="text-[13px] font-medium text-destructive">Danger Zone</h3>
                  <div className="p-4 border border-destructive/20 bg-destructive/5 rounded-md flex items-center justify-between">
                    <div>
                      <h4 className="text-[13px] font-medium text-foreground">Delete Workspace</h4>
                      <p className="text-[12px] text-muted-foreground mt-1">Permanently remove your workspace and all of its contents.</p>
                    </div>
                    <Button variant="destructive" size="sm" className="h-8 text-[12px]">Delete Workspace</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'profile' && activeTab !== 'workspace-general' && (
             <div className="flex flex-col items-center justify-center h-64 text-center animate-in fade-in duration-500">
               <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                 <Shield className="h-5 w-5 text-muted-foreground" />
               </div>
               <h3 className="text-[14px] font-medium">Under Construction</h3>
               <p className="text-[13px] text-muted-foreground mt-1.5 max-w-sm">
                 The {activeTab} settings panel is currently being designed to match our new aesthetics.
               </p>
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
