import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star, Users, Bed, Square, X, Wifi, Car, Coffee, Waves } from "lucide-react";
import { Room } from "./RoomCard";

interface RoomDetailsProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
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

export function RoomDetails({ room, isOpen, onClose, onBookNow }: RoomDetailsProps) {
  if (!room) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl">{room.name}</DialogTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary">{room.type}</Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{room.rating} rating</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative">
            <ImageWithFallback
              src={room.image}
              alt={room.name}
              className="w-full h-64 object-cover rounded-lg"
            />
            <div className="absolute top-4 right-4">
              <Badge 
                variant={room.availability ? "default" : "destructive"}
                className={room.availability ? "bg-green-600" : ""}
              >
                {room.availability ? "Available" : "Booked"}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Room Details</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{room.capacity} guests</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-muted-foreground" />
                    <span>{room.beds}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Square className="h-4 w-4 text-muted-foreground" />
                    <span>{room.size}</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {room.description}
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {room.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity] || Coffee;
                    return (
                      <div key={amenity} className="flex items-center gap-2 text-sm">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <span>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-center mb-4">
                  <div className="text-3xl font-semibold">
                    ${room.price}
                    <span className="text-base font-normal text-muted-foreground">/night</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Base rate</span>
                    <span>${room.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service fee</span>
                    <span>${Math.round(room.price * 0.1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes</span>
                    <span>${Math.round(room.price * 0.15)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-foreground">
                    <span>Total per night</span>
                    <span>${Math.round(room.price * 1.25)}</span>
                  </div>
                </div>

                <Button
                  className="w-full mt-4"
                  size="lg"
                  onClick={() => onBookNow(room)}
                  disabled={!room.availability}
                >
                  {room.availability ? "Book This Room" : "Room Unavailable"}
                </Button>
              </div>

              <div className="text-xs text-muted-foreground text-center">
                Free cancellation within 24 hours
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}