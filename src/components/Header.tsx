import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { User, Calendar, Settings } from "lucide-react";

interface HeaderProps {
  currentView: 'guest' | 'admin';
  onViewChange: (view: 'guest' | 'admin') => void;
}

export function Header({ currentView, onViewChange }: HeaderProps) {
  return (
    <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-primary rounded-lg p-2">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-semibold">LuxeStay</h1>
              <p className="text-sm text-muted-foreground">Hotel Booking System</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Button
              variant={currentView === 'guest' ? 'default' : 'ghost'}
              onClick={() => onViewChange('guest')}
            >
              Guest Portal
            </Button>
            <Button
              variant={currentView === 'admin' ? 'default' : 'ghost'}
              onClick={() => onViewChange('admin')}
              className="flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              Admin Dashboard
            </Button>
          </nav>

          <div className="flex items-center space-x-3">
            <Badge variant="secondary" className="hidden sm:inline-flex">
              {currentView === 'admin' ? 'Staff Mode' : 'Guest Mode'}
            </Badge>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Account
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}