import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  cost: number;
  texture: string;
  length: string;
  category: string;
  stock: number;
  sku: string;
  description: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  subtotal: number;
  tax: number;
  discount: number;
  customerInfo: CustomerInfo;
  orderType: 'online' | 'pos' | 'whatsapp';
  fulfillmentType: 'pickup' | 'delivery';
  deliveryFee?: number;
  status: 'pending' | 'confirmed' | 'processing' | 'ready' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod: 'cash' | 'card' | 'ecocash' | 'innbucks' | 'whatsapp';
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  texture: string;
  length: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  address?: string;
  city?: string;
  postalCode?: string;
}

interface InventoryState {
  products: Product[];
  orders: Order[];
  currentOrder: Order | null;
  lowStockThreshold: number;
}

type InventoryAction =
  | { type: 'ADD_PRODUCT'; payload: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'UPDATE_STOCK'; payload: { productId: string; quantity: number } }
  | { type: 'ADD_ORDER'; payload: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_ORDER'; payload: Order }
  | { type: 'SET_CURRENT_ORDER'; payload: Order | null }
  | { type: 'LOAD_PRODUCTS'; payload: Product[] }
  | { type: 'LOAD_ORDERS'; payload: Order[] };

const initialState: InventoryState = {
  products: [],
  orders: [],
  currentOrder: null,
  lowStockThreshold: 5,
};

// Load products from localStorage on initialization
const loadProductsFromStorage = (): Product[] => {
  try {
    const stored = localStorage.getItem('toyasilk_products');
    if (stored) {
      const products = JSON.parse(stored);
      // Convert date strings back to Date objects
      return products.map((p: any) => ({
        ...p,
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt),
      }));
    }
  } catch (error) {
    console.error('Error loading products from storage:', error);
  }
  return [];
};

// Save products to localStorage
const saveProductsToStorage = (products: Product[]) => {
  try {
    localStorage.setItem('toyasilk_products', JSON.stringify(products));
  } catch (error) {
    console.error('Error saving products to storage:', error);
  }
};

const inventoryReducer = (state: InventoryState, action: InventoryAction): InventoryState => {
  let newState = state;

  switch (action.type) {
    case 'ADD_PRODUCT': {
      const newProduct: Product = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      newState = {
        ...state,
        products: [...state.products, newProduct],
      };
      saveProductsToStorage(newState.products);
      return newState;
    }

    case 'UPDATE_PRODUCT': {
      newState = {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id
            ? { ...action.payload, updatedAt: new Date() }
            : product
        ),
      };
      saveProductsToStorage(newState.products);
      return newState;
    }

    case 'DELETE_PRODUCT': {
      newState = {
        ...state,
        products: state.products.filter(product => product.id !== action.payload),
      };
      saveProductsToStorage(newState.products);
      return newState;
    }

    case 'UPDATE_STOCK': {
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.productId
            ? { ...product, stock: action.payload.quantity, updatedAt: new Date() }
            : product
        ),
      };
    }

    case 'ADD_ORDER': {
      const newOrder: Order = {
        ...action.payload,
        id: `ORD-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Update stock for each item
      const updatedProducts = state.products.map(product => {
        const orderItem = action.payload.items.find(item => item.productId === product.id);
        if (orderItem) {
          return {
            ...product,
            stock: Math.max(0, product.stock - orderItem.quantity),
            updatedAt: new Date(),
          };
        }
        return product;
      });

      return {
        ...state,
        products: updatedProducts,
        orders: [...state.orders, newOrder],
      };
    }

    case 'UPDATE_ORDER': {
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id
            ? { ...action.payload, updatedAt: new Date() }
            : order
        ),
      };
    }

    case 'SET_CURRENT_ORDER': {
      return {
        ...state,
        currentOrder: action.payload,
      };
    }

    case 'LOAD_PRODUCTS': {
      return {
        ...state,
        products: action.payload,
      };
    }

    case 'LOAD_ORDERS': {
      return {
        ...state,
        orders: action.payload,
      };
    }

    default:
      return state;
  }
};

interface InventoryContextType {
  state: InventoryState;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateStock: (productId: string, quantity: number) => void;
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOrder: (order: Order) => void;
  setCurrentOrder: (order: Order | null) => void;
  getLowStockProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;
  getOrderById: (id: string) => Order | undefined;
  getTodaysSales: () => number;
  getOrdersByStatus: (status: Order['status']) => Order[];
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state with products from localStorage
  const [state, dispatch] = useReducer(inventoryReducer, {
    ...initialState,
    products: loadProductsFromStorage(),
  });

  const addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    dispatch({ type: 'ADD_PRODUCT', payload: product });
  };

  const updateProduct = (product: Product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  };

  const deleteProduct = (id: string) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id });
  };

  const updateStock = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_STOCK', payload: { productId, quantity } });
  };

  const addOrder = (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    dispatch({ type: 'ADD_ORDER', payload: order });
  };

  const updateOrder = (order: Order) => {
    dispatch({ type: 'UPDATE_ORDER', payload: order });
  };

  const setCurrentOrder = (order: Order | null) => {
    dispatch({ type: 'SET_CURRENT_ORDER', payload: order });
  };

  const getLowStockProducts = () => {
    return state.products.filter(product =>
      product.isActive && product.stock <= state.lowStockThreshold
    );
  };

  const getProductById = (id: string) => {
    return state.products.find(product => product.id === id);
  };

  const getOrderById = (id: string) => {
    return state.orders.find(order => order.id === id);
  };

  const getTodaysSales = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return state.orders
      .filter(order =>
        order.createdAt >= today &&
        order.paymentStatus === 'paid'
      )
      .reduce((total, order) => total + order.total, 0);
  };

  const getOrdersByStatus = (status: Order['status']) => {
    return state.orders.filter(order => order.status === status);
  };

  return (
    <InventoryContext.Provider value={{
      state,
      addProduct,
      updateProduct,
      deleteProduct,
      updateStock,
      addOrder,
      updateOrder,
      setCurrentOrder,
      getLowStockProducts,
      getProductById,
      getOrderById,
      getTodaysSales,
      getOrdersByStatus,
    }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
