import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingBag, MessageCircle } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 via-pink/20 to-secondary">
      <div className="container mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
          Ready to Transform Your Look?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Discover the perfect wig that matches your style and personality. Shop our collection or reach out for personalized assistance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/shop">
            <Button variant="gold" size="xl">
              <ShoppingBag className="h-5 w-5" />
              Browse Collection
            </Button>
          </Link>
          <a href="https://wa.me/263774562951" target="_blank" rel="noopener noreferrer">
            <Button variant="whatsapp" size="xl">
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
