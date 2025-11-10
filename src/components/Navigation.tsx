import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  LayoutDashboard, 
  Users, 
  Bed, 
  Settings, 
  MapPin, 
  BarChart3, 
  UserCheck, 
  Building2,
  LogOut,
  Menu,
  X,
  TrendingUp
} from "lucide-react";
import { User } from "./LoginForm";
import { useState } from "react";

export type ModuleType = 'dashboard' | 'employees' | 'room_availability' | 'room_types' | 'settings' | 'destinations' | 'reports' | 'guests';

interface Module {
  id: ModuleType;
  label: string;
  icon: React.ComponentType<any>;
  requiredRoles: string[];
  description: string;
}

interface NavigationProps {
  user: User;
  activeModule: ModuleType;
  onModuleChange: (module: ModuleType) => void;
  onLogout: () => void;
}

const modules: Module[] = [
  { 
    id: 'dashboard' as ModuleType, 
    label: 'Overview Dashboard', 
    icon: LayoutDashboard, 
    requiredRoles: ['owner', 'general_manager', 'department_manager', 'supervisor', 'front_desk', 'concierge', 'housekeeping', 'maintenance', 'security', 'f_and_b', 'finance'],
    description: 'General overview and key metrics'
  },
  { 
    id: 'employees' as ModuleType, 
    label: 'Staff Management', 
    icon: Users, 
    requiredRoles: ['owner', 'general_manager', 'department_manager'],
    description: 'Manage employees, hiring, and HR functions'
  },
  { 
    id: 'room_availability' as ModuleType, 
    label: 'Room Operations', 
    icon: Bed, 
    requiredRoles: ['owner', 'general_manager', 'department_manager', 'supervisor', 'front_desk', 'housekeeping', 'maintenance'],
    description: 'Daily room management and housekeeping operations'
  },
  { 
    id: 'room_types' as ModuleType, 
    label: 'Room Configuration', 
    icon: Building2, 
    requiredRoles: ['owner', 'general_manager', 'department_manager'],
    description: 'Configure room types, pricing, and amenities'
  },
  { 
    id: 'guests' as ModuleType, 
    label: 'Guest Experience', 
    icon: UserCheck, 
    requiredRoles: ['owner', 'general_manager', 'department_manager', 'supervisor', 'front_desk', 'concierge'],
    description: 'Guest bookings, check-in/out, and service requests'
  },
  { 
    id: 'destinations' as ModuleType, 
    label: 'Chain Properties', 
    icon: MapPin, 
    requiredRoles: ['owner', 'general_manager'],
    description: 'Manage global hotel chain locations and expansion'
  },
  { 
    id: 'reports' as ModuleType, 
    label: 'Reports & Analytics', 
    icon: BarChart3, 
    requiredRoles: ['owner', 'general_manager', 'department_manager', 'supervisor', 'finance'],
    description: 'Comprehensive reporting and business intelligence'
  },
  { 
    id: 'settings' as ModuleType, 
    label: 'System Settings', 
    icon: Settings, 
    requiredRoles: ['owner', 'general_manager', 'maintenance'],
    description: 'System configuration and technical settings'
  },
];

const roleLabels = {
  owner: 'Chairman/Owner',
  general_manager: 'General Manager',
  department_manager: 'Department Manager',
  supervisor: 'Supervisor',
  front_desk: 'Front Desk Agent',
  housekeeping: 'Room Attendant',
  maintenance: 'Maintenance Engineer',
  concierge: 'Guest Concierge',
  security: 'Security Officer',
  f_and_b: 'F&B Associate',
  finance: 'Finance Specialist'
};

const roleColors = {
  owner: 'bg-purple-600',
  general_manager: 'bg-blue-600',
  department_manager: 'bg-indigo-600',
  supervisor: 'bg-green-600',
  front_desk: 'bg-teal-600',
  housekeeping: 'bg-orange-600',
  maintenance: 'bg-gray-600',
  concierge: 'bg-pink-600',
  security: 'bg-red-600',
  f_and_b: 'bg-yellow-600',
  finance: 'bg-emerald-600'
};

export function Navigation({ user, activeModule, onModuleChange, onLogout }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const accessibleModules = modules.filter(module => 
    module.requiredRoles.includes(user.role)
  );

  const handleModuleClick = (moduleId: ModuleType) => {
    onModuleChange(moduleId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform lg:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full max-h-screen">
          {/* Header */}
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-primary rounded-lg p-2">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="font-semibold">Grand Vista Hotels</h2>
                <p className="text-sm text-muted-foreground">Chain Management</p>
              </div>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{user.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{user.department}</p>
                </div>
              </div>
              <div className="mt-3">
                <Badge className={`${roleColors[user.role]} text-white`}>
                  {roleLabels[user.role]}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Navigation */}
          <nav className="flex-1 px-6 py-4 overflow-hidden hover:overflow-y-auto scrollbar-hide">
            <div className="space-y-2">
              {accessibleModules.map((module) => {
                const Icon = module.icon;
                const isActive = activeModule === module.id;
                
                return (
                  <div key={module.id} className="group">
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className="w-full justify-start p-3"
                      onClick={() => handleModuleClick(module.id)}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0 mr-3" />
                      <span className="text-left">{module.label}</span>
                    </Button>
                  </div>
                );
              })}
            </div>
          </nav>

          <Separator />

          {/* Footer */}
          <div className="p-6">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={onLogout}
            >
              <LogOut className="h-4 w-4 mr-3" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}