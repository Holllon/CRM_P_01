import { Bell, Search, Menu } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
import { ThemeToggle } from './ThemeToggle';

interface DashboardHeaderProps {
  activePage: string;
}

export function DashboardHeader({ activePage }: DashboardHeaderProps) {
  const title =
  activePage === 'calls' ?
  'Phone Calls' :
  activePage === 'templates' ?
  'Templates' :
  activePage === 'workflows' ?
  'Flows' :
  activePage === 'reports' ?
  'Reports' :
  'Dashboard';
  const subtitle =
  activePage === 'calls' ?
  'Manage your conversations and AI insights' :
  activePage === 'templates' ?
  'Browse and apply ready-made workflows' :
  activePage === 'workflows' ?
  'Automate your business processes' :
  activePage === 'reports' ?
  'Performance overview and analytics' :
  'Welcome back, Sarah';
  return (
    <header className="sticky top-0 z-10 flex-shrink-0 flex h-14 bg-background border-b border-border px-4 sm:px-6 lg:px-8">
      <div className="flex-1 flex items-center justify-between">
        <div className="flex items-center gap-4 lg:hidden">
          <Button variant="ghost" size="icon" className="-ml-2">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="font-medium text-[15px]">Basepoint</div>
        </div>

        <div className="hidden lg:flex flex-col justify-center">
          <h1 className="text-[15px] font-medium leading-tight tracking-tight text-foreground">
            {title}
          </h1>
          <p className="text-[13px] text-muted-foreground">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex relative w-56">
            <Search
              className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
              strokeWidth={1.5} />
            
            <Input
              type="search"
              placeholder="Search..."
              className="w-full pl-9 h-9 bg-background border-border text-[13px]" />
            
          </div>

          <ThemeToggle />

          <Button variant="ghost" size="icon" className="relative h-8 w-8">
            <Bell className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-foreground"></span>
          </Button>

          <div className="lg:hidden">
            <Avatar className="h-7 w-7">
              <AvatarImage
                src="https://i.pravatar.cc/150?u=sarah"
                alt="Sarah Jenkins" />
              
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>);

}