import { Button } from "@/components/ui/button";
import { MessageCircle, ShoppingBag } from "lucide-react";

interface ProductCardProps {
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  texture: string;
  length: string;
}

const ProductCard = ({ name, image, price, originalPrice, texture, length }: ProductCardProps) => {
  return (
    <div className="luxury-card overflow-hidden group">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={`${name} wig`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {originalPrice && (
          <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            Sale
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-serif text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>
        <div className="flex gap-2 mb-3">
          <span className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground">
            {texture}
          </span>
          <span className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground">
            {length}
          </span>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-primary">{price}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="gold" size="sm" className="flex-1">
            <ShoppingBag className="h-4 w-4" />
            Order
          </Button>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button variant="whatsapp" size="sm" className="w-full">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
