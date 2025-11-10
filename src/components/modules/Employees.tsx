import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Plus, Edit, Trash2, UserPlus, Mail, Phone, Calendar } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  location: string;
  status: string;
  shift: string;
  hierarchyLevel: number;
  salary: number;
  hireDate: string;
  reportsTo: string | null;
  avatar?: string;
}

interface EmployeesProps {
  currentUserRole: string;
  employees?: Employee[];
}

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

const statusColors = {
  active: 'bg-green-600',
  inactive: 'bg-red-600',
  on_leave: 'bg-yellow-600'
};

const statusLabels = {
  active: 'Active',
  inactive: 'Inactive',
  on_leave: 'On Leave'
};

const hierarchyLabels = {
  1: 'Level 1 - Executive',
  2: 'Level 2 - Senior Management', 
  3: 'Level 3 - Department Head',
  4: 'Level 4 - Supervisor',
  5: 'Level 5 - Frontline Staff'
};

export function Employees({ currentUserRole, employees: initialEmployees = [] }: EmployeesProps) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  
  // Filter employees based on user access level
  const getAccessibleEmployees = () => {
    if (currentUserRole === 'owner' || currentUserRole === 'general_manager') {
      return employees; // Can see all employees across all properties
    } else if (currentUserRole === 'department_manager') {
      // Can see employees in their department and below
      return employees.filter(emp => emp.hierarchyLevel >= 3);
    } else {
      // Supervisors and below can only see basic info of colleagues
      return employees.filter(emp => emp.hierarchyLevel >= 4);
    }
  };
  
  const accessibleEmployees = getAccessibleEmployees();
  
  // Check if user can perform management actions
  const canManageEmployees = ['owner', 'general_manager', 'department_manager'].includes(currentUserRole);
  const canViewSalaries = ['owner', 'general_manager', 'department_manager', 'finance'].includes(currentUserRole);
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'front_desk',
    department: '',
    location: 'Grand Vista Manhattan',
    status: 'active',
    shift: 'Day Shift',
    hierarchyLevel: 5,
    hireDate: new Date().toISOString().split('T')[0],
    salary: 40000,
    reportsTo: null as string | null
  });

  const handleAddEmployee = () => {
    const employee: Employee = {
      ...newEmployee,
      id: `emp-${Date.now()}`
    };
    setEmployees(prev => [...prev, employee]);
    setNewEmployee({
      name: '',
      email: '',
      phone: '',
      role: 'front_desk',
      department: '',
      location: 'Grand Vista Manhattan',
      status: 'active',
      shift: 'Day Shift',
      hierarchyLevel: 5,
      hireDate: new Date().toISOString().split('T')[0],
      salary: 40000,
      reportsTo: null
    });
    setIsAddEmployeeOpen(false);
    toast.success('Employee added successfully!');
  };

  const handleUpdateStatus = (employeeId: string, newStatus: string) => {
    setEmployees(prev => prev.map(emp => 
      emp.id === employeeId ? { ...emp, status: newStatus } : emp
    ));
    toast.success('Employee status updated!');
  };

  const handleDeleteEmployee = (employeeId: string) => {
    setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
    toast.success('Employee removed!');
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const stats = {
    totalEmployees: accessibleEmployees.length,
    activeEmployees: accessibleEmployees.filter(e => e.status === 'active').length,
    onLeaveEmployees: accessibleEmployees.filter(e => e.status === 'on_leave').length,
    avgSalary: canViewSalaries && accessibleEmployees.length > 0 ? Math.round(accessibleEmployees.reduce((sum, emp) => sum + emp.salary, 0) / accessibleEmployees.length) : 0,
    properties: new Set(accessibleEmployees.map(e => e.location)).size,
    departments: new Set(accessibleEmployees.map(e => e.department)).size
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Employee Management</h1>
          <p className="text-muted-foreground">Manage hotel staff and their information</p>
        </div>
        {canManageEmployees && (
          <Dialog open={isAddEmployeeOpen} onOpenChange={setIsAddEmployeeOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Employee
              </Button>
            </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Employee</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={newEmployee.name}
                  onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={newEmployee.email}
                  onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
                  placeholder="john@luxestay.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={newEmployee.phone}
                  onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={newEmployee.role} onValueChange={(value) => setNewEmployee({...newEmployee, role: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="department_manager">Department Manager</SelectItem>
                    <SelectItem value="supervisor">Supervisor</SelectItem>
                    <SelectItem value="front_desk">Front Desk Agent</SelectItem>
                    <SelectItem value="housekeeping">Room Attendant</SelectItem>
                    <SelectItem value="maintenance">Maintenance Engineer</SelectItem>
                    <SelectItem value="concierge">Guest Concierge</SelectItem>
                    <SelectItem value="security">Security Officer</SelectItem>
                    <SelectItem value="f_and_b">F&B Associate</SelectItem>
                    <SelectItem value="finance">Finance Specialist</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Input
                  value={newEmployee.department}
                  onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}
                  placeholder="Operations"
                />
              </div>
              <div className="space-y-2">
                <Label>Hire Date</Label>
                <Input
                  type="date"
                  value={newEmployee.hireDate}
                  onChange={(e) => setNewEmployee({...newEmployee, hireDate: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Annual Salary</Label>
                <Input
                  type="number"
                  value={newEmployee.salary}
                  onChange={(e) => setNewEmployee({...newEmployee, salary: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Select value={newEmployee.location} onValueChange={(value) => setNewEmployee({...newEmployee, location: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Grand Vista Manhattan">Grand Vista Manhattan</SelectItem>
                    <SelectItem value="Grand Vista Miami Beach">Grand Vista Miami Beach</SelectItem>
                    <SelectItem value="Grand Vista London">Grand Vista London</SelectItem>
                    <SelectItem value="Grand Vista Paris">Grand Vista Paris</SelectItem>
                    <SelectItem value="Grand Vista Tokyo">Grand Vista Tokyo</SelectItem>
                    <SelectItem value="Grand Vista Dubai">Grand Vista Dubai</SelectItem>
                    <SelectItem value="Grand Vista Singapore">Grand Vista Singapore</SelectItem>
                    <SelectItem value="Grand Vista Sydney">Grand Vista Sydney</SelectItem>
                    <SelectItem value="Grand Vista Rome">Grand Vista Rome</SelectItem>
                    <SelectItem value="Grand Vista Maldives">Grand Vista Maldives</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={newEmployee.status} onValueChange={(value) => setNewEmployee({...newEmployee, status: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="on_leave">On Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button onClick={handleAddEmployee} className="w-full mt-4">
              Add Employee
            </Button>
          </DialogContent>
        </Dialog>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalEmployees}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeEmployees}</div>
            <p className="text-xs text-muted-foreground">
              {stats.onLeaveEmployees} on leave
            </p>
          </CardContent>
        </Card>

        {canViewSalaries && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Salary</CardTitle>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.avgSalary.toLocaleString()}</div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Properties</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.properties}</div>
            <p className="text-xs text-muted-foreground">
              {stats.departments} departments
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Employee Table */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Role & Level</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={employee.avatar} />
                      <AvatarFallback>{getInitials(employee.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{employee.name}</div>
                      <div className="text-sm text-muted-foreground">{employee.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{roleLabels[employee.role] || employee.role}</div>
                      <div className="text-sm text-muted-foreground">
                        {hierarchyLabels[employee.hierarchyLevel] || `Level ${employee.hierarchyLevel}`}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{employee.department}</div>
                      <div className="text-sm text-muted-foreground">{employee.shift}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="font-medium">{employee.location}</div>
                      <div className="text-muted-foreground">Property</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{employee.phone}</div>
                      <div className="text-muted-foreground">{employee.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>${employee.salary.toLocaleString()}</TableCell>
                  <TableCell>
                    <Select 
                      value={employee.status} 
                      onValueChange={(value: string) => handleUpdateStatus(employee.id, value)}
                    >
                      <SelectTrigger className="w-32">
                        <Badge className={`${statusColors[employee.status]} text-white`}>
                          {statusLabels[employee.status]}
                        </Badge>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="on_leave">On Leave</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => toast.info(`Editing ${employee.name}'s profile`)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {currentUserRole === 'owner' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteEmployee(employee.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}