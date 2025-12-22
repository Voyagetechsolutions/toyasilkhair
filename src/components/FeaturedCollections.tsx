import CollectionCard from "./CollectionCard";
import wigWaterWave from "@/assets/wig-water-wave.jpg";
import wigStraight from "@/assets/wig-straight.jpg";
import wigBob from "@/assets/wig-bob.jpg";
import wigCurly from "@/assets/wig-curly.jpg";
import wigPixie from "@/assets/wig-pixie.jpg";
import wigFringe from "@/assets/wig-fringe.jpg";

const collections = [
  {
    name: "Water Wave",
    image: wigWaterWave,
    description: "Flowing waves for a natural, beachy look",
  },
  {
    name: "Straight",
    image: wigStraight,
    description: "Sleek and sophisticated elegance",
  },
  {
    name: "Bob",
    image: wigBob,
    description: "Chic and timeless style",
  },
  {
    name: "Curly",
    image: wigCurly,
    description: "Bold, voluminous curls",
  },
  {
    name: "Pixie",
    image: wigPixie,
    description: "Short and effortlessly stylish",
  },
  {
    name: "Fringe",
    image: wigFringe,
    description: "Trendy bangs for a fresh look",
  },
];

const FeaturedCollections = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Our <span className="text-gold-gradient">Collections</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated selection of premium wigs, crafted from the finest synthetic fibers for natural beauty and lasting elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <CollectionCard
              key={collection.name}
              name={collection.name}
              image={collection.image}
              description={collection.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
