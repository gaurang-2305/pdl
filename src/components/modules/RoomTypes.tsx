import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Checkbox } from "../ui/checkbox";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Plus, Edit, Trash2, Users, Bed, Square, DollarSign } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface RoomType {
  id: string;
  name: string;
  category: 'Standard' | 'Deluxe' | 'Suite' | 'Presidential';
  basePrice: number;
  maxOccupancy: number;
  bedConfiguration: string;
  size: string;
  amenities: string[];
  description: string;
  images: string[];
  isActive: boolean;
  totalRooms: number;
  availableRooms: number;
  features: string[];
}

const mockRoomTypes: RoomType[] = [
  {
    id: '1',
    name: 'Standard Queen Room',
    category: 'Standard',
    basePrice: 180,
    maxOccupancy: 2,
    bedConfiguration: '1 Queen Bed',
    size: '25 sqm',
    amenities: ['Free WiFi', 'Room Service', 'Air Conditioning', 'Flat Screen TV'],
    description: 'Comfortable and affordable accommodation with essential amenities for a pleasant stay.',
    images: ['https://images.unsplash.com/photo-1626868449668-fb47a048d9cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzU5NDk2MTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    isActive: true,
    totalRooms: 20,
    availableRooms: 12,
    features: ['City View', 'Work Desk', 'Mini Fridge']
  },
  {
    id: '2',
    name: 'Deluxe Garden Room',
    category: 'Deluxe',
    basePrice: 280,
    maxOccupancy: 3,
    bedConfiguration: '1 King Bed + 1 Sofa Bed',
    size: '35 sqm',
    amenities: ['Free WiFi', 'Room Service', 'Garden View', 'Breakfast', 'Pool Access', 'Balcony'],
    description: 'Tranquil retreat overlooking lush gardens with modern amenities and comfortable furnishings.',
    images: ['https://images.unsplash.com/photo-1558277872-bb3f50054da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGRlbHV4ZSUyMHJvb20lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk0OTc3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    isActive: true,
    totalRooms: 15,
    availableRooms: 8,
    features: ['Garden View', 'Balcony', 'Premium Bedding', 'Coffee Machine']
  },
  {
    id: '3',
    name: 'Executive City Suite',
    category: 'Suite',
    basePrice: 450,
    maxOccupancy: 4,
    bedConfiguration: '1 King Bed + Living Area',
    size: '65 sqm',
    amenities: ['Free WiFi', 'Room Service', 'Ocean View', 'Balcony', 'Spa Access', 'Business Center'],
    description: 'Experience ultimate luxury with panoramic ocean views, premium amenities, and spacious living area.',
    images: ['https://images.unsplash.com/photo-1759223198981-661cadbbff36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTk0OTc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    isActive: true,
    totalRooms: 8,
    availableRooms: 3,
    features: ['Ocean View', 'Separate Living Area', 'Kitchenette', 'Premium Amenities']
  },
  {
    id: '4',
    name: 'Presidential Penthouse',
    category: 'Presidential',
    basePrice: 1200,
    maxOccupancy: 6,
    bedConfiguration: '2 King Beds + Master Suite',
    size: '150 sqm',
    amenities: ['Free WiFi', 'Butler Service', 'Private Terrace', 'Jacuzzi', 'Full Kitchen', 'Premium Bar'],
    description: 'The ultimate luxury experience with panoramic views, private terrace, and personalized service.',
    images: ['https://images.unsplash.com/photo-1626868449668-fb47a048d9cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzU5NDk2MTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    isActive: true,
    totalRooms: 2,
    availableRooms: 1,
    features: ['Private Terrace', 'Jacuzzi', 'Full Kitchen', 'Butler Service', 'Premium Location']
  }
];

const availableAmenities = [
  'Free WiFi', 'Room Service', 'Air Conditioning', 'Flat Screen TV', 'Mini Fridge',
  'Coffee Machine', 'Safe', 'Balcony', 'Ocean View', 'City View', 'Garden View',
  'Pool Access', 'Spa Access', 'Gym Access', 'Business Center', 'Breakfast',
  'Butler Service', 'Jacuzzi', 'Full Kitchen', 'Premium Bar', 'Private Terrace'
];

const categoryColors = {
  Standard: 'bg-blue-100 text-blue-800',
  Deluxe: 'bg-green-100 text-green-800',
  Suite: 'bg-purple-100 text-purple-800',
  Presidential: 'bg-orange-100 text-orange-800'
};

export function RoomTypes() {
  const [roomTypes, setRoomTypes] = useState<RoomType[]>(mockRoomTypes);
  const [isAddRoomTypeOpen, setIsAddRoomTypeOpen] = useState(false);
  const [editingRoomType, setEditingRoomType] = useState<RoomType | null>(null);
  const [newRoomType, setNewRoomType] = useState({
    name: '',
    category: 'Standard' as RoomType['category'],
    basePrice: 0,
    maxOccupancy: 2,
    bedConfiguration: '',
    size: '',
    amenities: [] as string[],
    description: '',
    images: [] as string[],
    isActive: true,
    totalRooms: 0,
    features: [] as string[]
  });

  const handleAddRoomType = () => {
    const roomType: RoomType = {
      ...newRoomType,
      id: `rt-${Date.now()}`,
      availableRooms: newRoomType.totalRooms
    };
    setRoomTypes(prev => [...prev, roomType]);
    resetForm();
    setIsAddRoomTypeOpen(false);
    toast.success('Room type added successfully!');
  };

  const resetForm = () => {
    setNewRoomType({
      name: '',
      category: 'Standard',
      basePrice: 0,
      maxOccupancy: 2,
      bedConfiguration: '',
      size: '',
      amenities: [],
      description: '',
      images: [],
      isActive: true,
      totalRooms: 0,
      features: []
    });
  };

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    setNewRoomType(prev => ({
      ...prev,
      amenities: checked 
        ? [...prev.amenities, amenity]
        : prev.amenities.filter(a => a !== amenity)
    }));
  };

  const handleToggleActive = (roomTypeId: string) => {
    setRoomTypes(prev => prev.map(rt => 
      rt.id === roomTypeId ? { ...rt, isActive: !rt.isActive } : rt
    ));
    toast.success('Room type status updated!');
  };

  const handleDeleteRoomType = (roomTypeId: string) => {
    setRoomTypes(prev => prev.filter(rt => rt.id !== roomTypeId));
    toast.success('Room type deleted!');
  };

  const stats = {
    totalTypes: roomTypes.length,
    activeTypes: roomTypes.filter(rt => rt.isActive).length,
    totalRooms: roomTypes.reduce((sum, rt) => sum + rt.totalRooms, 0),
    avgPrice: Math.round(roomTypes.reduce((sum, rt) => sum + rt.basePrice, 0) / roomTypes.length)
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Room Types</h1>
          <p className="text-muted-foreground">Configure and manage different room categories and their features</p>
        </div>
        <Dialog open={isAddRoomTypeOpen} onOpenChange={setIsAddRoomTypeOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Room Type
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Room Type</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Room Type Name</Label>
                  <Input
                    value={newRoomType.name}
                    onChange={(e) => setNewRoomType({...newRoomType, name: e.target.value})}
                    placeholder="Executive Ocean View Suite"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={newRoomType.category} onValueChange={(value: RoomType['category']) => setNewRoomType({...newRoomType, category: value})}>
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
                  
                  <div className="space-y-2">
                    <Label>Base Price (per night)</Label>
                    <Input
                      type="number"
                      value={newRoomType.basePrice}
                      onChange={(e) => setNewRoomType({...newRoomType, basePrice: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Max Occupancy</Label>
                    <Input
                      type="number"
                      value={newRoomType.maxOccupancy}
                      onChange={(e) => setNewRoomType({...newRoomType, maxOccupancy: parseInt(e.target.value) || 0})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Room Size</Label>
                    <Input
                      value={newRoomType.size}
                      onChange={(e) => setNewRoomType({...newRoomType, size: e.target.value})}
                      placeholder="35 sqm"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Total Rooms</Label>
                    <Input
                      type="number"
                      value={newRoomType.totalRooms}
                      onChange={(e) => setNewRoomType({...newRoomType, totalRooms: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Bed Configuration</Label>
                  <Input
                    value={newRoomType.bedConfiguration}
                    onChange={(e) => setNewRoomType({...newRoomType, bedConfiguration: e.target.value})}
                    placeholder="1 King Bed + 1 Sofa Bed"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={newRoomType.description}
                    onChange={(e) => setNewRoomType({...newRoomType, description: e.target.value})}
                    placeholder="Describe the room type and its unique features..."
                    rows={4}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Amenities</Label>
                  <div className="max-h-40 overflow-y-auto border rounded-md p-3 space-y-2">
                    {availableAmenities.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox
                          id={amenity}
                          checked={newRoomType.amenities.includes(amenity)}
                          onCheckedChange={(checked) => handleAmenityChange(amenity, checked as boolean)}
                        />
                        <Label htmlFor={amenity} className="text-sm">{amenity}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Image URL</Label>
                  <Input
                    placeholder="https://example.com/room-image.jpg"
                    onBlur={(e) => {
                      if (e.target.value) {
                        setNewRoomType(prev => ({
                          ...prev,
                          images: [...prev.images, e.target.value]
                        }));
                        e.target.value = '';
                      }
                    }}
                  />
                  {newRoomType.images.length > 0 && (
                    <div className="text-sm text-muted-foreground">
                      {newRoomType.images.length} image(s) added
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <Button onClick={handleAddRoomType} className="w-full mt-6">
              Add Room Type
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Viewing all room types')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Room Types</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTypes}</div>
            <div className="text-xs text-muted-foreground">
              {stats.activeTypes} active
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Viewing inventory details')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inventory</CardTitle>
            <Square className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRooms}</div>
            <div className="text-xs text-muted-foreground">Total rooms</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Viewing pricing details')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Price</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.avgPrice}</div>
            <div className="text-xs text-muted-foreground">Per night</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Viewing capacity details')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Max Capacity</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.max(...roomTypes.map(rt => rt.maxOccupancy))}
            </div>
            <div className="text-xs text-muted-foreground">Guests per room</div>
          </CardContent>
        </Card>
      </div>

      {/* Room Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomTypes.map((roomType) => (
          <Card 
            key={roomType.id} 
            className="overflow-hidden cursor-pointer hover:shadow-xl transition-all hover:scale-105"
            onClick={() => toast.info(`Opening ${roomType.name} details`)}
          >
            <div className="relative">
              <ImageWithFallback
                src={roomType.images[0]}
                alt={roomType.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4">
                <Badge className={categoryColors[roomType.category]}>
                  {roomType.category}
                </Badge>
              </div>
              <div className="absolute top-4 right-4">
                <Badge variant={roomType.isActive ? "default" : "secondary"}>
                  {roomType.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold mb-1">{roomType.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {roomType.maxOccupancy} guests
                    </span>
                    <span className="flex items-center gap-1">
                      <Square className="h-4 w-4" />
                      {roomType.size}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold">
                    ${roomType.basePrice}
                    <span className="text-sm font-normal text-muted-foreground">/night</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Bed Configuration</p>
                  <p className="text-sm">{roomType.bedConfiguration}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Inventory</p>
                  <p className="text-sm">
                    {roomType.availableRooms} available of {roomType.totalRooms} total
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-1">
                    {roomType.amenities.slice(0, 3).map((amenity) => (
                      <Badge key={amenity} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                    {roomType.amenities.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{roomType.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleToggleActive(roomType.id)}
                  className="flex-1"
                >
                  {roomType.isActive ? 'Deactivate' : 'Activate'}
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleDeleteRoomType(roomType.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}