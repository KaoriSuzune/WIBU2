import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bed, Users, Maximize } from "lucide-react"

const rooms = [
  {
    name: "Deluxe Suite",
    description: "Spacious elegance with panoramic city views and premium amenities",
    image: "/luxury-hotel-deluxe-suite-bedroom.jpg",
    size: "45 m²",
    guests: "2 Guests",
    beds: "King Bed",
    price: "$350",
  },
  {
    name: "Executive Suite",
    description: "Refined luxury with separate living area and exclusive lounge access",
    image: "/luxury-hotel-executive-suite-living-room.jpg",
    size: "65 m²",
    guests: "3 Guests",
    beds: "King Bed",
    price: "$550",
  },
  {
    name: "Presidential Suite",
    description: "Ultimate opulence with private terrace and personalized butler service",
    image: "/luxury-hotel-presidential-suite-penthouse.jpg",
    size: "120 m²",
    guests: "4 Guests",
    beds: "2 King Beds",
    price: "$1,200",
  },
]

export function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Exquisite Accommodations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Each room is a masterpiece of design, offering unparalleled comfort and breathtaking views
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{room.name}</h3>
                <p className="text-muted-foreground mb-4 text-pretty">{room.description}</p>

                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Maximize size={16} />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{room.guests}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bed size={16} />
                    <span>{room.beds}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-muted-foreground">From</span>
                    <div className="font-serif text-2xl font-bold text-foreground">{room.price}</div>
                    <span className="text-sm text-muted-foreground">per night</span>
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Book Now</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
