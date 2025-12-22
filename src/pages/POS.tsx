import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingCart, 
  CreditCard, 
  Banknote, 
  Smartphone,
  Printer,
  User,
  Package
} from 'lucide-react';
import { useInventory } from '@/contexts/InventoryContext';
import { useCart } from '@/contexts/CartContext';

const POS = () => {
  const { state: inventory, addOrder, getProductById } = useInventory();
  const { state: cart, addItem, removeItem, updateQuantity, clearCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'ecocash' | 'innbucks'>('cash');
  const [cashReceived, setCashReceived] = useState<number>(0);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const filteredProducts = inventory.products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory && product.isActive && product.stock > 0;
  });

  const categories = [...new Set(inventory.products.map(p => p.category))];

  const handleAddToCart = (productId: string) => {
    const product = getProductById(productId);
    if (product && product.stock > 0) {
      addItem({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        texture: product.texture,
        length: product.length,
      });
    }
  };

  const calculateTotal = () => {
    const subtotal = cart.total;
    const tax = subtotal * 0.15; // 15% VAT
    return {
      subtotal,
      tax,
      total: subtotal + tax,
    };
  };

  const handleCheckout = async () => {
    const { subtotal, tax, total } = calculateTotal();
    
    const orderItems = cart.items.map(item => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      texture: item.texture,
      length: item.length,
    }));

    const order = {
      items: orderItems,
      total,
      subtotal,
      tax,
      discount: 0,
      customerInfo: {
        firstName: customerInfo.firstName || 'Walk-in',
        lastName: customerInfo.lastName || 'Customer',
        phone: customerInfo.phone || '',
        email: customerInfo.email,
      },
      orderType: 'pos' as const,
      fulfillmentType: 'pickup' as const,
      status: 'completed' as const,
      paymentStatus: 'paid' as const,
      paymentMethod,
      notes: `POS Sale - ${paymentMethod === 'cash' ? `Cash: $${cashReceived}, Change: $${(cashReceived - total).toFixed(2)}` : paymentMethod.toUpperCase()}`,
    };

    addOrder(order);
    clearCart();
    setCustomerInfo({ firstName: '', lastName: '', phone: '', email: '' });
    setCashReceived(0);
    setIsCheckoutOpen(false);
    
    // Print receipt
    printReceipt(order);
  };

  const printReceipt = (order: any) => {
    const receiptWindow = window.open('', '_blank');
    if (!receiptWindow) return;

    const receiptHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Receipt - ${order.id}</title>
          <style>
            body { font-family: 'Courier New', monospace; width: 300px; margin: 0; padding: 20px; }
            .header { text-align: center; margin-bottom: 20px; }
            .line { border-bottom: 1px dashed #000; margin: 10px 0; }
            .item { display: flex; justify-content: space-between; margin: 5px 0; }
            .total { font-weight: bold; font-size: 14px; }
            .center { text-align: center; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>SILKY HAVEN HAIR</h2>
            <p>Bulawayo, Zimbabwe</p>
            <p>Tel: +263 77 456 2951</p>
          </div>
          
          <div class="line"></div>
          
          <p><strong>Receipt #:</strong> ${order.id}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>Customer:</strong> ${order.customerInfo.firstName} ${order.customerInfo.lastName}</p>
          <p><strong>Phone:</strong> ${order.customerInfo.phone}</p>
          
          <div class="line"></div>
          
          ${order.items.map((item: any) => `
            <div class="item">
              <span>${item.name} x${item.quantity}</span>
              <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div style="font-size: 12px; color: #666; margin-left: 10px;">
              ${item.texture}, ${item.length}
            </div>
          `).join('')}
          
          <div class="line"></div>
          
          <div class="item">
            <span>Subtotal:</span>
            <span>$${order.subtotal.toFixed(2)}</span>
          </div>
          <div class="item">
            <span>VAT (15%):</span>
            <span>$${order.tax.toFixed(2)}</span>
          </div>
          <div class="item total">
            <span>TOTAL:</span>
            <span>$${order.total.toFixed(2)}</span>
          </div>
          
          <div class="line"></div>
          
          <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</p>
          ${order.paymentMethod === 'cash' ? `
            <p><strong>Cash Received:</strong> $${cashReceived.toFixed(2)}</p>
            <p><strong>Change:</strong> $${(cashReceived - order.total).toFixed(2)}</p>
          ` : ''}
          
          <div class="line"></div>
          
          <p class="center">Thank you for your purchase!</p>
          <p class="center">Visit us at silkyhavenhair.com</p>
          
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 1000);
            }
          </script>
        </body>
      </html>
    `;

    receiptWindow.document.write(receiptHTML);
    receiptWindow.document.close();
  };

  const { subtotal, tax, total } = calculateTotal();
  const change = paymentMethod === 'cash' ? Math.max(0, cashReceived - total) : 0;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Point of Sale</h1>
          <Badge variant="outline" className="text-lg px-4 py-2">
            Today's Sales: ${inventory.orders
              .filter(order => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return order.createdAt >= today && order.paymentStatus === 'paid';
              })
              .reduce((sum, order) => sum + order.total, 0)
              .toFixed(2)}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Products Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Products
                </CardTitle>
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search products or SKU..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                  {filteredProducts.map(product => (
                    <Card key={product.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-32 object-cover rounded mb-2"
                        />
                        <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground mb-2">
                          {product.texture} • {product.length}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-primary">${product.price}</span>
                          <Badge variant={product.stock > 10 ? 'default' : 'destructive'}>
                            Stock: {product.stock}
                          </Badge>
                        </div>
                        <Button
                          onClick={() => handleAddToCart(product.id)}
                          className="w-full mt-2"
                          size="sm"
                          disabled={product.stock === 0}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cart Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Cart ({cart.itemCount})
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => clearCart()}
                    disabled={cart.items.length === 0}
                  >
                    Clear
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-64 overflow-y-auto mb-4">
                  {cart.items.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Cart is empty
                    </p>
                  ) : (
                    cart.items.map(item => (
                      <div key={item.id} className="flex items-center gap-2 p-2 border rounded">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm truncate">{item.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            ${item.price} each
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT (15%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
                  <DialogTrigger asChild>
                    <Button
                      className="w-full mt-4"
                      size="lg"
                      disabled={cart.items.length === 0}
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Checkout
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Complete Sale</DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="payment" className="w-full">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="customer">Customer</TabsTrigger>
                        <TabsTrigger value="payment">Payment</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="customer" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            placeholder="First Name"
                            value={customerInfo.firstName}
                            onChange={(e) => setCustomerInfo({...customerInfo, firstName: e.target.value})}
                          />
                          <Input
                            placeholder="Last Name"
                            value={customerInfo.lastName}
                            onChange={(e) => setCustomerInfo({...customerInfo, lastName: e.target.value})}
                          />
                        </div>
                        <Input
                          placeholder="Phone Number"
                          value={customerInfo.phone}
                          onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                        />
                        <Input
                          placeholder="Email (optional)"
                          value={customerInfo.email}
                          onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                        />
                      </TabsContent>
                      
                      <TabsContent value="payment" className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            variant={paymentMethod === 'cash' ? 'default' : 'outline'}
                            onClick={() => setPaymentMethod('cash')}
                            className="flex items-center gap-2"
                          >
                            <Banknote className="h-4 w-4" />
                            Cash
                          </Button>
                          <Button
                            variant={paymentMethod === 'card' ? 'default' : 'outline'}
                            onClick={() => setPaymentMethod('card')}
                            className="flex items-center gap-2"
                          >
                            <CreditCard className="h-4 w-4" />
                            Card
                          </Button>
                          <Button
                            variant={paymentMethod === 'ecocash' ? 'default' : 'outline'}
                            onClick={() => setPaymentMethod('ecocash')}
                            className="flex items-center gap-2"
                          >
                            <Smartphone className="h-4 w-4" />
                            EcoCash
                          </Button>
                          <Button
                            variant={paymentMethod === 'innbucks' ? 'default' : 'outline'}
                            onClick={() => setPaymentMethod('innbucks')}
                            className="flex items-center gap-2"
                          >
                            <Smartphone className="h-4 w-4" />
                            Innbucks
                          </Button>
                        </div>

                        {paymentMethod === 'cash' && (
                          <div className="space-y-2">
                            <Input
                              type="number"
                              placeholder="Cash Received"
                              value={cashReceived || ''}
                              onChange={(e) => setCashReceived(Number(e.target.value))}
                            />
                            {cashReceived > 0 && (
                              <div className="p-2 bg-secondary rounded">
                                <div className="flex justify-between">
                                  <span>Total:</span>
                                  <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Cash:</span>
                                  <span>${cashReceived.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-bold">
                                  <span>Change:</span>
                                  <span className={change < 0 ? 'text-destructive' : 'text-green-600'}>
                                    ${change.toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        <Button
                          onClick={handleCheckout}
                          className="w-full"
                          disabled={paymentMethod === 'cash' && (cashReceived < total || cashReceived === 0)}
                        >
                          <Printer className="h-4 w-4 mr-2" />
                          Complete Sale & Print Receipt
                        </Button>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POS;
