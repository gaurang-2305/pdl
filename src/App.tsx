import { useState } from "react";
import { LoginForm, User } from "./components/LoginForm";
import { Navigation, ModuleType } from "./components/Navigation";
import { Dashboard } from "./components/modules/Dashboard";
import { Employees } from "./components/modules/Employees";
import { RoomAvailability } from "./components/modules/RoomAvailability";
import { RoomTypes } from "./components/modules/RoomTypes";
import { Guests } from "./components/modules/Guests";
import { Destinations } from "./components/modules/Destinations";
import { Reports } from "./components/modules/Reports";
import { Settings } from "./components/modules/Settings";
import { Room } from "./components/RoomCard";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeModule, setActiveModule] = useState<ModuleType>('dashboard');

  // Comprehensive Hotel Chain Room Data (Sample from Manhattan Property)
  const [rooms, setRooms] = useState<Room[]>([
    // Presidential Suites (Floor 45-46) - Manhattan
    {
      id: "MAN-4501",
      name: "Presidential Manhattan Suite",
      type: "Presidential",
      price: 2500,
      image: "https://images.unsplash.com/photo-1626868449668-fb47a048d9cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzU5NDk2MTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.9,
      amenities: ["Butler Service", "Private Terrace", "Jacuzzi", "Full Kitchen", "City Skyline View", "24/7 Concierge"],
      capacity: 6,
      beds: "1 King Master + 1 Queen Guest + 2 Twin Beds",
      size: "200 sqm",
      availability: true,
      description: "The pinnacle of luxury hospitality with panoramic Manhattan views, dedicated butler service, and world-class amenities."
    },
    {
      id: "MAN-4502",
      name: "Presidential Central Park Suite",
      type: "Presidential",
      price: 2800,
      image: "https://images.unsplash.com/photo-1759223198981-661cadbbff36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTk0OTc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5.0,
      amenities: ["Butler Service", "Private Terrace", "Jacuzzi", "Full Kitchen", "Central Park View", "Private Elevator"],
      capacity: 8,
      beds: "2 King Master Suites + 2 Queen Guest Rooms",
      size: "300 sqm",
      availability: false,
      description: "Ultimate luxury penthouse with breathtaking Central Park views and unparalleled service excellence."
    },

    // Executive Suites (Floors 30-35) - Manhattan
    {
      id: "MAN-3401",
      name: "Executive Business Suite",
      type: "Executive",
      price: 850,
      image: "https://images.unsplash.com/photo-1558277872-bb3f50054da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGRlbHV4ZSUyMHJvb20lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk0OTc3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.7,
      amenities: ["Executive Lounge Access", "Business Center", "Meeting Room", "City View", "Express Check-in"],
      capacity: 3,
      beds: "1 King Bed + 1 Sofa Bed",
      size: "75 sqm",
      availability: true,
      description: "Sophisticated suite designed for business travelers with premium amenities and executive privileges."
    },

    // Miami Beach Samples
    {
      id: "MIA-2201",
      name: "Ocean View Penthouse",
      type: "Penthouse",
      price: 1800,
      image: "https://images.unsplash.com/photo-1726673816085-e44ed7bb1dc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlYWNofGVufDF8fHx8MTc1OTQ5NzUwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.8,
      amenities: ["Ocean View", "Private Beach Access", "Infinity Pool", "Beach Club", "Water Sports", "Sunset Terrace"],
      capacity: 4,
      beds: "2 King Beds",
      size: "180 sqm",
      availability: true,
      description: "Luxury beachfront penthouse with stunning ocean views and direct beach access."
    },

    // Additional samples from other properties
    {
      id: "LON-1801",
      name: "Westminster Heritage Suite",
      type: "Heritage",
      price: 920,
      image: "https://images.unsplash.com/photo-1591154669695-5f2a8d20c089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGxvbmRvbnxlbnwxfHx8fDE3NTk0OTc1MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.7,
      amenities: ["Thames View", "Butler Service", "Afternoon Tea", "Historic Décor", "Royal Proximity", "British Cuisine"],
      capacity: 3,
      beds: "1 King Bed + 1 Single Bed",
      size: "90 sqm",
      availability: true,
      description: "Classic British elegance with views of Westminster and rich historical ambiance."
    }
  ]);

  const [bookings, setBookings] = useState<any[]>([
    {
      bookingId: 'GV-MAN-2024-001',
      firstName: 'Alexander',
      lastName: 'Morrison',
      checkIn: '2024-01-20',
      checkOut: '2024-01-25',
      total: 14000,
      room: { name: 'Presidential Central Park Suite', number: 'MAN-4502' },
      status: 'checked_in',
      guestType: 'VIP',
      property: 'Grand Vista Manhattan',
      specialRequests: 'Anniversary celebration, late checkout',
      paymentStatus: 'paid'
    },
    {
      bookingId: 'GV-MIA-2024-002',
      firstName: 'Sophia',
      lastName: 'Chen',
      checkIn: '2024-01-18',
      checkOut: '2024-01-22',
      total: 7200,
      room: { name: 'Ocean View Penthouse', number: 'MIA-2201' },
      status: 'confirmed',
      guestType: 'Leisure',
      property: 'Grand Vista Miami Beach',
      specialRequests: 'Beach club access, spa treatments',
      paymentStatus: 'paid'
    },
    {
      bookingId: 'GV-LON-2024-003',
      firstName: 'James',
      lastName: 'Whitmore',
      checkIn: '2024-01-22',
      checkOut: '2024-01-26',
      total: 3680,
      room: { name: 'Westminster Heritage Suite', number: 'LON-1801' },
      status: 'confirmed',
      guestType: 'Business',
      property: 'Grand Vista London',
      specialRequests: 'Thames view room, theatre tickets',
      paymentStatus: 'paid'
    }
  ]);

  // Comprehensive Hotel Chain Employee Structure
  const [employees] = useState([
    // LEVEL 1: BOARD OF DIRECTORS / OWNERS
    { 
      id: 'BOD001', 
      name: 'Victoria Grandmont', 
      role: 'owner', 
      department: 'Board of Directors', 
      location: 'Corporate Headquarters', 
      status: 'active', 
      shift: 'Executive',
      hierarchyLevel: 1,
      salary: 2500000,
      email: 'victoria.grandmont@grandvistahotels.com',
      phone: '+1 (212) 555-0001',
      hireDate: '1995-03-15',
      reportsTo: null
    },
    { 
      id: 'BOD002', 
      name: 'Robert Wellington III', 
      role: 'owner', 
      department: 'Board of Directors', 
      location: 'Corporate Headquarters', 
      status: 'active', 
      shift: 'Executive',
      hierarchyLevel: 1,
      salary: 2200000,
      email: 'robert.wellington@grandvistahotels.com',
      phone: '+1 (212) 555-0002',
      hireDate: '1992-01-10',
      reportsTo: null
    },

    // LEVEL 2: GENERAL MANAGERS
    { 
      id: 'GM001', 
      name: 'Alexander Chen', 
      role: 'general_manager', 
      department: 'Executive Management', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 2,
      salary: 350000,
      email: 'alexander.chen@grandvistahotels.com',
      phone: '+1 (212) 555-0100',
      hireDate: '2018-06-01',
      reportsTo: 'BOD001'
    },
    { 
      id: 'GM002', 
      name: 'Isabella Rodriguez', 
      role: 'general_manager', 
      department: 'Executive Management', 
      location: 'Grand Vista Miami Beach', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 2,
      salary: 320000,
      email: 'isabella.rodriguez@grandvistahotels.com',
      phone: '+1 (305) 555-0200',
      hireDate: '2019-03-15',
      reportsTo: 'BOD001'
    },
    { 
      id: 'GM003', 
      name: 'James Whitmore', 
      role: 'general_manager', 
      department: 'Executive Management', 
      location: 'Grand Vista London', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 2,
      salary: 285000,
      email: 'james.whitmore@grandvistahotels.com',
      phone: '+44 20 7555 0300',
      hireDate: '2020-01-20',
      reportsTo: 'BOD002'
    },

    // LEVEL 3: DEPARTMENT MANAGERS
    { 
      id: 'MGR001', 
      name: 'Sarah Thompson', 
      role: 'department_manager', 
      department: 'Front Office Operations', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 3,
      salary: 125000,
      email: 'sarah.thompson@grandvistahotels.com',
      phone: '+1 (212) 555-0110',
      hireDate: '2020-08-15',
      reportsTo: 'GM001'
    },
    { 
      id: 'MGR002', 
      name: 'Maria Santos', 
      role: 'department_manager', 
      department: 'Housekeeping Operations', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 3,
      salary: 110000,
      email: 'maria.santos@grandvistahotels.com',
      phone: '+1 (212) 555-0120',
      hireDate: '2019-11-01',
      reportsTo: 'GM001'
    },
    { 
      id: 'MGR003', 
      name: 'David Kumar', 
      role: 'department_manager', 
      department: 'Engineering & Maintenance', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'All Hours',
      hierarchyLevel: 3,
      salary: 115000,
      email: 'david.kumar@grandvistahotels.com',
      phone: '+1 (212) 555-0130',
      hireDate: '2018-03-20',
      reportsTo: 'GM001'
    },
    { 
      id: 'MGR004', 
      name: 'Antoine Dubois', 
      role: 'department_manager', 
      department: 'Food & Beverage', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 3,
      salary: 120000,
      email: 'antoine.dubois@grandvistahotels.com',
      phone: '+1 (212) 555-0140',
      hireDate: '2021-02-10',
      reportsTo: 'GM001'
    },
    { 
      id: 'MGR005', 
      name: 'Carlos Mendoza', 
      role: 'department_manager', 
      department: 'Security Operations', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'All Hours',
      hierarchyLevel: 3,
      salary: 105000,
      email: 'carlos.mendoza@grandvistahotels.com',
      phone: '+1 (212) 555-0150',
      hireDate: '2019-07-12',
      reportsTo: 'GM001'
    },

    // Miami Beach Department Managers
    { 
      id: 'MGR006', 
      name: 'Elena Vasquez', 
      role: 'department_manager', 
      department: 'Guest Relations', 
      location: 'Grand Vista Miami Beach', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 3,
      salary: 118000,
      email: 'elena.vasquez@grandvistahotels.com',
      phone: '+1 (305) 555-0210',
      hireDate: '2020-05-18',
      reportsTo: 'GM002'
    },

    // LEVEL 4: SUPERVISORS
    { 
      id: 'SUP001', 
      name: 'Jennifer Park', 
      role: 'supervisor', 
      department: 'Front Office Operations', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Evening Shift',
      hierarchyLevel: 4,
      salary: 75000,
      email: 'jennifer.park@grandvistahotels.com',
      phone: '+1 (212) 555-0111',
      hireDate: '2021-04-05',
      reportsTo: 'MGR001'
    },
    { 
      id: 'SUP002', 
      name: 'Carmen Rodriguez', 
      role: 'supervisor', 
      department: 'Housekeeping Operations', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 4,
      salary: 68000,
      email: 'carmen.rodriguez@grandvistahotels.com',
      phone: '+1 (212) 555-0121',
      hireDate: '2020-09-12',
      reportsTo: 'MGR002'
    },
    { 
      id: 'SUP003', 
      name: 'Kevin O\'Brien', 
      role: 'supervisor', 
      department: 'Food & Beverage', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Evening Shift',
      hierarchyLevel: 4,
      salary: 72000,
      email: 'kevin.obrien@grandvistahotels.com',
      phone: '+1 (212) 555-0141',
      hireDate: '2021-08-20',
      reportsTo: 'MGR004'
    },

    // LEVEL 5: FRONTLINE EMPLOYEES
    { 
      id: 'FD001', 
      name: 'Michael Zhang', 
      role: 'front_desk', 
      department: 'Guest Services', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Morning Shift',
      hierarchyLevel: 5,
      salary: 52000,
      email: 'michael.zhang@grandvistahotels.com',
      phone: '+1 (212) 555-0112',
      hireDate: '2022-01-15',
      reportsTo: 'SUP001'
    },
    { 
      id: 'FD002', 
      name: 'Ashley Williams', 
      role: 'front_desk', 
      department: 'Guest Services', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Evening Shift',
      hierarchyLevel: 5,
      salary: 50000,
      email: 'ashley.williams@grandvistahotels.com',
      phone: '+1 (212) 555-0113',
      hireDate: '2022-03-08',
      reportsTo: 'SUP001'
    },
    { 
      id: 'FD003', 
      name: 'Daniel Kim', 
      role: 'front_desk', 
      department: 'Guest Services', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Night Shift',
      hierarchyLevel: 5,
      salary: 53000,
      email: 'daniel.kim@grandvistahotels.com',
      phone: '+1 (212) 555-0114',
      hireDate: '2021-11-22',
      reportsTo: 'SUP001'
    },

    // Housekeeping Staff
    { 
      id: 'HK001', 
      name: 'Ana Gutierrez', 
      role: 'housekeeping', 
      department: 'Room Attendant', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 45000,
      email: 'ana.gutierrez@grandvistahotels.com',
      phone: '+1 (212) 555-0122',
      hireDate: '2021-06-10',
      reportsTo: 'SUP002'
    },
    { 
      id: 'HK002', 
      name: 'Rosa Martinez', 
      role: 'housekeeping', 
      department: 'Room Attendant', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 44000,
      email: 'rosa.martinez@grandvistahotels.com',
      phone: '+1 (212) 555-0123',
      hireDate: '2022-02-14',
      reportsTo: 'SUP002'
    },
    { 
      id: 'HK003', 
      name: 'Luis Morales', 
      role: 'housekeeping', 
      department: 'Room Attendant', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Evening Shift',
      hierarchyLevel: 5,
      salary: 46000,
      email: 'luis.morales@grandvistahotels.com',
      phone: '+1 (212) 555-0124',
      hireDate: '2021-09-05',
      reportsTo: 'SUP002'
    },

    // Engineering & Maintenance
    { 
      id: 'MT001', 
      name: 'Robert Johnson', 
      role: 'maintenance', 
      department: 'Engineering & Maintenance', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 58000,
      email: 'robert.johnson@grandvistahotels.com',
      phone: '+1 (212) 555-0131',
      hireDate: '2020-04-18',
      reportsTo: 'MGR003'
    },
    { 
      id: 'MT002', 
      name: 'Tony Ricci', 
      role: 'maintenance', 
      department: 'Engineering & Maintenance', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Night Shift',
      hierarchyLevel: 5,
      salary: 60000,
      email: 'tony.ricci@grandvistahotels.com',
      phone: '+1 (212) 555-0132',
      hireDate: '2019-12-02',
      reportsTo: 'MGR003'
    },

    // Guest Relations
    { 
      id: 'CN001', 
      name: 'Sophie Chen', 
      role: 'concierge', 
      department: 'Guest Relations', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 55000,
      email: 'sophie.chen@grandvistahotels.com',
      phone: '+1 (212) 555-0115',
      hireDate: '2021-07-25',
      reportsTo: 'MGR001'
    },
    { 
      id: 'CN002', 
      name: 'Philippe Laurent', 
      role: 'concierge', 
      department: 'Guest Relations', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Evening Shift',
      hierarchyLevel: 5,
      salary: 56000,
      email: 'philippe.laurent@grandvistahotels.com',
      phone: '+1 (212) 555-0116',
      hireDate: '2020-10-12',
      reportsTo: 'MGR001'
    },

    // Security
    { 
      id: 'SC001', 
      name: 'Marcus Davis', 
      role: 'security', 
      department: 'Security Services', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Night Shift',
      hierarchyLevel: 5,
      salary: 48000,
      email: 'marcus.davis@grandvistahotels.com',
      phone: '+1 (212) 555-0151',
      hireDate: '2021-03-08',
      reportsTo: 'MGR005'
    },
    { 
      id: 'SC002', 
      name: 'Victoria Stone', 
      role: 'security', 
      department: 'Security Services', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Evening Shift',
      hierarchyLevel: 5,
      salary: 47000,
      email: 'victoria.stone@grandvistahotels.com',
      phone: '+1 (212) 555-0152',
      hireDate: '2022-01-20',
      reportsTo: 'MGR005'
    },

    // Food & Beverage
    { 
      id: 'FB001', 
      name: 'Marco Rossi', 
      role: 'f_and_b', 
      department: 'Food & Beverage', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 51000,
      email: 'marco.rossi@grandvistahotels.com',
      phone: '+1 (212) 555-0142',
      hireDate: '2021-05-15',
      reportsTo: 'SUP003'
    },
    { 
      id: 'FB002', 
      name: 'Lisa Chen', 
      role: 'f_and_b', 
      department: 'Food & Beverage', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Evening Shift',
      hierarchyLevel: 5,
      salary: 49000,
      email: 'lisa.chen@grandvistahotels.com',
      phone: '+1 (212) 555-0143',
      hireDate: '2022-04-10',
      reportsTo: 'SUP003'
    },

    // Finance
    { 
      id: 'FN001', 
      name: 'Emma Thompson', 
      role: 'finance', 
      department: 'Finance & Accounting', 
      location: 'Grand Vista Manhattan', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 65000,
      email: 'emma.thompson@grandvistahotels.com',
      phone: '+1 (212) 555-0160',
      hireDate: '2020-08-01',
      reportsTo: 'GM001'
    },

    // Miami Beach Staff (Sample)
    { 
      id: 'MIA001', 
      name: 'Carlos Mendez', 
      role: 'front_desk', 
      department: 'Guest Services', 
      location: 'Grand Vista Miami Beach', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 48000,
      email: 'carlos.mendez@grandvistahotels.com',
      phone: '+1 (305) 555-0220',
      hireDate: '2022-01-10',
      reportsTo: 'MGR006'
    },
    { 
      id: 'MIA002', 
      name: 'Isabella Santos', 
      role: 'housekeeping', 
      department: 'Room Attendant', 
      location: 'Grand Vista Miami Beach', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 43000,
      email: 'isabella.santos@grandvistahotels.com',
      phone: '+1 (305) 555-0221',
      hireDate: '2021-11-15',
      reportsTo: 'MGR006'
    },

    // London Staff (Sample)
    { 
      id: 'LON001', 
      name: 'Oliver Pemberton', 
      role: 'concierge', 
      department: 'Guest Relations', 
      location: 'Grand Vista London', 
      status: 'active', 
      shift: 'Day Shift',
      hierarchyLevel: 5,
      salary: 42000,
      email: 'oliver.pemberton@grandvistahotels.com',
      phone: '+44 20 7555 0310',
      hireDate: '2021-06-20',
      reportsTo: 'GM003'
    }
  ]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveModule('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveModule('dashboard');
  };

  const handleUpdateRoom = (roomId: string, updates: Partial<Room>) => {
    setRooms(prev => prev.map(room => 
      room.id === roomId ? { ...room, ...updates } : room
    ));
  };

  const handleAddRoom = (roomData: Omit<Room, 'id'>) => {
    const newRoom = { ...roomData, id: `room-${Date.now()}` };
    setRooms(prev => [...prev, newRoom]);
  };

  const handleDeleteRoom = (roomId: string) => {
    setRooms(prev => prev.filter(room => room.id !== roomId));
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard rooms={rooms} bookings={bookings} employees={employees} />;
      case 'employees':
        return <Employees currentUserRole={currentUser?.role || 'front_desk'} employees={employees} />;
      case 'room_availability':
        return <RoomAvailability rooms={rooms} onUpdateRoom={handleUpdateRoom} />;
      case 'room_types':
        return <RoomTypes />;
      case 'guests':
        return <Guests />;
      case 'destinations':
        return <Destinations />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard rooms={rooms} bookings={bookings} employees={employees} />;
    }
  };

  if (!currentUser) {
    return (
      <>
        <LoginForm onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        user={currentUser}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        onLogout={handleLogout}
      />
      
      <main className="lg:pl-64 min-h-screen">
        <div className="p-6 pt-16 lg:pt-6">
          {renderModule()}
        </div>
      </main>
      
      <Toaster />
    </div>
  );
}