import { Wifi, Dumbbell, Waves, Utensils, Car, Sparkles } from "lucide-react"

const amenities = [
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "Complimentary ultra-fast internet throughout the property",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "State-of-the-art equipment and personal training services",
  },
  {
    icon: Waves,
    title: "Infinity Pool",
    description: "Rooftop pool with stunning panoramic city views",
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Multiple award-winning restaurants and bars",
  },
  {
    icon: Car,
    title: "Valet Parking",
    description: "Complimentary valet service for all guests",
  },
  {
    icon: Sparkles,
    title: "Spa & Wellness",
    description: "Luxurious spa treatments and wellness programs",
  },
]

export function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            World-Class Amenities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every detail crafted to exceed your expectations and elevate your stay
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon
            return (
              <div key={index} className="bg-card p-8 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Icon className="text-accent" size={28} />
                </div>
                <h3 className="font-serif text-xl font-bold text-card-foreground mb-2">{amenity.title}</h3>
                <p className="text-muted-foreground text-pretty">{amenity.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
