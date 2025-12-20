import { Link } from "react-router-dom";

interface CollectionCardProps {
  name: string;
  image: string;
  description: string;
}

const CollectionCard = ({ name, image, description }: CollectionCardProps) => {
  return (
    <Link to="/shop" className="group">
      <div className="luxury-card overflow-hidden">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={image}
            alt={`${name} wig collection`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-6 text-center">
          <h3 className="font-serif text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default CollectionCard;
