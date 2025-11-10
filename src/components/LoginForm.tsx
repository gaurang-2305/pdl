import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Building2, User as UserIcon, Lock, Shield, Clock, MapPin, Star, Crown, Award, Users, Briefcase } from "lucide-react";

export interface User {
  id: string;
  username: string;
  password: string;
  role: 'owner' | 'general_manager' | 'department_manager' | 'supervisor' | 'front_desk' | 'housekeeping' | 'maintenance' | 'concierge' | 'security' | 'f_and_b' | 'finance';
  name: string;
  email: string;
  department: string;
  location: string;
  shift?: string;
  employeeId: string;
  hierarchyLevel: number;
  reportsTo?: string;
}

interface LoginFormProps {
  onLogin: (user: User) => void;
}

// Comprehensive Hotel Chain Staff Structure
const mockUsers: User[] = [
  // LEVEL 1: OWNERS/BOARD OF DIRECTORS
  {
    id: '1',
    username: 'owner',
    password: 'owner123',
    role: 'owner',
    name: 'Victoria Grandmont',
    email: 'victoria.grandmont@grandvistahotels.com',
    department: 'Board of Directors',
    location: 'Corporate Headquarters',
    employeeId: 'BOD001',
    hierarchyLevel: 1
  },
  {
    id: '2',
    username: 'chairman',
    password: 'chairman123',
    role: 'owner',
    name: 'Robert Wellington III',
    email: 'robert.wellington@grandvistahotels.com',
    department: 'Board of Directors',
    location: 'Corporate Headquarters',
    employeeId: 'BOD002',
    hierarchyLevel: 1
  },

  // LEVEL 2: GENERAL MANAGERS
  {
    id: '3',
    username: 'gm_nyc',
    password: 'gm123',
    role: 'general_manager',
    name: 'Alexander Chen',
    email: 'alexander.chen@grandvistahotels.com',
    department: 'Executive Management',
    location: 'Grand Vista Manhattan',
    employeeId: 'GM001',
    hierarchyLevel: 2,
    reportsTo: 'BOD001'
  },
  {
    id: '4',
    username: 'gm_miami',
    password: 'gm123',
    role: 'general_manager',
    name: 'Isabella Rodriguez',
    email: 'isabella.rodriguez@grandvistahotels.com',
    department: 'Executive Management',
    location: 'Grand Vista Miami Beach',
    employeeId: 'GM002',
    hierarchyLevel: 2,
    reportsTo: 'BOD001'
  },

  // LEVEL 3: DEPARTMENT MANAGERS
  {
    id: '5',
    username: 'frontdesk_mgr',
    password: 'mgr123',
    role: 'department_manager',
    name: 'Sarah Thompson',
    email: 'sarah.thompson@grandvistahotels.com',
    department: 'Front Office Operations',
    location: 'Grand Vista Manhattan',
    shift: 'Day Shift',
    employeeId: 'MGR001',
    hierarchyLevel: 3,
    reportsTo: 'GM001'
  },
  {
    id: '6',
    username: 'housekeeping_mgr',
    password: 'mgr123',
    role: 'department_manager',
    name: 'Maria Santos',
    email: 'maria.santos@grandvistahotels.com',
    department: 'Housekeeping Operations',
    location: 'Grand Vista Manhattan',
    shift: 'Day Shift',
    employeeId: 'MGR002',
    hierarchyLevel: 3,
    reportsTo: 'GM001'
  },
  {
    id: '7',
    username: 'maintenance_mgr',
    password: 'mgr123',
    role: 'department_manager',
    name: 'David Kumar',
    email: 'david.kumar@grandvistahotels.com',
    department: 'Engineering & Maintenance',
    location: 'Grand Vista Manhattan',
    shift: 'All Hours',
    employeeId: 'MGR003',
    hierarchyLevel: 3,
    reportsTo: 'GM001'
  },
  {
    id: '8',
    username: 'fnb_mgr',
    password: 'mgr123',
    role: 'department_manager',
    name: 'Antoine Dubois',
    email: 'antoine.dubois@grandvistahotels.com',
    department: 'Food & Beverage',
    location: 'Grand Vista Manhattan',
    shift: 'Day Shift',
    employeeId: 'MGR004',
    hierarchyLevel: 3,
    reportsTo: 'GM001'
  },

  // LEVEL 4: SUPERVISORS
  {
    id: '9',
    username: 'supervisor_fd',
    password: 'sup123',
    role: 'supervisor',
    name: 'Jennifer Park',
    email: 'jennifer.park@grandvistahotels.com',
    department: 'Front Office Operations',
    location: 'Grand Vista Manhattan',
    shift: 'Evening Shift',
    employeeId: 'SUP001',
    hierarchyLevel: 4,
    reportsTo: 'MGR001'
  },
  {
    id: '10',
    username: 'supervisor_hk',
    password: 'sup123',
    role: 'supervisor',
    name: 'Carmen Rodriguez',
    email: 'carmen.rodriguez@grandvistahotels.com',
    department: 'Housekeeping Operations',
    location: 'Grand Vista Manhattan',
    shift: 'Day Shift',
    employeeId: 'SUP002',
    hierarchyLevel: 4,
    reportsTo: 'MGR002'
  },

  // LEVEL 5: FRONTLINE EMPLOYEES
  {
    id: '11',
    username: 'frontdesk',
    password: 'front123',
    role: 'front_desk',
    name: 'Michael Zhang',
    email: 'michael.zhang@grandvistahotels.com',
    department: 'Guest Services',
    location: 'Grand Vista Manhattan',
    shift: 'Morning Shift',
    employeeId: 'FD001',
    hierarchyLevel: 5,
    reportsTo: 'SUP001'
  },
  {
    id: '12',
    username: 'housekeeping',
    password: 'house123',
    role: 'housekeeping',
    name: 'Ana Gutierrez',
    email: 'ana.gutierrez@grandvistahotels.com',
    department: 'Room Attendant',
    location: 'Grand Vista Manhattan',
    shift: 'Day Shift',
    employeeId: 'HK001',
    hierarchyLevel: 5,
    reportsTo: 'SUP002'
  },
  {
    id: '13',
    username: 'maintenance',
    password: 'maint123',
    role: 'maintenance',
    name: 'Robert Johnson',
    email: 'robert.johnson@grandvistahotels.com',
    department: 'Engineering & Maintenance',
    location: 'Grand Vista Manhattan',
    shift: 'All Hours',
    employeeId: 'MT001',
    hierarchyLevel: 5,
    reportsTo: 'MGR003'
  },
  {
    id: '14',
    username: 'concierge',
    password: 'concierge123',
    role: 'concierge',
    name: 'Sophie Chen',
    email: 'sophie.chen@grandvistahotels.com',
    department: 'Guest Relations',
    location: 'Grand Vista Manhattan',
    shift: 'Evening Shift',
    employeeId: 'CN001',
    hierarchyLevel: 5,
    reportsTo: 'SUP001'
  },
  {
    id: '15',
    username: 'security',
    password: 'security123',
    role: 'security',
    name: 'Marcus Davis',
    email: 'marcus.davis@grandvistahotels.com',
    department: 'Security Services',
    location: 'Grand Vista Manhattan',
    shift: 'Night Shift',
    employeeId: 'SC001',
    hierarchyLevel: 5,
    reportsTo: 'MGR001'
  },
  {
    id: '16',
    username: 'finance',
    password: 'finance123',
    role: 'finance',
    name: 'Emma Thompson',
    email: 'emma.thompson@grandvistahotels.com',
    department: 'Finance & Accounting',
    location: 'Grand Vista Manhattan',
    shift: 'Day Shift',
    employeeId: 'FN001',
    hierarchyLevel: 5,
    reportsTo: 'GM001'
  }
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

const hierarchyIcons = {
  1: Crown,
  2: Award,
  3: Users,
  4: Briefcase,
  5: UserIcon
};

const hierarchyLabels = {
  1: 'Executive Leadership',
  2: 'General Management',
  3: 'Department Management',
  4: 'Supervision',
  5: 'Operations'
};

export function LoginForm({ onLogin }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedDemo, setSelectedDemo] = useState('');
  const [error, setError] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const user = mockUsers.find(u => u.username === username && u.password === password);
    
    if (user) {
      onLogin(user);
    } else {
      setError('Invalid credentials. Please check your username and password.');
    }
  };

  const handleDemoLogin = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      onLogin(user);
    }
  };

  const filteredUsers = mockUsers.filter(user => 
    selectedLocation === 'all' || user.location === selectedLocation
  );

  const groupedUsers = filteredUsers.reduce((acc, user) => {
    if (!acc[user.hierarchyLevel]) {
      acc[user.hierarchyLevel] = [];
    }
    acc[user.hierarchyLevel].push(user);
    return acc;
  }, {} as Record<number, User[]>);

  const locations = [...new Set(mockUsers.map(user => user.location))];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Hotel Chain Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1744782996368-dc5b7e697f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU5NDEwNTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Grand Vista Hotels"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 flex flex-col justify-center p-12 text-white">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <Building2 className="h-12 w-12 text-white" />
              </div>
              <div>
                <h1 className="text-5xl font-bold mb-2">Grand Vista Hotels</h1>
                <p className="text-xl text-white/90">Luxury Hotel Chain Management</p>
                <p className="text-lg text-white/70">Staff Portal System</p>
              </div>
            </div>
            
            <div className="space-y-4 text-white/90 mb-8">
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-yellow-400" />
                <span>Premium 5-Star Hotel Chain</span>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5" />
                <span>10 Destinations Worldwide</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5" />
                <span>2,500+ Premium Rooms</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5" />
                <span>650+ Professional Staff</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h3 className="font-semibold mb-4">Global Chain Overview</h3>
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <div className="text-white/70 mb-1">Total Properties</div>
                <div className="text-3xl font-bold">10</div>
              </div>
              <div>
                <div className="text-white/70 mb-1">Average Occupancy</div>
                <div className="text-3xl font-bold">89%</div>
              </div>
              <div>
                <div className="text-white/70 mb-1">Staff Members</div>
                <div className="text-3xl font-bold">650+</div>
              </div>
              <div>
                <div className="text-white/70 mb-1">Guest Satisfaction</div>
                <div className="text-3xl font-bold">96%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="w-full max-w-lg">
          {/* Mobile Header */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-primary rounded-xl p-3">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Grand Vista Hotels</h1>
                <p className="text-muted-foreground">Staff Management Portal</p>
              </div>
            </div>
          </div>

          <Card className="shadow-2xl border-0">
            <CardHeader className="text-center pb-6">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Shield className="h-6 w-6 text-primary" />
                Hotel Chain Access Portal
              </CardTitle>
              <p className="text-muted-foreground">
                Secure login for Grand Vista Hotels staff management system
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="username" className="flex items-center gap-2 text-base">
                    <UserIcon className="h-4 w-4" />
                    Employee Username
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your employee username"
                    className="h-12 text-base"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2 text-base">
                    <Lock className="h-4 w-4" />
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-12 text-base"
                    required
                  />
                </div>

                {error && (
                  <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      {error}
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full h-12 text-base font-medium">
                  <Lock className="h-4 w-4 mr-2" />
                  Access Hotel Chain System
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-3 text-muted-foreground">Demo Access by Hierarchy</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Label className="text-sm">Filter by Location:</Label>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      {locations.map(location => (
                        <SelectItem key={location} value={location}>{location}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="max-h-80 overflow-y-auto space-y-4">
                  {[1, 2, 3, 4, 5].map(level => {
                    const users = groupedUsers[level] || [];
                    if (users.length === 0) return null;
                    
                    const IconComponent = hierarchyIcons[level];
                    
                    return (
                      <div key={level} className="space-y-2">
                        <div className="flex items-center gap-2 py-2">
                          <IconComponent className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium text-muted-foreground">
                            Level {level}: {hierarchyLabels[level]}
                          </span>
                        </div>
                        <div className="grid gap-2">
                          {users.map((user) => (
                            <Button
                              key={user.id}
                              variant="outline"
                              onClick={() => handleDemoLogin(user.id)}
                              className="justify-start h-auto p-3 hover:bg-muted/50"
                            >
                              <div className="flex items-center gap-3 w-full">
                                <Badge className={`${roleColors[user.role]} text-white text-xs`}>
                                  {user.employeeId}
                                </Badge>
                                <div className="text-left flex-1">
                                  <div className="font-medium text-sm">{user.name}</div>
                                  <div className="text-xs text-muted-foreground">{roleLabels[user.role]}</div>
                                  <div className="text-xs text-muted-foreground">{user.department}</div>
                                  <div className="text-xs text-blue-600">{user.location}</div>
                                </div>
                                {user.shift && (
                                  <div className="text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3 inline mr-1" />
                                    {user.shift}
                                  </div>
                                )}
                              </div>
                            </Button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4 text-center">
                <p className="text-xs text-muted-foreground mb-2">Chain-wide System Status</p>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="font-medium">System Status</div>
                    <div className="text-green-600">● All Online</div>
                  </div>
                  <div>
                    <div className="font-medium">Active Properties</div>
                    <div className="text-muted-foreground">10/10</div>
                  </div>
                  <div>
                    <div className="font-medium">Last Sync</div>
                    <div className="text-muted-foreground">1 min ago</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}