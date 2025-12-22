import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShoppingBag, MessageCircle, ChevronLeft, Check } from "lucide-react";
import wigWaterWave from "@/assets/wig-water-wave.jpg";
import wigStraight from "@/assets/wig-straight.jpg";
import wigBob from "@/assets/wig-bob.jpg";
import wigCurly from "@/assets/wig-curly.jpg";
import wigPixie from "@/assets/wig-pixie.jpg";
import wigFringe from "@/assets/wig-fringe.jpg";

const products = [
  {
    id: "1",
    name: "Luxe Water Wave",
    images: [wigWaterWave, wigWaterWave, wigWaterWave],
    price: "$299",
    originalPrice: "$399",
    texture: "Water Wave",
    length: "22 inches",
    category: "water-wave",
    description: "Experience the beauty of natural-looking waves with our Luxe Water Wave wig. Made from 100% premium synthetic fibers, this wig offers effortless styling and a natural bounce.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "180%",
      laceType: "HD Lace Frontal",
      color: "Natural Black (1B)",
      weight: "180g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
  {
    id: "2",
    name: "Silky Straight",
    images: [wigStraight, wigStraight, wigStraight],
    price: "$279",
    texture: "Straight",
    length: "24 inches",
    category: "straight",
    description: "Achieve a sleek, sophisticated look with our Silky Straight wig. The ultra-smooth texture glides beautifully and resists tangling.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "200%",
      laceType: "13x4 Lace Frontal",
      color: "Natural Black (1B)",
      weight: "200g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
  {
    id: "3",
    name: "Classic Bob",
    images: [wigBob, wigBob, wigBob],
    price: "$249",
    texture: "Bob",
    length: "12 inches",
    category: "bob",
    description: "Timeless elegance meets modern style with our Classic Bob. Perfect for a chic, professional look that's easy to maintain.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "150%",
      laceType: "4x4 Lace Closure",
      color: "Natural Black (1B)",
      weight: "120g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
  {
    id: "4",
    name: "Volume Curls",
    images: [wigCurly, wigCurly, wigCurly],
    price: "$319",
    originalPrice: "$399",
    texture: "Curly",
    length: "20 inches",
    category: "curly",
    description: "Embrace your bold side with our Volume Curls wig. Full, bouncy curls that make a statement and hold their shape beautifully.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "200%",
      laceType: "HD Lace Frontal",
      color: "Natural Black (1B)",
      weight: "220g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
  {
    id: "5",
    name: "Chic Pixie",
    images: [wigPixie, wigPixie, wigPixie],
    price: "$199",
    texture: "Pixie",
    length: "6 inches",
    category: "pixie",
    description: "Short, sassy, and sophisticated. Our Chic Pixie is perfect for those who love a low-maintenance yet high-impact style.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "150%",
      laceType: "Full Lace",
      color: "Natural Black (1B)",
      weight: "80g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
  {
    id: "6",
    name: "Fringe Elegance",
    images: [wigFringe, wigFringe, wigFringe],
    price: "$289",
    texture: "Fringe",
    length: "18 inches",
    category: "fringe",
    description: "Add a touch of glamour with our Fringe Elegance wig. The soft fringe frames your face beautifully for a romantic look.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "180%",
      laceType: "13x6 Lace Frontal",
      color: "Natural Black (1B)",
      weight: "180g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
  {
    id: "7",
    name: "Deep Wave Goddess",
    images: [wigWaterWave, wigWaterWave, wigWaterWave],
    price: "$349",
    texture: "Water Wave",
    length: "26 inches",
    category: "water-wave",
    description: "Channel your inner goddess with luxurious deep waves that flow like silk. Extra long for maximum impact.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "200%",
      laceType: "HD Lace Frontal",
      color: "Natural Black (1B)",
      weight: "280g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
  {
    id: "8",
    name: "Bone Straight",
    images: [wigStraight, wigStraight, wigStraight],
    price: "$299",
    texture: "Straight",
    length: "28 inches",
    category: "straight",
    description: "Ultimate sleekness with our Bone Straight wig. Super long, ultra-smooth, and incredibly luxurious.",
    specs: {
      hairType: "Premium Synthetic Fibers",
      capSize: "Average (22.5 inches)",
      density: "200%",
      laceType: "13x4 Lace Frontal",
      color: "Natural Black (1B)",
      weight: "260g",
    },
    features: [
      "Pre-plucked natural hairline",
      "Bleached knots for invisible lace",
      "Glueless installation option",
      "Can be colored and styled",
      "Heat resistant up to 180°C",
    ],
  },
];

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="pt-32 pb-16 text-center">
          <h1 className="text-2xl font-serif mb-4">Product not found</h1>
          <Link to="/shop">
            <Button variant="gold">Back to Shop</Button>
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in ordering the ${product.name} (${product.texture}, ${product.length}) - ${product.price}`
  );

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="pt-28 pb-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ChevronLeft className="h-5 w-5" />
            Back to Shop
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-secondary/30">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm bg-secondary px-3 py-1 rounded-full text-muted-foreground">
                    {product.texture}
                  </span>
                  <span className="text-sm bg-secondary px-3 py-1 rounded-full text-muted-foreground">
                    {product.length}
                  </span>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {product.name}
                </h1>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-bold text-primary">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Order Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button variant="gold" size="lg" className="flex-1">
                  <ShoppingBag className="h-5 w-5" />
                  Add to Order
                </Button>
                <a
                  href={`https://wa.me/263774562951?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="whatsapp" size="lg" className="w-full">
                    <MessageCircle className="h-5 w-5" />
                    Order via WhatsApp
                  </Button>
                </a>
              </div>

              {/* Specifications */}
              <div className="pt-6 border-t border-border">
                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">
                  Specifications
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="space-y-1">
                      <p className="text-sm text-muted-foreground capitalize">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </p>
                      <p className="font-medium text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="pt-6 border-t border-border">
                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">
                  Features
                </h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ProductDetail;
