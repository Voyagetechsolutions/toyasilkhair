import { Instagram } from "lucide-react";
import wigWaterWave from "@/assets/wig-water-wave.jpg";
import wigStraight from "@/assets/wig-straight.jpg";
import wigBob from "@/assets/wig-bob.jpg";
import wigCurly from "@/assets/wig-curly.jpg";
import wigPixie from "@/assets/wig-pixie.jpg";
import wigFringe from "@/assets/wig-fringe.jpg";

const instagramPosts = [
  { id: 1, image: wigWaterWave, likes: 234 },
  { id: 2, image: wigStraight, likes: 189 },
  { id: 3, image: wigBob, likes: 312 },
  { id: 4, image: wigCurly, likes: 276 },
  { id: 5, image: wigPixie, likes: 198 },
  { id: 6, image: wigFringe, likes: 245 },
];

const InstagramFeed = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="h-8 w-8 text-primary" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Follow Us on <span className="text-gold-gradient">Instagram</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
            Get inspired by our latest styles and join our community of confident women
          </p>
          <a
            href="https://instagram.com/silkyhavenhair"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            @silkyhavenhair
          </a>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com/silkyhavenhair"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={post.image}
                alt="Instagram post"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-background text-center">
                  <Instagram className="h-8 w-8 mx-auto mb-2" />
                  <span className="text-sm font-medium">{post.likes} likes</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <a
            href="https://instagram.com/silkyhavenhair"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            <Instagram className="h-5 w-5" />
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
