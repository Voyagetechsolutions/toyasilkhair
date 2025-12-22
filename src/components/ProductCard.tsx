import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, ShoppingBag, Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  texture: string;
  length: string;
}

const ProductCard = ({ id, name, image, price, originalPrice, texture, length }: ProductCardProps) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      image,
      price: parseFloat(price.replace('$', '')),
      texture,
      length,
    });
  };
  return (
    <div className="luxury-card overflow-hidden group">
      <Link to={`/product/${id}`} className="block relative aspect-square overflow-hidden">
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
      </Link>
      <div className="p-6">
        <Link to={`/product/${id}`}>
          <h3 className="font-serif text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
        </Link>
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
          <Button onClick={handleAddToCart} variant="outline" size="sm" className="flex-1">
            <Plus className="h-4 w-4" />
            Add to Cart
          </Button>
          <Link to={`/product/${id}`} className="flex-1">
            <Button variant="gold" size="sm" className="w-full">
              <ShoppingBag className="h-4 w-4" />
              View
            </Button>
          </Link>
        </div>
        <a href="https://wa.me/263774562951" target="_blank" rel="noopener noreferrer" className="w-full mt-2">
          <Button variant="whatsapp" size="sm" className="w-full">
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </Button>
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
