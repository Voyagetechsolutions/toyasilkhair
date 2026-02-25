import { useEffect } from 'react';
import { useInventory } from '@/contexts/InventoryContext';

const ProductDataInitializer = () => {
  const { state } = useInventory();

  useEffect(() => {
    // Demo products removed - add your own products via /manage-products
    // Products are now managed through the Product Manager interface
    console.log('Product Manager ready. Visit /manage-products to add products.');
  }, [state.products.length]);

  return null; // This component doesn't render anything
};

export default ProductDataInitializer;
