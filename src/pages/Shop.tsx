import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useInventory } from "@/contexts/InventoryContext";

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
  const { state } = useInventory();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? state.products.filter(p => p.isActive)
      : state.products.filter((p) => p.category === activeCategory && p.isActive);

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
            Discover premium synthetic wigs crafted for elegance and confidence. Each piece is handpicked for quality.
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
                id={product.id}
                name={product.name}
                image={product.image}
                price={`$${product.price}`}
                originalPrice={undefined}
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
