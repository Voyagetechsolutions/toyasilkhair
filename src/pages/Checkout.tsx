import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/contexts/CartContext';
import { useInventory } from '@/contexts/InventoryContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InvoiceGenerator from '@/components/InvoiceGenerator';
import { ArrowLeft, CreditCard, Smartphone, Truck, Store } from 'lucide-react';

const Checkout = () => {
  const { state, clearCart } = useCart();
  const { addOrder } = useInventory();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('ecocash');
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [showInvoice, setShowInvoice] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateOrderTotal = () => {
    const subtotal = state.total;
    const tax = subtotal * 0.15; // 15% VAT
    const deliveryFee = fulfillmentType === 'delivery' ? 15 : 0;
    return {
      subtotal,
      tax,
      deliveryFee,
      total: subtotal + tax + deliveryFee,
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { subtotal, tax, deliveryFee, total } = calculateOrderTotal();
    
    const orderItems = state.items.map(item => ({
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
      deliveryFee: fulfillmentType === 'delivery' ? deliveryFee : undefined,
      customerInfo: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
      },
      orderType: 'online' as const,
      fulfillmentType,
      status: 'pending' as const,
      paymentStatus: 'pending' as const,
      paymentMethod: paymentMethod as any,
      notes: `Online order - ${fulfillmentType === 'delivery' ? 'Delivery requested' : 'Store pickup'}`,
    };

    // Add order to inventory system
    const newOrder = addOrder(order);
    setCompletedOrder(newOrder);
    
    // Create WhatsApp message with order details
    const orderDetails = state.items.map(item => 
      `${item.name} (${item.texture}, ${item.length}) - Qty: ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    const orderId = 'ORD-' + Date.now();
    const message = `New Online Order: ${orderId}
    
Customer Details:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.address}, ${formData.city} ${formData.postalCode}

Fulfillment: ${fulfillmentType === 'delivery' ? 'DELIVERY' : 'STORE PICKUP'}
Payment Method: ${paymentMethod === 'ecocash' ? 'EcoCash' : 'Innbucks'}

Order Items:
${orderDetails}

Subtotal: $${subtotal.toFixed(2)}
VAT (15%): $${tax.toFixed(2)}
${deliveryFee > 0 ? `Delivery Fee: $${deliveryFee.toFixed(2)}\n` : ''}
Total: $${total.toFixed(2)}

Please confirm this order. Payment will be arranged separately - this is just to place the order.`;

    const whatsappUrl = `https://wa.me/263774562951?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Show invoice option
    setShowInvoice(true);
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-16">
          <div className="text-center">
            <h1 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h1>
            <p className="text-muted-foreground mb-8">Add some items to your cart before checkout.</p>
            <Button onClick={() => navigate('/shop')} variant="gold">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          
          <h1 className="text-3xl font-serif font-bold mb-8">Checkout</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Fulfillment Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={fulfillmentType} onValueChange={(value: 'pickup' | 'delivery') => setFulfillmentType(value)}>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50" onClick={() => setFulfillmentType('pickup')}>
                        <RadioGroupItem value="pickup" id="pickup" />
                        <div className="flex items-center gap-3 flex-1">
                          <Store className="h-6 w-6 text-primary" />
                          <div>
                            <Label htmlFor="pickup" className="text-base font-medium cursor-pointer">Store Pickup</Label>
                            <p className="text-sm text-muted-foreground">Pick up your order at our store in Bulawayo</p>
                            <p className="text-sm font-semibold text-green-600">FREE</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50" onClick={() => setFulfillmentType('delivery')}>
                        <RadioGroupItem value="delivery" id="delivery" />
                        <div className="flex items-center gap-3 flex-1">
                          <Truck className="h-6 w-6 text-primary" />
                          <div>
                            <Label htmlFor="delivery" className="text-base font-medium cursor-pointer">Home Delivery</Label>
                            <p className="text-sm text-muted-foreground">We'll deliver to your address within Bulawayo</p>
                            <p className="text-sm font-semibold text-primary">$15.00</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </RadioGroup>
                  
                  {fulfillmentType === 'delivery' && (
                    <div className="mt-4 space-y-4 p-4 bg-secondary/30 rounded-lg">
                      <h4 className="font-medium">Delivery Address</h4>
                      <div>
                        <Label htmlFor="address">Street Address</Label>
                        <Input
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Enter your delivery address"
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            placeholder="Bulawayo"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="postalCode">Postal Code</Label>
                          <Input
                            id="postalCode"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            placeholder="Optional"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value="ecocash" id="ecocash" />
                        <Label htmlFor="ecocash" className="flex items-center cursor-pointer">
                          <Smartphone className="h-4 w-4 mr-2 text-green-600" />
                          EcoCash
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value="innbucks" id="innbucks" />
                        <Label htmlFor="innbucks" className="flex items-center cursor-pointer">
                          <CreditCard className="h-4 w-4 mr-2 text-blue-600" />
                          Innbucks
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                  
                  <form onSubmit={handleSubmit}>
                    <Button type="submit" className="w-full mt-6" variant="gold" size="lg">
                      Place Order via WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <Link to={`/product/${item.id}`} className="hover:text-primary">
                          <h4 className="font-medium text-sm hover:underline">{item.name}</h4>
                        </Link>
                        <div className="flex gap-1 mt-1">
                          <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                            {item.texture}
                          </span>
                          <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                            {item.length}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                  
                  <Separator />
                  
                  {(() => {
                    const { subtotal, tax, deliveryFee, total } = calculateOrderTotal();
                    return (
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>VAT (15%):</span>
                          <span>${tax.toFixed(2)}</span>
                        </div>
                        {deliveryFee > 0 && (
                          <div className="flex justify-between">
                            <span>Delivery Fee:</span>
                            <span>${deliveryFee.toFixed(2)}</span>
                          </div>
                        )}
                        <Separator />
                        <div className="flex justify-between items-center text-lg font-semibold">
                          <span>Total:</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
