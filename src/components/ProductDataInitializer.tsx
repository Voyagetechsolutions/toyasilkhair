import { useEffect } from 'react';
import { useInventory } from '@/contexts/InventoryContext';
import wigWaterWave from '@/assets/wig-water-wave.jpg';
import wigStraight from '@/assets/wig-straight.jpg';
import wigBob from '@/assets/wig-bob.jpg';
import wigCurly from '@/assets/wig-curly.jpg';
import wigPixie from '@/assets/wig-pixie.jpg';
import wigFringe from '@/assets/wig-fringe.jpg';

const ProductDataInitializer = () => {
  const { state, addProduct } = useInventory();

  useEffect(() => {
    // Only initialize if no products exist
    if (state.products.length === 0) {
      const initialProducts = [
        {
          name: "Luxe Water Wave",
          price: 299,
          cost: 150,
          stock: 25,
          sku: "LWW-001",
          category: "water-wave",
          texture: "Water Wave",
          length: "22 inches",
          description: "Experience the beauty of natural-looking waves with our Luxe Water Wave wig. Made from 100% premium synthetic fibers, this wig offers effortless styling and a natural bounce.",
          image: wigWaterWave,
          isActive: true,
        },
        {
          name: "Silky Straight",
          price: 279,
          cost: 140,
          stock: 30,
          sku: "SS-002",
          category: "straight",
          texture: "Straight",
          length: "24 inches",
          description: "Achieve a sleek, sophisticated look with our Silky Straight wig. The ultra-smooth texture glides beautifully and resists tangling.",
          image: wigStraight,
          isActive: true,
        },
        {
          name: "Classic Bob",
          price: 249,
          cost: 125,
          stock: 20,
          sku: "CB-003",
          category: "bob",
          texture: "Bob",
          length: "12 inches",
          description: "Timeless elegance meets modern style with our Classic Bob. Perfect for a chic, professional look that's easy to maintain.",
          image: wigBob,
          isActive: true,
        },
        {
          name: "Volume Curls",
          price: 319,
          cost: 160,
          stock: 18,
          sku: "VC-004",
          category: "curly",
          texture: "Curly",
          length: "20 inches",
          description: "Embrace your bold side with our Volume Curls wig. Full, bouncy curls that make a statement and hold their shape beautifully.",
          image: wigCurly,
          isActive: true,
        },
        {
          name: "Chic Pixie",
          price: 199,
          cost: 100,
          stock: 15,
          sku: "CP-005",
          category: "pixie",
          texture: "Pixie",
          length: "6 inches",
          description: "Short, sassy, and sophisticated. Our Chic Pixie is perfect for those who love a low-maintenance yet high-impact style.",
          image: wigPixie,
          isActive: true,
        },
        {
          name: "Fringe Elegance",
          price: 289,
          cost: 145,
          stock: 22,
          sku: "FE-006",
          category: "fringe",
          texture: "Fringe",
          length: "18 inches",
          description: "Add a touch of glamour with our Fringe Elegance wig. The soft fringe frames your face beautifully for a romantic look.",
          image: wigFringe,
          isActive: true,
        },
        {
          name: "Deep Wave Goddess",
          price: 349,
          cost: 175,
          stock: 12,
          sku: "DWG-007",
          category: "water-wave",
          texture: "Water Wave",
          length: "26 inches",
          description: "Channel your inner goddess with luxurious deep waves that flow like silk. Extra long for maximum impact.",
          image: wigWaterWave,
          isActive: true,
        },
        {
          name: "Bone Straight",
          price: 299,
          cost: 150,
          stock: 16,
          sku: "BS-008",
          category: "straight",
          texture: "Straight",
          length: "28 inches",
          description: "Ultimate sleekness with our Bone Straight wig. Super long, ultra-smooth, and incredibly luxurious.",
          image: wigStraight,
          isActive: true,
        }
      ];

      initialProducts.forEach(product => {
        addProduct(product);
      });
    }
  }, [state.products.length, addProduct]);

  return null; // This component doesn't render anything
};

export default ProductDataInitializer;
