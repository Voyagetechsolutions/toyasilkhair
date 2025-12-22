import { Sparkles, Heart, Gift, Shield } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Premium Synthetic Fibers",
    description: "High-quality synthetic fibers that look and feel natural, with superior quality that lasts.",
  },
  {
    icon: Heart,
    title: "Glueless Comfort",
    description: "Easy-to-wear designs that are gentle on your skin and convenient for everyday use.",
  },
  {
    icon: Gift,
    title: "Elegant Packaging",
    description: "Beautiful presentation with luxurious packaging and exclusive freebies with every order.",
  },
  {
    icon: Shield,
    title: "Trusted Quality",
    description: "Handcrafted with care and backed by our satisfaction guarantee.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Why <span className="text-gold-gradient">Silky Haven</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We believe every woman deserves to feel confident and beautiful. That's why we create wigs that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-2xl bg-secondary/50 hover:bg-secondary transition-colors duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
