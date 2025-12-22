import { useEffect, useRef } from 'react';
import { useCart } from '@/contexts/CartContext';

export const useCartAutoOpen = (onCartOpen?: () => void) => {
  const { state } = useCart();
  const prevItemCountRef = useRef(state.itemCount);

  useEffect(() => {
    // Check if items were added to cart
    if (state.itemCount > prevItemCountRef.current && onCartOpen) {
      onCartOpen();
    }
    prevItemCountRef.current = state.itemCount;
  }, [state.itemCount, onCartOpen]);

  return null;
};
