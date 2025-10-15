import { Button } from "@/components/ui/button"

export function Experience() {
  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/luxury-hotel-spa-pool-relaxation.jpg" alt="Hotel experience" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
          Create Unforgettable Memories
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto text-pretty leading-relaxed">
          From romantic getaways to business retreats, WIBU NEVER DIE offers bespoke experiences tailored to your
          desires. Let us craft your perfect stay.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-8">
            Book Your Stay
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 backdrop-blur-sm text-base px-8"
          >
            Contact Concierge
          </Button>
        </div>
      </div>
    </section>
  )
}
