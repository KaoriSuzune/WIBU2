import { Button } from "@/components/ui/button"

const restaurants = [
  {
    name: "Sakura",
    cuisine: "Japanese Fine Dining",
    description: "Authentic kaiseki cuisine with a modern twist, featuring the freshest seasonal ingredients",
    image: "/luxury-japanese-restaurant-interior-sushi.jpg",
  },
  {
    name: "The Grand Hall",
    cuisine: "International Cuisine",
    description: "All-day dining with an extensive buffet and à la carte menu showcasing global flavors",
    image: "/luxury-hotel-restaurant-buffet-elegant.jpg",
  },
  {
    name: "Sky Lounge",
    cuisine: "Cocktails & Light Bites",
    description: "Rooftop bar with signature cocktails and panoramic sunset views",
    image: "/luxury-rooftop-bar-lounge-night-city-view.jpg",
  },
]

export function Dining() {
  return (
    <section id="dining" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Culinary Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Embark on a gastronomic journey with our award-winning restaurants and bars
          </p>
        </div>

        <div className="space-y-16">
          {restaurants.map((restaurant, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="relative h-96 rounded-lg overflow-hidden group">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="text-sm font-medium text-accent mb-2">{restaurant.cuisine}</div>
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">{restaurant.name}</h3>
                <p className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed">
                  {restaurant.description}
                </p>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">View Menu</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
