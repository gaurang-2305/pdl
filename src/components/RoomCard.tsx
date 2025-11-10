import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star, Wifi, Car, Coffee, Waves, Users, Bed } from "lucide-react";

export interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string;
  rating: number;
  amenities: string[];
  capacity: number;
  beds: string;
  size: string;
  availability: boolean;
  description: string;
}

interface RoomCardProps {
  room: Room;
  onViewDetails: (room: Room) => void;
  onBookNow: (room: Room) => void;
}

const amenityIcons: { [key: string]: any } = {
  'Free WiFi': Wifi,
  'Parking': Car,
  'Room Service': Coffee,
  'Pool Access': Waves,
  'Breakfast': Coffee,
  'Gym Access': Users,
};

export function RoomCard({ room, onViewDetails, onBookNow }: RoomCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <ImageWithFallback
          src={room.image}
          alt={room.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-white/90">
            {room.type}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge 
            variant={room.availability ? "default" : "destructive"}
            className={room.availability ? "bg-green-600" : ""}
          >
            {room.availability ? "Available" : "Booked"}
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold mb-1">{room.name}</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {room.capacity} guests
              </span>
              <span className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                {room.beds}
              </span>
              <span>{room.size}</span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center gap-1 mb-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{room.rating}</span>
            </div>
            <div className="text-2xl font-semibold">
              ${room.price}
              <span className="text-sm font-normal text-muted-foreground">/night</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {room.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {room.amenities.slice(0, 4).map((amenity) => {
            const Icon = amenityIcons[amenity];
            return (
              <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground">
                {Icon && <Icon className="h-3 w-3" />}
                <span>{amenity}</span>
              </div>
            );
          })}
          {room.amenities.length > 4 && (
            <span className="text-xs text-muted-foreground">
              +{room.amenities.length - 4} more
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => onViewDetails(room)}
        >
          View Details
        </Button>
        <Button
          className="flex-1"
          onClick={() => onBookNow(room)}
          disabled={!room.availability}
        >
          {room.availability ? "Book Now" : "Unavailable"}
        </Button>
      </CardFooter>
    </Card>
  );
}