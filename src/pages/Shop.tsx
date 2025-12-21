import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import wigWaterWave from "@/assets/wig-water-wave.jpg";
import wigStraight from "@/assets/wig-straight.jpg";
import wigBob from "@/assets/wig-bob.jpg";
import wigCurly from "@/assets/wig-curly.jpg";
import wigPixie from "@/assets/wig-pixie.jpg";
import wigFringe from "@/assets/wig-fringe.jpg";

const products = [
  {
    id: 1,
    name: "Luxe Water Wave",
    image: wigWaterWave,
    price: "$299",
    originalPrice: "$399",
    texture: "Water Wave",
    length: "22 inches",
    category: "water-wave",
  },
  {
    id: 2,
    name: "Silky Straight",
    image: wigStraight,
    price: "$279",
    texture: "Straight",
    length: "24 inches",
    category: "straight",
  },
  {
    id: 3,
    name: "Classic Bob",
    image: wigBob,
    price: "$249",
    texture: "Bob",
    length: "12 inches",
    category: "bob",
  },
  {
    id: 4,
    name: "Volume Curls",
    image: wigCurly,
    price: "$319",
    originalPrice: "$399",
    texture: "Curly",
    length: "20 inches",
    category: "curly",
  },
  {
    id: 5,
    name: "Chic Pixie",
    image: wigPixie,
    price: "$199",
    texture: "Pixie",
    length: "6 inches",
    category: "pixie",
  },
  {
    id: 6,
    name: "Fringe Elegance",
    image: wigFringe,
    price: "$289",
    texture: "Fringe",
    length: "18 inches",
    category: "fringe",
  },
  {
    id: 7,
    name: "Deep Wave Goddess",
    image: wigWaterWave,
    price: "$349",
    texture: "Water Wave",
    length: "26 inches",
    category: "water-wave",
  },
  {
    id: 8,
    name: "Bone Straight",
    image: wigStraight,
    price: "$299",
    texture: "Straight",
    length: "28 inches",
    category: "straight",
  },
];

const categories = [
  { id: "all", name: "All Styles" },
  { id: "water-wave", name: "Water Wave" },
  { id: "straight", name: "Straight" },
  { id: "bob", name: "Bob" },
  { id: "curly", name: "Curly" },
  { id: "pixie", name: "Pixie" },
  { id: "fringe", name: "Fringe" },
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Shop Our <span className="text-gold-gradient">Collection</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover premium human hair wigs crafted for elegance and confidence. Each piece is handpicked for quality.
          </p>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "gold" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={String(product.id)}
                name={product.name}
                image={product.image}
                price={product.price}
                originalPrice={product.originalPrice}
                texture={product.texture}
                length={product.length}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No products found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Shop;
