import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Switch } from "../ui/switch";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { 
  Plus, 
  Edit, 
  Trash2, 
  MapPin, 
  Clock, 
  Star, 
  DollarSign,
  Users,
  Navigation,
  Camera,
  ExternalLink,
  Building2,
  Bed,
  Phone,
  Globe,
  Crown
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface HotelProperty {
  id: string;
  name: string;
  location: string;
  country: string;
  description: string;
  address: string;
  coordinates: { lat: number; lng: number };
  rating: number;
  totalRooms: number;
  occupancyRate: number;
  avgRoomRate: number;
  images: string[];
  website: string;
  phone: string;
  openingYear: number;
  amenities: string[];
  roomTypes: string[];
  isActivated: boolean;
  generalManager: string;
  gmEmail: string;
  specialties: string[];
}

const hotelChainProperties: HotelProperty[] = [
  {
    id: 'gv_manhattan',
    name: 'Grand Vista Manhattan',
    location: 'New York City, NY',
    country: 'United States',
    description: 'Iconic luxury hotel in the heart of Manhattan with breathtaking skyline views and world-class amenities. Our flagship property offers unparalleled urban sophistication.',
    address: '123 Fifth Avenue, Manhattan, NY 10001',
    coordinates: { lat: 40.7589, lng: -73.9851 },
    rating: 4.9,
    totalRooms: 450,
    occupancyRate: 94,
    avgRoomRate: 850,
    images: ['https://images.unsplash.com/photo-1744782996368-dc5b7e697f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU5NDEwNTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/manhattan',
    phone: '+1 (212) 555-0100',
    openingYear: 1924,
    amenities: ['Rooftop Bar', 'Spa & Wellness', 'Fine Dining', 'Business Center', 'Concierge', 'Valet Parking'],
    roomTypes: ['Presidential Suite', 'Executive Suite', 'Deluxe Room', 'Superior Room', 'Standard Room'],
    isActivated: true,
    generalManager: 'Alexander Chen',
    gmEmail: 'alexander.chen@grandvistahotels.com',
    specialties: ['Business Travel', 'Urban Luxury', 'Corporate Events']
  },
  {
    id: 'gv_miami',
    name: 'Grand Vista Miami Beach',
    location: 'Miami Beach, FL',
    country: 'United States',
    description: 'Tropical paradise resort with pristine beaches and Art Deco elegance. Perfect blend of luxury and beachfront relaxation in South Beach.',
    address: '456 Ocean Drive, Miami Beach, FL 33139',
    coordinates: { lat: 25.7907, lng: -80.1300 },
    rating: 4.8,
    totalRooms: 320,
    occupancyRate: 89,
    avgRoomRate: 750,
    images: ['https://images.unsplash.com/photo-1726673816085-e44ed7bb1dc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlYWNofGVufDF8fHx8MTc1OTQ5NzUwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/miami',
    phone: '+1 (305) 555-0200',
    openingYear: 1935,
    amenities: ['Private Beach', 'Infinity Pool', 'Water Sports', 'Spa Services', 'Beach Club', 'Ocean View Dining'],
    roomTypes: ['Penthouse Suite', 'Ocean View Suite', 'Beach Villa', 'Poolside Room', 'Garden View Room'],
    isActivated: true,
    generalManager: 'Isabella Rodriguez',
    gmEmail: 'isabella.rodriguez@grandvistahotels.com',
    specialties: ['Beach Resort', 'Leisure Travel', 'Wedding Venues']
  },
  {
    id: 'gv_london',
    name: 'Grand Vista London',
    location: 'Westminster, London',
    country: 'United Kingdom',
    description: 'Classic British elegance in the heart of London with views of Big Ben and Westminster. Rich heritage meets modern luxury.',
    address: '789 Westminster Bridge Road, London SW1A 2JR',
    coordinates: { lat: 51.5014, lng: -0.1419 },
    rating: 4.7,
    totalRooms: 280,
    occupancyRate: 91,
    avgRoomRate: 920,
    images: ['https://images.unsplash.com/photo-1591154669695-5f2a8d20c089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGxvbmRvbnxlbnwxfHx8fDE3NTk0OTc1MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/london',
    phone: '+44 20 7555 0300',
    openingYear: 1897,
    amenities: ['Afternoon Tea', 'Butler Service', 'Library Lounge', 'Historic Architecture', 'Royal Proximity', 'British Cuisine'],
    roomTypes: ['Royal Suite', 'Thames View Suite', 'Heritage Room', 'Classic Room', 'Westminster Room'],
    isActivated: true,
    generalManager: 'James Whitmore',
    gmEmail: 'james.whitmore@grandvistahotels.com',
    specialties: ['Historic Luxury', 'Cultural Tourism', 'British Heritage']
  },
  {
    id: 'gv_paris',
    name: 'Grand Vista Paris',
    location: 'Champs-Élysées, Paris',
    country: 'France',
    description: 'Parisian sophistication steps from the Arc de Triomphe. Experience the epitome of French luxury and culinary excellence.',
    address: '101 Avenue des Champs-Élysées, 75008 Paris',
    coordinates: { lat: 48.8718, lng: 2.3036 },
    rating: 4.8,
    totalRooms: 200,
    occupancyRate: 87,
    avgRoomRate: 1100,
    images: ['https://images.unsplash.com/photo-1626868449668-fb47a048d9cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzU5NDk2MTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/paris',
    phone: '+33 1 55 00 0400',
    openingYear: 1908,
    amenities: ['Michelin Star Restaurant', 'Fashion District Access', 'Art Gallery', 'Champagne Bar', 'Personal Shopper', 'Cultural Concierge'],
    roomTypes: ['Parisian Suite', 'Champs-Élysées Suite', 'Fashion Room', 'Classic Parisian', 'Arc de Triomphe View'],
    isActivated: true,
    generalManager: 'Marie Dubois',
    gmEmail: 'marie.dubois@grandvistahotels.com',
    specialties: ['Fashion Tourism', 'Culinary Excellence', 'Art & Culture']
  },
  {
    id: 'gv_tokyo',
    name: 'Grand Vista Tokyo',
    location: 'Shibuya, Tokyo',
    country: 'Japan',
    description: 'Modern Japanese hospitality with traditional influences. Spectacular city views and authentic cultural experiences in the heart of Tokyo.',
    address: '2-24-12 Shibuya, Tokyo 150-0002',
    coordinates: { lat: 35.6595, lng: 139.7035 },
    rating: 4.9,
    totalRooms: 380,
    occupancyRate: 93,
    avgRoomRate: 680,
    images: ['https://images.unsplash.com/photo-1558277872-bb3f50054da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGRlbHV4ZSUyMHJvb20lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk0OTc3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/tokyo',
    phone: '+81 3 5555 0500',
    openingYear: 1964,
    amenities: ['Onsen Spa', 'Sushi Bar', 'Tea Ceremony', 'Zen Garden', 'Technology Center', 'Cultural Activities'],
    roomTypes: ['Imperial Suite', 'Skyline Suite', 'Tatami Room', 'Modern Japanese', 'City View Room'],
    isActivated: true,
    generalManager: 'Hiroshi Tanaka',
    gmEmail: 'hiroshi.tanaka@grandvistahotels.com',
    specialties: ['Japanese Culture', 'Technology Tourism', 'Wellness & Spa']
  },
  {
    id: 'gv_dubai',
    name: 'Grand Vista Dubai',
    location: 'Downtown Dubai, UAE',
    country: 'United Arab Emirates',
    description: 'Ultra-modern luxury in the shadow of Burj Khalifa. Arabian hospitality meets futuristic design in the worlds most dynamic city.',
    address: 'Sheikh Mohammed bin Rashid Boulevard, Downtown Dubai',
    coordinates: { lat: 25.1972, lng: 55.2744 },
    rating: 4.8,
    totalRooms: 500,
    occupancyRate: 88,
    avgRoomRate: 950,
    images: ['https://images.unsplash.com/photo-1759223198981-661cadbbff36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTk0OTc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/dubai',
    phone: '+971 4 555 0600',
    openingYear: 2009,
    amenities: ['Burj Khalifa Views', 'Desert Safari', 'Gold Souk Access', 'Infinity Pool', 'Shopping Mall Connected', 'Arabian Experiences'],
    roomTypes: ['Royal Arabian Suite', 'Burj View Suite', 'Desert Oasis Room', 'Skyline Room', 'Executive Room'],
    isActivated: true,
    generalManager: 'Ahmed Al-Maktoum',
    gmEmail: 'ahmed.almaktoum@grandvistahotels.com',
    specialties: ['Luxury Shopping', 'Desert Adventures', 'Arabian Culture']
  },
  {
    id: 'gv_singapore',
    name: 'Grand Vista Singapore',
    location: 'Marina Bay, Singapore',
    country: 'Singapore',
    description: 'Garden city luxury with Marina Bay views. Perfect fusion of urban sophistication and tropical paradise in Asias premier destination.',
    address: '10 Bayfront Avenue, Marina Bay, Singapore 018956',
    coordinates: { lat: 1.2835, lng: 103.8607 },
    rating: 4.7,
    totalRooms: 350,
    occupancyRate: 90,
    avgRoomRate: 780,
    images: ['https://images.unsplash.com/photo-1626868449668-fb47a048d9cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzU5NDk2MTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/singapore',
    phone: '+65 6555 0700',
    openingYear: 2010,
    amenities: ['Gardens Access', 'Infinity Pool', 'Hawker Center Tours', 'Marina Bay Views', 'Orchid Garden', 'Cultural Diversity'],
    roomTypes: ['Marina Suite', 'Garden View Suite', 'City Skyline Room', 'Bay View Room', 'Superior Garden Room'],
    isActivated: true,
    generalManager: 'Li Wei Zhang',
    gmEmail: 'liwei.zhang@grandvistahotels.com',
    specialties: ['Garden Tourism', 'Cultural Fusion', 'Urban Nature']
  },
  {
    id: 'gv_sydney',
    name: 'Grand Vista Sydney',
    location: 'Sydney Harbour, NSW',
    country: 'Australia',
    description: 'Harbour views and Australian hospitality. Prime location with Opera House and Harbour Bridge views, embodying the spirit of Sydney.',
    address: '88 Circular Quay, Sydney NSW 2000',
    coordinates: { lat: -33.8591, lng: 151.2099 },
    rating: 4.6,
    totalRooms: 300,
    occupancyRate: 86,
    avgRoomRate: 650,
    images: ['https://images.unsplash.com/photo-1558277872-bb3f50054da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGRlbHV4ZSUyMHJvb20lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk0OTc3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/sydney',
    phone: '+61 2 5555 0800',
    openingYear: 1932,
    amenities: ['Harbour Views', 'Opera House Access', 'Australian Cuisine', 'Harbour Cruises', 'Beach Access', 'Wildlife Tours'],
    roomTypes: ['Harbour Suite', 'Opera View Suite', 'Bridge View Room', 'Harbour Room', 'City View Room'],
    isActivated: true,
    generalManager: 'Emily Watson',
    gmEmail: 'emily.watson@grandvistahotels.com',
    specialties: ['Harbour Tourism', 'Australian Culture', 'Outdoor Adventures']
  },
  {
    id: 'gv_rome',
    name: 'Grand Vista Rome',
    location: 'Historic Center, Rome',
    country: 'Italy',
    description: 'Ancient Roman luxury with modern amenities. Steps from the Colosseum and Vatican, immersed in 2,000 years of history and culture.',
    address: 'Via del Corso 123, 00186 Rome',
    coordinates: { lat: 41.8919, lng: 12.4817 },
    rating: 4.7,
    totalRooms: 220,
    occupancyRate: 84,
    avgRoomRate: 820,
    images: ['https://images.unsplash.com/photo-1759223198981-661cadbbff36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTk0OTc3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/rome',
    phone: '+39 06 5555 0900',
    openingYear: 1886,
    amenities: ['Historic Architecture', 'Roman Cuisine', 'Vatican Tours', 'Colosseum Views', 'Wine Cellar', 'Art Collections'],
    roomTypes: ['Imperial Suite', 'Vatican View Suite', 'Colosseum Room', 'Historic Room', 'Roman Classic Room'],
    isActivated: true,
    generalManager: 'Giuseppe Romano',
    gmEmail: 'giuseppe.romano@grandvistahotels.com',
    specialties: ['Historic Tourism', 'Art & Architecture', 'Culinary Heritage']
  },
  {
    id: 'gv_maldives',
    name: 'Grand Vista Maldives',
    location: 'Malé Atoll, Maldives',
    country: 'Maldives',
    description: 'Tropical overwater paradise with pristine coral reefs. Ultimate luxury resort experience in one of the worlds most beautiful destinations.',
    address: 'North Malé Atoll, Republic of Maldives',
    coordinates: { lat: 4.1755, lng: 73.5093 },
    rating: 4.9,
    totalRooms: 150,
    occupancyRate: 82,
    avgRoomRate: 1500,
    images: ['https://images.unsplash.com/photo-1726673816085-e44ed7bb1dc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlYWNofGVufDF8fHx8MTc1OTQ5NzUwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'],
    website: 'https://grandvista.com/maldives',
    phone: '+960 330 5555',
    openingYear: 2015,
    amenities: ['Overwater Villas', 'Private Beaches', 'Coral Reef Diving', 'Seaplane Access', 'Underwater Restaurant', 'Marine Biology Center'],
    roomTypes: ['Presidential Water Villa', 'Overwater Suite', 'Beach Villa', 'Lagoon Room', 'Reef View Room'],
    isActivated: true,
    generalManager: 'Aisha Hassan',
    gmEmail: 'aisha.hassan@grandvistahotels.com',
    specialties: ['Luxury Beach Resort', 'Marine Adventures', 'Tropical Paradise']
  }
];

export function Destinations() {
  const [properties, setProperties] = useState<HotelProperty[]>(hotelChainProperties);
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);
  const [filterCountry, setFilterCountry] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<HotelProperty | null>(null);
  
  const [newProperty, setNewProperty] = useState({
    name: '',
    location: '',
    country: '',
    description: '',
    address: '',
    totalRooms: 100,
    generalManager: '',
    gmEmail: '',
    phone: '',
    website: ''
  });

  const filteredProperties = properties.filter(property => {
    const matchesSearch = 
      property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCountry = filterCountry === 'all' || property.country === filterCountry;
    
    return matchesSearch && matchesCountry;
  });

  const handleToggleActivation = (propertyId: string) => {
    setProperties(prev => prev.map(prop => 
      prop.id === propertyId ? { ...prop, isActivated: !prop.isActivated } : prop
    ));
    toast.success('Property status updated!');
  };

  const stats = {
    totalProperties: properties.length,
    activeProperties: properties.filter(p => p.isActivated).length,
    totalRooms: properties.reduce((sum, prop) => sum + prop.totalRooms, 0),
    avgOccupancy: properties.reduce((sum, prop) => sum + prop.occupancyRate, 0) / properties.length,
    avgRating: properties.reduce((sum, prop) => sum + prop.rating, 0) / properties.length
  };

  const countries = [...new Set(properties.map(p => p.country))].sort();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Grand Vista Hotel Chain</h1>
          <p className="text-muted-foreground">Manage our global portfolio of luxury hotel destinations</p>
        </div>
      </div>

      {/* Chain Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Viewing property details')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProperties}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeProperties} active
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRooms.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Across all properties
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Occupancy</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgOccupancy.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground">Chain-wide average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgRating.toFixed(1)}</div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-3 w-3 ${i < Math.floor(stats.avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Room Rate</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${Math.round(properties.reduce((sum, prop) => sum + prop.avgRoomRate, 0) / properties.length)}
            </div>
            <p className="text-xs text-muted-foreground">Per night average</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Select value={filterCountry} onValueChange={setFilterCountry}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Countries" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {countries.map(country => (
                  <SelectItem key={country} value={country}>{country}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <ImageWithFallback
                src={property.images[0]}
                alt={property.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-blue-100 text-blue-800">
                  {property.country}
                </Badge>
                {property.rating >= 4.8 && (
                  <Badge className="bg-yellow-100 text-yellow-800">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>
              <div className="absolute top-4 right-4">
                <Badge variant={property.isActivated ? "default" : "secondary"}>
                  {property.isActivated ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{property.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{property.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{property.totalRooms} rooms</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4" />
                    <span>{property.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {property.description}
              </p>

              <div className="space-y-3 mb-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Occupancy:</span>
                    <div className="font-medium">{property.occupancyRate}%</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Avg. Rate:</span>
                    <div className="font-medium">${property.avgRoomRate}</div>
                  </div>
                </div>
                
                <div className="text-sm">
                  <span className="text-muted-foreground">GM:</span>
                  <div className="font-medium">{property.generalManager}</div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {property.roomTypes.slice(0, 3).map((type, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="text-xs cursor-pointer hover:bg-muted transition-colors"
                      onClick={() => toast.info(`${type} available at ${property.name}`)}
                    >
                      {type}
                    </Badge>
                  ))}
                  {property.roomTypes.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{property.roomTypes.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleToggleActivation(property.id)}
                  className="flex-1"
                >
                  {property.isActivated ? 'Deactivate' : 'Activate'}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => toast.info(`Opening ${property.name} website`)}
                >
                  <Globe className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => toast.info(`Calling ${property.name}: ${property.phone}`)}
                >
                  <Phone className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setSelectedProperty(property)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No properties match your search criteria.</p>
        </div>
      )}

      {/* Property Details Modal */}
      {selectedProperty && (
        <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                {selectedProperty.name}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <ImageWithFallback
                    src={selectedProperty.images[0]}
                    alt={selectedProperty.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Property Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location:</span>
                        <span>{selectedProperty.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Country:</span>
                        <span>{selectedProperty.country}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Opening Year:</span>
                        <span>{selectedProperty.openingYear}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Rooms:</span>
                        <span>{selectedProperty.totalRooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Occupancy Rate:</span>
                        <span>{selectedProperty.occupancyRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Avg. Room Rate:</span>
                        <span>${selectedProperty.avgRoomRate}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Management</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">General Manager:</span>
                        <span>{selectedProperty.generalManager}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Email:</span>
                        <span>{selectedProperty.gmEmail}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Phone:</span>
                        <span>{selectedProperty.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-sm text-muted-foreground">{selectedProperty.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Room Types</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProperty.roomTypes.map((type, index) => (
                      <Badge key={index} variant="outline">{type}</Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProperty.specialties.map((specialty, index) => (
                      <Badge key={index} className="bg-blue-100 text-blue-800">{specialty}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {selectedProperty.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <Star className="h-3 w-3 text-yellow-400" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}