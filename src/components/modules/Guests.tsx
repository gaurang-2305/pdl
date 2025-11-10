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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { 
  Plus, 
  Search, 
  Filter, 
  UserPlus, 
  Mail, 
  Phone, 
  Calendar as CalendarIcon,
  MapPin,
  CreditCard,
  Star
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner@2.0.3";

interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  dateOfBirth?: string;
  address: string;
  city: string;
  country: string;
  passportNumber?: string;
  vipStatus: 'none' | 'silver' | 'gold' | 'platinum';
  totalStays: number;
  totalSpent: number;
  lastStay?: string;
  preferences: string[];
  notes?: string;
}

interface Booking {
  id: string;
  guestId: string;
  roomNumber: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  status: 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';
  totalAmount: number;
  specialRequests?: string;
}

const mockGuests: Guest[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    nationality: 'American',
    dateOfBirth: '1985-06-15',
    address: '123 Main St',
    city: 'New York',
    country: 'United States',
    passportNumber: 'US123456789',
    vipStatus: 'gold',
    totalStays: 8,
    totalSpent: 12500,
    lastStay: '2024-01-15',
    preferences: ['Ocean View', 'Late Checkout', 'Extra Pillows'],
    notes: 'Prefers room on higher floors'
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 234-5678',
    nationality: 'Canadian',
    address: '456 Oak Ave',
    city: 'Toronto',
    country: 'Canada',
    vipStatus: 'silver',
    totalStays: 4,
    totalSpent: 6800,
    lastStay: '2023-12-20',
    preferences: ['Non-smoking', 'Quiet Room'],
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'mike.brown@email.com',
    phone: '+44 20 1234 5678',
    nationality: 'British',
    address: '789 King\'s Road',
    city: 'London',
    country: 'United Kingdom',
    vipStatus: 'platinum',
    totalStays: 15,
    totalSpent: 28900,
    lastStay: '2024-01-10',
    preferences: ['Business Services', 'Gym Access', 'Airport Transfer'],
    notes: 'Regular business traveler, prefers executive floor'
  }
];

const mockBookings: Booking[] = [
  {
    id: 'B001',
    guestId: '1',
    roomNumber: '302',
    roomType: 'Suite',
    checkIn: '2024-01-20',
    checkOut: '2024-01-25',
    status: 'confirmed',
    totalAmount: 2250,
    specialRequests: 'Late checkout requested'
  },
  {
    id: 'B002',
    guestId: '2',
    roomNumber: '205',
    roomType: 'Deluxe',
    checkIn: '2024-01-18',
    checkOut: '2024-01-22',
    status: 'checked_in',
    totalAmount: 1120
  },
  {
    id: 'B003',
    guestId: '3',
    roomNumber: '401',
    roomType: 'Presidential',
    checkIn: '2024-01-15',
    checkOut: '2024-01-18',
    status: 'checked_out',
    totalAmount: 3600
  }
];

const vipStatusColors = {
  none: 'bg-gray-100 text-gray-800',
  silver: 'bg-gray-200 text-gray-800',
  gold: 'bg-yellow-100 text-yellow-800',
  platinum: 'bg-purple-100 text-purple-800'
};

const vipStatusLabels = {
  none: 'Regular',
  silver: 'Silver',
  gold: 'Gold',
  platinum: 'Platinum'
};

const bookingStatusColors = {
  confirmed: 'bg-blue-100 text-blue-800',
  checked_in: 'bg-green-100 text-green-800',
  checked_out: 'bg-gray-100 text-gray-800',
  cancelled: 'bg-red-100 text-red-800'
};

