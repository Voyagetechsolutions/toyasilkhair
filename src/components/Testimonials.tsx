import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jessica M.",
    rating: 5,
    text: "Absolutely stunning quality! The wig looks so natural, and I receive compliments everywhere I go. Silky Haven has transformed my confidence.",
    location: "Lagos, Nigeria",
  },
  {
    name: "Aisha K.",
    rating: 5,
    text: "Best wig I've ever owned. The glueless feature is a game-changer, and the hair quality is unmatched. Will definitely be ordering more!",
    location: "Accra, Ghana",
  },
  {
    name: "Michelle O.",
    rating: 5,
    text: "The packaging was so elegant, it felt like unwrapping a luxury gift. The wig exceeded my expectations in every way.",
    location: "London, UK",
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">
            What Our <span className="text-gold-gradient">Queens</span> Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of confident women who have discovered the Silky Haven difference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="luxury-card p-8 relative"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
