import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Plus, Edit, Trash2, BarChart3, Users, Bed, DollarSign } from "lucide-react";
import { Room } from "./RoomCard";

interface AdminDashboardProps {
  rooms: Room[];
  onUpdateRoom: (roomId: string, updates: Partial<Room>) => void;
  onAddRoom: (room: Omit<Room, 'id'>) => void;
  onDeleteRoom: (roomId: string) => void;
  bookings: any[];
}

export function AdminDashboard({ rooms, onUpdateRoom, onAddRoom, onDeleteRoom, bookings }: AdminDashboardProps) {
  const [isAddRoomOpen, setIsAddRoomOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [newRoom, setNewRoom] = useState({
    name: "",
    type: "Standard",
    price: 100,
    image: "",
    rating: 4.5,
    amenities: [] as string[],
    capacity: 2,
    beds: "1 Queen Bed",
    size: "25 sqm",
    availability: true,
    description: ""
  });

  const stats = {
    totalRooms: rooms.length,
    availableRooms: rooms.filter(r => r.availability).length,
    totalBookings: bookings.length,
    revenue: bookings.reduce((sum, booking) => sum + (booking.total || 0), 0)
  };

  const handleAddRoom = () => {
    const roomData = {
      ...newRoom,
      id: `room-${Date.now()}`,
      amenities: newRoom.amenities.length > 0 ? newRoom.amenities : ['Free WiFi', 'Room Service']
    };
    onAddRoom(roomData);
    setNewRoom({
      name: "",
      type: "Standard",
      price: 100,
      image: "",
      rating: 4.5,
      amenities: [],
      capacity: 2,
      beds: "1 Queen Bed",
      size: "25 sqm",
      availability: true,
      description: ""
    });
    setIsAddRoomOpen(false);
  };

  const handleUpdateRoom = (room: Room, field: string, value: any) => {
    onUpdateRoom(room.id, { [field]: value });
  };

  const amenityOptions = ['Free WiFi', 'Room Service', 'Parking', 'Pool Access', 'Breakfast', 'Gym Access', 'Spa Access', 'Balcony', 'City View', 'Ocean View'];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your hotel rooms and bookings</p>
        </div>
        <Dialog open={isAddRoomOpen} onOpenChange={setIsAddRoomOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add New Room
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Room</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Room Name</Label>
                  <Input
                    value={newRoom.name}
                    onChange={(e) => setNewRoom({...newRoom, name: e.target.value})}
                    placeholder="Deluxe Ocean View"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Room Type</Label>
                  <Select value={newRoom.type} onValueChange={(value) => setNewRoom({...newRoom, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Standard">Standard</SelectItem>
                      <SelectItem value="Deluxe">Deluxe</SelectItem>
                      <SelectItem value="Suite">Suite</SelectItem>
                      <SelectItem value="Presidential">Presidential</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Price per night</Label>
                  <Input
                    type="number"
                    value={newRoom.price}
                    onChange={(e) => setNewRoom({...newRoom, price: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Capacity</Label>
                  <Input
                    type="number"
                    value={newRoom.capacity}
                    onChange={(e) => setNewRoom({...newRoom, capacity: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Size</Label>
                  <Input
                    value={newRoom.size}
                    onChange={(e) => setNewRoom({...newRoom, size: e.target.value})}
                    placeholder="25 sqm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Bed Configuration</Label>
                <Select value={newRoom.beds} onValueChange={(value) => setNewRoom({...newRoom, beds: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1 Queen Bed">1 Queen Bed</SelectItem>
                    <SelectItem value="1 King Bed">1 King Bed</SelectItem>
                    <SelectItem value="2 Single Beds">2 Single Beds</SelectItem>
                    <SelectItem value="1 King + 1 Sofa Bed">1 King + 1 Sofa Bed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input
                  value={newRoom.image}
                  onChange={(e) => setNewRoom({...newRoom, image: e.target.value})}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={newRoom.description}
                  onChange={(e) => setNewRoom({...newRoom, description: e.target.value})}
                  placeholder="Describe the room features and ambiance..."
                />
              </div>

              <Button onClick={handleAddRoom} className="w-full">
                Add Room
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRooms}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Rooms</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.availableRooms}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.availableRooms / stats.totalRooms) * 100)}% availability
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalBookings}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.revenue.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="rooms" className="space-y-6">
        <TabsList>
          <TabsTrigger value="rooms">Room Management</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
        </TabsList>

        <TabsContent value="rooms" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Room Inventory</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div key={room.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{room.name}</h3>
                        <Badge variant="secondary">{room.type}</Badge>
                        <Badge variant={room.availability ? "default" : "destructive"}>
                          {room.availability ? "Available" : "Booked"}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {room.capacity} guests • {room.beds} • {room.size} • ${room.price}/night
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleUpdateRoom(room, 'availability', !room.availability)}
                      >
                        {room.availability ? 'Mark Unavailable' : 'Mark Available'}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => onDeleteRoom(room.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              {bookings.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Booking ID</TableHead>
                      <TableHead>Guest</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead>Check-in</TableHead>
                      <TableHead>Check-out</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.bookingId}>
                        <TableCell className="font-medium">{booking.bookingId}</TableCell>
                        <TableCell>{booking.firstName} {booking.lastName}</TableCell>
                        <TableCell>{booking.room?.name}</TableCell>
                        <TableCell>
                          {booking.checkIn ? new Date(booking.checkIn).toLocaleDateString() : 'N/A'}
                        </TableCell>
                        <TableCell>
                          {booking.checkOut ? new Date(booking.checkOut).toLocaleDateString() : 'N/A'}
                        </TableCell>
                        <TableCell>${booking.total}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No bookings yet
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}