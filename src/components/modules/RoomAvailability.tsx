import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { 
  Bed, 
  Users, 
  Calendar as CalendarIcon, 
  Filter,
  Search,
  RefreshCw,
  Settings
} from "lucide-react";
import { format } from "date-fns";

interface Room {
  id: string;
  number: string;
  name: string;
  type: string;
  floor: number;
  capacity: number;
  price: number;
  status: 'available' | 'occupied' | 'maintenance' | 'cleaning' | 'out_of_order';
  checkIn?: string;
  checkOut?: string;
  guestName?: string;
  cleaningStatus: 'clean' | 'dirty' | 'in_progress';
  lastCleaned?: string;
  notes?: string;
}

interface RoomAvailabilityProps {
  rooms: any[];
  onUpdateRoom: (roomId: string, updates: any) => void;
}

const mockRoomData: Room[] = [
  {
    id: '101',
    number: '101',
    name: 'Standard Room',
    type: 'Standard',
    floor: 1,
    capacity: 2,
    price: 180,
    status: 'available',
    cleaningStatus: 'clean',
    lastCleaned: '2024-01-02'
  },
  {
    id: '102',
    number: '102',
    name: 'Standard Room',
    type: 'Standard',
    floor: 1,
    capacity: 2,
    price: 180,
    status: 'occupied',
    checkIn: '2024-01-01',
    checkOut: '2024-01-03',
    guestName: 'John Smith',
    cleaningStatus: 'dirty'
  },
  {
    id: '201',
    number: '201',
    name: 'Deluxe Room',
    type: 'Deluxe',
    floor: 2,
    capacity: 3,
    price: 280,
    status: 'cleaning',
    cleaningStatus: 'in_progress',
    notes: 'Deep cleaning in progress'
  },
  {
    id: '301',
    number: '301',
    name: 'Suite',
    type: 'Suite',
    floor: 3,
    capacity: 4,
    price: 450,
    status: 'maintenance',
    cleaningStatus: 'clean',
    notes: 'AC repair scheduled'
  },
  {
    id: '302',
    number: '302',
    name: 'Suite',
    type: 'Suite',
    floor: 3,
    capacity: 4,
    price: 450,
    status: 'available',
    cleaningStatus: 'clean',
    lastCleaned: '2024-01-02'
  },
  {
    id: '103',
    number: '103',
    name: 'Standard Room',
    type: 'Standard',
    floor: 1,
    capacity: 2,
    price: 180,
    status: 'out_of_order',
    cleaningStatus: 'dirty',
    notes: 'Plumbing issue - under repair'
  }
];

const statusColors = {
  available: 'bg-green-600',
  occupied: 'bg-blue-600',
  maintenance: 'bg-orange-600',
  cleaning: 'bg-yellow-600',
  out_of_order: 'bg-red-600'
};

const statusLabels = {
  available: 'Available',
  occupied: 'Occupied',
  maintenance: 'Maintenance',
  cleaning: 'Cleaning',
  out_of_order: 'Out of Order'
};

const cleaningStatusColors = {
  clean: 'bg-green-100 text-green-800',
  dirty: 'bg-red-100 text-red-800',
  in_progress: 'bg-yellow-100 text-yellow-800'
};

export function RoomAvailability({ rooms, onUpdateRoom }: RoomAvailabilityProps) {
  const [roomData, setRoomData] = useState<Room[]>(mockRoomData);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterFloor, setFilterFloor] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRooms = roomData.filter(room => {
    const matchesSearch = room.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.guestName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || room.status === filterStatus;
    const matchesFloor = filterFloor === 'all' || room.floor.toString() === filterFloor;
    
    return matchesSearch && matchesStatus && matchesFloor;
  });

  const updateRoomStatus = (roomId: string, newStatus: Room['status']) => {
    setRoomData(prev => prev.map(room => 
      room.id === roomId ? { ...room, status: newStatus } : room
    ));
  };

  const updateCleaningStatus = (roomId: string, newStatus: Room['cleaningStatus']) => {
    setRoomData(prev => prev.map(room => 
      room.id === roomId ? { 
        ...room, 
        cleaningStatus: newStatus,
        lastCleaned: newStatus === 'clean' ? new Date().toISOString().split('T')[0] : room.lastCleaned
      } : room
    ));
  };

  const stats = {
    total: roomData.length,
    available: roomData.filter(r => r.status === 'available').length,
    occupied: roomData.filter(r => r.status === 'occupied').length,
    maintenance: roomData.filter(r => r.status === 'maintenance').length,
    cleaning: roomData.filter(r => r.status === 'cleaning').length,
    outOfOrder: roomData.filter(r => r.status === 'out_of_order').length,
    occupancyRate: Math.round((roomData.filter(r => r.status === 'occupied').length / roomData.length) * 100)
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Room Availability</h1>
          <p className="text-muted-foreground">Monitor and manage room status in real-time</p>
        </div>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                {format(selectedDate, "MMM dd, yyyy")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => setSelectedDate(date || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.available}</div>
            <div className="text-sm text-muted-foreground">Available</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.occupied}</div>
            <div className="text-sm text-muted-foreground">Occupied</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.cleaning}</div>
            <div className="text-sm text-muted-foreground">Cleaning</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.maintenance}</div>
            <div className="text-sm text-muted-foreground">Maintenance</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{stats.outOfOrder}</div>
            <div className="text-sm text-muted-foreground">Out of Order</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{stats.occupancyRate}%</div>
            <div className="text-sm text-muted-foreground">Occupancy</div>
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
                placeholder="Search rooms, guests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="occupied">Occupied</SelectItem>
                <SelectItem value="cleaning">Cleaning</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="out_of_order">Out of Order</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterFloor} onValueChange={setFilterFloor}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="All Floors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Floors</SelectItem>
                <SelectItem value="1">Floor 1</SelectItem>
                <SelectItem value="2">Floor 2</SelectItem>
                <SelectItem value="3">Floor 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRooms.map((room) => (
          <Card key={room.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Room {room.number}</CardTitle>
                  <p className="text-sm text-muted-foreground">{room.type}</p>
                </div>
                <Badge className={`${statusColors[room.status]} text-white`}>
                  {statusLabels[room.status]}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {room.capacity} guests
                </span>
                <span>${room.price}/night</span>
              </div>

              {room.guestName && (
                <div className="text-sm">
                  <strong>Guest:</strong> {room.guestName}
                  {room.checkOut && (
                    <div className="text-muted-foreground">
                      Check-out: {new Date(room.checkOut).toLocaleDateString()}
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-sm">Cleaning:</span>
                <Select 
                  value={room.cleaningStatus} 
                  onValueChange={(value: Room['cleaningStatus']) => updateCleaningStatus(room.id, value)}
                >
                  <SelectTrigger className="w-24 h-8">
                    <Badge className={cleaningStatusColors[room.cleaningStatus]}>
                      {room.cleaningStatus}
                    </Badge>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clean">Clean</SelectItem>
                    <SelectItem value="dirty">Dirty</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {room.notes && (
                <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                  <strong>Notes:</strong> {room.notes}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Select 
                  value={room.status} 
                  onValueChange={(value: Room['status']) => updateRoomStatus(room.id, value)}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="occupied">Occupied</SelectItem>
                    <SelectItem value="cleaning">Cleaning</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="out_of_order">Out of Order</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}