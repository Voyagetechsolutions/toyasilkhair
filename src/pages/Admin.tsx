import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  Package, 
  ShoppingCart, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { useInventory, Product } from '@/contexts/InventoryContext';
import WhatsAppOrderIntegration from '@/components/WhatsAppOrderIntegration';
import InvoiceGenerator from '@/components/InvoiceGenerator';
import ProductEditModal from '@/components/ProductEditModal';
import DeleteConfirmDialog from '@/components/DeleteConfirmDialog';

const Admin = () => {
  const { state, addProduct, updateProduct, deleteProduct } = useInventory();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Handler functions
  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsEditModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsEditModalOpen(true);
  };

  const handleDeleteProduct = (product: Product) => {
    setDeletingProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> | Product) => {
    if (editingProduct) {
      // Update existing product
      updateProduct(productData as Product);
    } else {
      // Add new product
      addProduct(productData as Omit<Product, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsEditModalOpen(false);
    setEditingProduct(null);
  };

  const handleConfirmDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id);
      setIsDeleteDialogOpen(false);
      setDeletingProduct(null);
    }
  };

  const todaysSales = state.orders
    .filter(order => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return order.createdAt >= today && order.paymentStatus === 'paid';
    })
    .reduce((sum, order) => sum + order.total, 0);

  const totalOrders = state.orders.length;
  const pendingOrders = state.orders.filter(o => o.status === 'pending').length;
  const lowStockProducts = state.products.filter(p => p.stock <= 5 && p.isActive);


  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${todaysSales.toFixed(2)}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{state.products.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalOrders}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{lowStockProducts.length}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="products" className="space-y-4">
          <TabsList>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="whatsapp">WhatsApp Orders</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Product Inventory</CardTitle>
                <Button onClick={handleAddProduct}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Product
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {state.products.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">No products found. Add your first product!</p>
                    </div>
                  ) : (
                    state.products.map(product => (
                      <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-16 h-16 object-cover rounded-lg border"
                            onError={(e) => {
                              e.currentTarget.src = '/placeholder-image.jpg';
                            }}
                          />
                          <div>
                            <h3 className="font-semibold text-lg">{product.name}</h3>
                            <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm font-medium">${product.price}</span>
                              <span className="text-xs text-muted-foreground">•</span>
                              <span className="text-sm">Stock: {product.stock}</span>
                              <span className="text-xs text-muted-foreground">•</span>
                              <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                                {product.category}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={product.stock > 10 ? 'default' : product.stock > 0 ? 'secondary' : 'destructive'}>
                            {product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                          </Badge>
                          <Badge variant={product.isActive ? 'default' : 'secondary'}>
                            {product.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleEditProduct(product)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleDeleteProduct(product)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {state.orders.slice(-10).reverse().map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded">
                      <div>
                        <h3 className="font-semibold">{order.id}</h3>
                        <p className="text-sm text-muted-foreground">
                          {order.customerInfo.firstName} {order.customerInfo.lastName}
                        </p>
                        <p className="text-sm">{order.createdAt.toLocaleDateString()}</p>
                        <Badge variant="outline" className="text-xs">
                          {order.orderType.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${order.total.toFixed(2)}</p>
                        <Badge variant={order.status === 'completed' ? 'default' : 'secondary'}>
                          {order.status}
                        </Badge>
                        <div className="mt-2">
                          <Button size="sm" variant="outline">
                            Generate Invoice
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="whatsapp" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>WhatsApp Order Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <WhatsAppOrderIntegration />
                  
                  <div className="mt-6">
                    <h3 className="font-semibold mb-4">WhatsApp Orders</h3>
                    <div className="space-y-4">
                      {state.orders
                        .filter(order => order.orderType === 'whatsapp')
                        .slice(-5)
                        .reverse()
                        .map(order => (
                          <div key={order.id} className="flex items-center justify-between p-4 border rounded">
                            <div>
                              <h4 className="font-semibold">{order.id}</h4>
                              <p className="text-sm text-muted-foreground">
                                {order.customerInfo.firstName} {order.customerInfo.lastName}
                              </p>
                              <p className="text-sm">{order.customerInfo.phone}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">${order.total.toFixed(2)}</p>
                              <Badge variant="secondary">WhatsApp</Badge>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sales by Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['cash', 'card', 'ecocash', 'innbucks'].map(method => {
                      const total = state.orders
                        .filter(o => o.paymentMethod === method && o.paymentStatus === 'paid')
                        .reduce((sum, o) => sum + o.total, 0);
                      return (
                        <div key={method} className="flex justify-between">
                          <span className="capitalize">{method}:</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Low Stock Alert</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {lowStockProducts.map(product => (
                      <div key={product.id} className="flex justify-between items-center">
                        <span>{product.name}</span>
                        <Badge variant="destructive">{product.stock} left</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Product Edit Modal */}
        <ProductEditModal
          product={editingProduct}
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />

        {/* Delete Confirmation Dialog */}
        <DeleteConfirmDialog
          product={deletingProduct}
          isOpen={isDeleteDialogOpen}
          onClose={() => {
            setIsDeleteDialogOpen(false);
            setDeletingProduct(null);
          }}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  );
};

export default Admin;
