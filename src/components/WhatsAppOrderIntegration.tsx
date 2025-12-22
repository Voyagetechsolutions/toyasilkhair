import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, Plus, ShoppingCart } from 'lucide-react';
import { useInventory } from '@/contexts/InventoryContext';
import { useCart } from '@/contexts/CartContext';

const WhatsAppOrderIntegration = () => {
  const { state: inventory, addOrder, getProductById } = useInventory();
  const { addItem } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [orderData, setOrderData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    orderText: '',
    selectedProducts: [] as Array<{productId: string, quantity: number}>,
  });

  const parseWhatsAppOrder = (text: string) => {
    // Simple parsing logic - can be enhanced
    const lines = text.toLowerCase().split('\n');
    const products: Array<{productId: string, quantity: number}> = [];
    
    inventory.products.forEach(product => {
      lines.forEach(line => {
        if (line.includes(product.name.toLowerCase()) || line.includes(product.sku.toLowerCase())) {
          // Extract quantity (look for numbers)
          const quantityMatch = line.match(/(\d+)/);
          const quantity = quantityMatch ? parseInt(quantityMatch[1]) : 1;
          products.push({ productId: product.id, quantity });
        }
      });
    });
    
    return products;
  };

  const handleParseOrder = () => {
    const parsedProducts = parseWhatsAppOrder(orderData.orderText);
    setOrderData({ ...orderData, selectedProducts: parsedProducts });
  };

  const handleAddToCart = () => {
    orderData.selectedProducts.forEach(({ productId, quantity }) => {
      const product = getProductById(productId);
      if (product) {
        for (let i = 0; i < quantity; i++) {
          addItem({
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            texture: product.texture,
            length: product.length,
          });
        }
      }
    });
    setIsOpen(false);
    setOrderData({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      orderText: '',
      selectedProducts: [],
    });
  };

  const handleCreateOrder = () => {
    const orderItems = orderData.selectedProducts.map(({ productId, quantity }) => {
      const product = getProductById(productId);
      return {
        productId,
        name: product?.name || '',
        price: product?.price || 0,
        quantity,
        image: product?.image || '',
        texture: product?.texture || '',
        length: product?.length || '',
      };
    });

    const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.15;
    const total = subtotal + tax;

    const order = {
      items: orderItems,
      total,
      subtotal,
      tax,
      discount: 0,
      customerInfo: {
        firstName: orderData.customerName.split(' ')[0] || 'WhatsApp',
        lastName: orderData.customerName.split(' ').slice(1).join(' ') || 'Customer',
        phone: orderData.customerPhone,
        email: orderData.customerEmail,
      },
      orderType: 'whatsapp' as const,
      fulfillmentType: 'pickup' as const,
      status: 'pending' as const,
      paymentStatus: 'pending' as const,
      paymentMethod: 'ecocash' as any,
      notes: `WhatsApp Order - Payment to be arranged separately: ${orderData.orderText.substring(0, 100)}...`,
    };

    addOrder(order);
    setIsOpen(false);
    setOrderData({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      orderText: '',
      selectedProducts: [],
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4" />
          Process WhatsApp Order
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Process WhatsApp Order</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customerName">Customer Name</Label>
              <Input
                id="customerName"
                value={orderData.customerName}
                onChange={(e) => setOrderData({...orderData, customerName: e.target.value})}
                placeholder="Customer Name"
              />
            </div>
            <div>
              <Label htmlFor="customerPhone">Phone Number</Label>
              <Input
                id="customerPhone"
                value={orderData.customerPhone}
                onChange={(e) => setOrderData({...orderData, customerPhone: e.target.value})}
                placeholder="+263 77 456 2951"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="customerEmail">Email (Optional)</Label>
            <Input
              id="customerEmail"
              value={orderData.customerEmail}
              onChange={(e) => setOrderData({...orderData, customerEmail: e.target.value})}
              placeholder="customer@email.com"
            />
          </div>
          
          <div>
            <Label htmlFor="orderText">WhatsApp Message</Label>
            <Textarea
              id="orderText"
              value={orderData.orderText}
              onChange={(e) => setOrderData({...orderData, orderText: e.target.value})}
              placeholder="Paste the WhatsApp message here..."
              rows={4}
            />
          </div>
          
          <Button onClick={handleParseOrder} className="w-full">
            Parse Order from Message
          </Button>
          
          {orderData.selectedProducts.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Detected Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {orderData.selectedProducts.map(({ productId, quantity }, index) => {
                    const product = getProductById(productId);
                    return (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div className="flex items-center gap-2">
                          <img 
                            src={product?.image} 
                            alt={product?.name} 
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium">{product?.name}</p>
                            <p className="text-sm text-muted-foreground">${product?.price}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            value={quantity}
                            onChange={(e) => {
                              const newProducts = [...orderData.selectedProducts];
                              newProducts[index].quantity = parseInt(e.target.value) || 1;
                              setOrderData({...orderData, selectedProducts: newProducts});
                            }}
                            className="w-16"
                            min="1"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const newProducts = orderData.selectedProducts.filter((_, i) => i !== index);
                              setOrderData({...orderData, selectedProducts: newProducts});
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button onClick={handleAddToCart} className="flex-1">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button onClick={handleCreateOrder} variant="outline" className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          
          <div className="mt-4">
            <Label>Manual Product Selection</Label>
            <Select onValueChange={(productId) => {
              const existing = orderData.selectedProducts.find(p => p.productId === productId);
              if (!existing) {
                setOrderData({
                  ...orderData,
                  selectedProducts: [...orderData.selectedProducts, { productId, quantity: 1 }]
                });
              }
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Add product manually" />
              </SelectTrigger>
              <SelectContent>
                {inventory.products.filter(p => p.isActive).map(product => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} - ${product.price}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WhatsAppOrderIntegration;
