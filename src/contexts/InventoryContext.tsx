import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';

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
  loading: boolean;
}

type InventoryAction =
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'UPDATE_STOCK'; payload: { productId: string; quantity: number } }
  | { type: 'ADD_ORDER'; payload: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_ORDER'; payload: Order }
  | { type: 'SET_CURRENT_ORDER'; payload: Order | null }
  | { type: 'LOAD_PRODUCTS'; payload: Product[] }
  | { type: 'LOAD_ORDERS'; payload: Order[] }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: InventoryState = {
  products: [],
  orders: [],
  currentOrder: null,
  lowStockThreshold: 5,
  loading: true,
};

const inventoryReducer = (state: InventoryState, action: InventoryAction): InventoryState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false };

    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };

    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        ),
      };

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload),
      };

    case 'UPDATE_STOCK':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.productId
            ? { ...product, stock: action.payload.quantity, updatedAt: new Date() }
            : product
        ),
      };

    case 'ADD_ORDER':
      const newOrder: Order = {
        ...action.payload,
        id: `ORD-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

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

    case 'UPDATE_ORDER':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id
            ? { ...action.payload, updatedAt: new Date() }
            : order
        ),
      };

    case 'SET_CURRENT_ORDER':
      return { ...state, currentOrder: action.payload };

    case 'LOAD_PRODUCTS':
      return { ...state, products: action.payload };

    case 'LOAD_ORDERS':
      return { ...state, orders: action.payload };

    default:
      return state;
  }
};

interface InventoryContextType {
  state: InventoryState;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  updateStock: (productId: string, quantity: number) => void;
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Order;
  updateOrder: (order: Order) => void;
  setCurrentOrder: (order: Order | null) => void;
  getLowStockProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;
  getOrderById: (id: string) => Order | undefined;
  getTodaysSales: () => number;
  getOrdersByStatus: (status: Order['status']) => Order[];
  refreshProducts: () => Promise<void>;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(inventoryReducer, initialState);

  // Load products from Supabase on mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const products: Product[] = (data || []).map(p => ({
        id: p.id,
        name: p.name,
        image: p.image,
        price: p.price,
        cost: 0,
        texture: p.texture,
        length: p.length,
        category: p.category,
        stock: 999,
        sku: p.sku,
        description: p.description || '',
        isActive: p.is_active,
        createdAt: new Date(p.created_at),
        updatedAt: new Date(p.updated_at),
      }));

      dispatch({ type: 'SET_PRODUCTS', payload: products });
    } catch (error) {
      console.error('Error loading products:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const addProduct = async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const { data, error } = await supabase
        .from('products')
        .insert({
          name: product.name,
          sku: product.sku,
          category: product.category,
          texture: product.texture,
          length: product.length,
          price: product.price,
          description: product.description,
          image: product.image,
          is_active: product.isActive,
        })
        .select()
        .single();

      if (error) throw error;

      const newProduct: Product = {
        id: data.id,
        name: data.name,
        image: data.image,
        price: data.price,
        cost: 0,
        texture: data.texture,
        length: data.length,
        category: data.category,
        stock: 999,
        sku: data.sku,
        description: data.description || '',
        isActive: data.is_active,
        createdAt: new Date(data.created_at),
        updatedAt: new Date(data.updated_at),
      };

      dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  };

  const updateProduct = async (product: Product) => {
    try {
      const { error } = await supabase
        .from('products')
        .update({
          name: product.name,
          sku: product.sku,
          category: product.category,
          texture: product.texture,
          length: product.length,
          price: product.price,
          description: product.description,
          image: product.image,
          is_active: product.isActive,
        })
        .eq('id', product.id);

      if (error) throw error;

      dispatch({ type: 'UPDATE_PRODUCT', payload: product });
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;

      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  };

  const updateStock = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_STOCK', payload: { productId, quantity } });
  };

  const addOrder = (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newOrder: Order = {
      ...order,
      id: `ORD-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    dispatch({ type: 'ADD_ORDER', payload: order });
    return newOrder;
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

  const refreshProducts = async () => {
    await loadProducts();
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
      refreshProducts,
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
