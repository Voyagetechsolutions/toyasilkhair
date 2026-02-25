import { Instagram } from "lucide-react";
import { useEffect, useState } from "react";

interface InstagramPost {
  id: string;
  media_url: string;
  permalink: string;
  caption?: string;
}

const InstagramFeed = () => {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Instagram username
  const instagramUsername = "toyasilk_hair";

  useEffect(() => {
    // For now, we'll use placeholder images
    // To connect to real Instagram, you'll need to set up Instagram Basic Display API
    // Instructions are in the INSTAGRAM_SETUP.md file

    // Placeholder posts - replace with actual API call when ready
    const placeholderPosts = [
      { id: '1', media_url: '/placeholder-ig-1.jpg', permalink: `https://www.instagram.com/${instagramUsername}/` },
      { id: '2', media_url: '/placeholder-ig-2.jpg', permalink: `https://www.instagram.com/${instagramUsername}/` },
      { id: '3', media_url: '/placeholder-ig-3.jpg', permalink: `https://www.instagram.com/${instagramUsername}/` },
      { id: '4', media_url: '/placeholder-ig-4.jpg', permalink: `https://www.instagram.com/${instagramUsername}/` },
      { id: '5', media_url: '/placeholder-ig-5.jpg', permalink: `https://www.instagram.com/${instagramUsername}/` },
      { id: '6', media_url: '/placeholder-ig-6.jpg', permalink: `https://www.instagram.com/${instagramUsername}/` },
    ];

    setPosts(placeholderPosts);
    setLoading(false);
  }, []);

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
            href={`https://www.instagram.com/${instagramUsername}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            @{instagramUsername}
          </a>
        </div>

        {/* Instagram Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square bg-secondary/50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {posts.map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-xl bg-secondary/30"
              >
                {/* Instagram Embed - This will show actual Instagram content */}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500">
                  <Instagram className="h-12 w-12 text-white" />
                </div>
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-background text-center">
                    <Instagram className="h-8 w-8 mx-auto" />
                    <p className="text-xs mt-2">View on Instagram</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`https://www.instagram.com/${instagramUsername}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            <Instagram className="h-5 w-5" />
            Follow on Instagram
          </a>
          <a
            href="https://www.tiktok.com/@toyasilkhair"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
            Follow on TikTok
          </a>
        </div>

        {/* Setup Notice */}
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg text-center">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>Note:</strong> To display your actual Instagram posts here, you need to set up Instagram API access.
            Check the <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">INSTAGRAM_SETUP.md</code> file for instructions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
