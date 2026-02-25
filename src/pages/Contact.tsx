import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MessageCircle, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Get in <span className="text-gold-gradient">Touch</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Reach out via WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6 text-foreground text-center">
                Let's Connect
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed text-center">
                Whether you have questions about our products, need styling advice, or want to place a custom order, our team is here to help.
              </p>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/263774562951"
                target="_blank"
                rel="noopener noreferrer"
                className="block mb-8"
              >
                <div className="p-6 rounded-2xl bg-[hsl(142,70%,45%)]/10 border border-[hsl(142,70%,45%)]/20 hover:bg-[hsl(142,70%,45%)]/20 transition-colors">
                  <div className="flex items-center gap-4 justify-center">
                    <div className="w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] flex items-center justify-center">
                      <MessageCircle className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">
                        WhatsApp (Fastest Response)
                      </h3>
                      <p className="text-muted-foreground">
                        +263 77 456 2951
                      </p>
                    </div>
                  </div>
                </div>
              </a>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4 justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Phone</h3>
                    <p className="text-muted-foreground">+263 77 456 2951</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Location</h3>
                    <p className="text-muted-foreground">Bulawayo, Zimbabwe</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Contact;
