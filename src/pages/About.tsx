import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Award, Users } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const About = () => {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            About <span className="text-gold-gradient">Silky Haven</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Where luxury meets confidence. Discover our story and mission.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={heroImage}
                alt="Silky Haven Hair - Our Story"
                className="rounded-2xl shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-2xl -z-10" />
            </div>
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Our <span className="text-gold-gradient">Story</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Silky Haven Hair was born from a passion for empowering women to feel beautiful and confident. We understand that hair is more than just an accessory—it's an expression of identity, style, and self-love.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our journey began with a simple mission: to provide premium quality wigs that look natural, feel comfortable, and inspire confidence. Every wig in our collection is carefully crafted from high-quality synthetic fibers, ensuring the highest standards of quality and elegance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Silky Haven Hair is trusted by thousands of women worldwide who have discovered the transformative power of a perfect wig.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Our <span className="text-gold-gradient">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Quality",
                description: "Only the finest premium synthetic fibers make it into our collection.",
              },
              {
                icon: Heart,
                title: "Confidence",
                description: "We believe every woman deserves to feel beautiful and empowered.",
              },
              {
                icon: Users,
                title: "Community",
                description: "Building a supportive network of confident, beautiful women.",
              },
              {
                icon: ShoppingBag,
                title: "Service",
                description: "Exceptional customer experience from browsing to delivery.",
              },
            ].map((value) => (
              <div key={value.title} className="text-center p-6 rounded-2xl bg-card">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2 text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary/10 via-pink/20 to-secondary">
        <div className="container mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Join the Silky Haven Family
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the difference of premium quality wigs. Start your transformation today.
          </p>
          <Link to="/shop">
            <Button variant="gold" size="xl">
              <ShoppingBag className="h-5 w-5" />
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;