export function Guests() {
  const [guests, setGuests] = useState<Guest[]>(mockGuests);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVipStatus, setFilterVipStatus] = useState('all');
  const [isAddGuestOpen, setIsAddGuestOpen] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  
  const [newGuest, setNewGuest] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    nationality: '',
    address: '',
    city: '',
    country: '',
    passportNumber: '',
    vipStatus: 'none' as Guest['vipStatus']
  });

  const filteredGuests = guests.filter(guest => {
    const matchesSearch = 
      guest.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.phone.includes(searchTerm);
    
    const matchesVipStatus = filterVipStatus === 'all' || guest.vipStatus === filterVipStatus;
    
    return matchesSearch && matchesVipStatus;
  });

  const handleAddGuest = () => {
    const guest: Guest = {
      ...newGuest,
      id: `guest-${Date.now()}`,
      totalStays: 0,
      totalSpent: 0,
      preferences: []
    };
    setGuests(prev => [...prev, guest]);
    setNewGuest({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      nationality: '',
      address: '',
      city: '',
      country: '',
      passportNumber: '',
      vipStatus: 'none'
    });
    setIsAddGuestOpen(false);
    toast.success('Guest added successfully!');
  };

  const guestBookings = selectedGuest 
    ? bookings.filter(booking => booking.guestId === selectedGuest.id)
    : [];

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const stats = {
    totalGuests: guests.length,
    vipGuests: guests.filter(g => g.vipStatus !== 'none').length,
    totalRevenue: guests.reduce((sum, guest) => sum + guest.totalSpent, 0),
    avgStaysPerGuest: Math.round(guests.reduce((sum, guest) => sum + guest.totalStays, 0) / guests.length)
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Guest Management</h1>
          <p className="text-muted-foreground">Manage guest profiles, preferences, and booking history</p>
        </div>
        <Dialog open={isAddGuestOpen} onOpenChange={setIsAddGuestOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Guest
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Guest</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>First Name</Label>
                <Input
                  value={newGuest.firstName}
                  onChange={(e) => setNewGuest({...newGuest, firstName: e.target.value})}
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input
                  value={newGuest.lastName}
                  onChange={(e) => setNewGuest({...newGuest, lastName: e.target.value})}
                  placeholder="Smith"
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={newGuest.email}
                  onChange={(e) => setNewGuest({...newGuest, email: e.target.value})}
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={newGuest.phone}
                  onChange={(e) => setNewGuest({...newGuest, phone: e.target.value})}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="space-y-2">
                <Label>Nationality</Label>
                <Input
                  value={newGuest.nationality}
                  onChange={(e) => setNewGuest({...newGuest, nationality: e.target.value})}
                  placeholder="American"
                />
              </div>
              <div className="space-y-2">
                <Label>Passport Number</Label>
                <Input
                  value={newGuest.passportNumber}
                  onChange={(e) => setNewGuest({...newGuest, passportNumber: e.target.value})}
                  placeholder="US123456789"
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Address</Label>
                <Input
                  value={newGuest.address}
                  onChange={(e) => setNewGuest({...newGuest, address: e.target.value})}
                  placeholder="123 Main Street"
                />
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                <Input
                  value={newGuest.city}
                  onChange={(e) => setNewGuest({...newGuest, city: e.target.value})}
                  placeholder="New York"
                />
              </div>
              <div className="space-y-2">
                <Label>Country</Label>
                <Input
                  value={newGuest.country}
                  onChange={(e) => setNewGuest({...newGuest, country: e.target.value})}
                  placeholder="United States"
                />
              </div>
            </div>
            <Button onClick={handleAddGuest} className="w-full mt-4">
              Add Guest
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Guests</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalGuests}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VIP Guests</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.vipGuests}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.vipGuests / stats.totalGuests) * 100)}% of guests
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Stays</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgStaysPerGuest}</div>
            <p className="text-xs text-muted-foreground">Per guest</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search guests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Select value={filterVipStatus} onValueChange={setFilterVipStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="VIP Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="none">Regular</SelectItem>
                <SelectItem value="silver">Silver</SelectItem>
                <SelectItem value="gold">Gold</SelectItem>
                <SelectItem value="platinum">Platinum</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Guest List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Guest Directory</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredGuests.map((guest) => (
                  <div 
                    key={guest.id} 
                    className={`flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors ${
                      selectedGuest?.id === guest.id ? 'bg-muted/50 border-primary' : ''
                    }`}
                    onClick={() => setSelectedGuest(guest)}
                  >
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>
                          {getInitials(guest.firstName, guest.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">
                          {guest.firstName} {guest.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {guest.email}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={vipStatusColors[guest.vipStatus]}>
                            {vipStatusLabels[guest.vipStatus]}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {guest.totalStays} stays
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${guest.totalSpent.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Total spent</div>
                      {guest.lastStay && (
                        <div className="text-xs text-muted-foreground">
                          Last: {new Date(guest.lastStay).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Guest Details */}
        <div>
          {selectedGuest ? (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {getInitials(selectedGuest.firstName, selectedGuest.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>
                      {selectedGuest.firstName} {selectedGuest.lastName}
                    </CardTitle>
                    <Badge className={vipStatusColors[selectedGuest.vipStatus]}>
                      {vipStatusLabels[selectedGuest.vipStatus]}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="details" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="bookings">Bookings</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details" className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedGuest.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedGuest.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedGuest.city}, {selectedGuest.country}</span>
                      </div>
                    </div>
                    
                    {selectedGuest.preferences.length > 0 && (
                      <div>
                        <Label className="text-sm font-medium">Preferences</Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedGuest.preferences.map((pref) => (
                            <Badge key={pref} variant="outline" className="text-xs">
                              {pref}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {selectedGuest.notes && (
                      <div>
                        <Label className="text-sm font-medium">Notes</Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          {selectedGuest.notes}
                        </p>
                      </div>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="bookings" className="space-y-3">
                    {guestBookings.length > 0 ? (
                      guestBookings.map((booking) => (
                        <div key={booking.id} className="border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">Room {booking.roomNumber}</span>
                            <Badge className={bookingStatusColors[booking.status]}>
                              {booking.status.replace('_', ' ')}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <div>{booking.roomType}</div>
                            <div>
                              {new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}
                            </div>
                            <div className="font-medium">${booking.totalAmount}</div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No bookings found
                      </p>
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <UserPlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Select a guest to view their details and booking history
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}