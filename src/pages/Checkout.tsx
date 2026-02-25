import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowLeft, MessageCircle, ShoppingBag } from 'lucide-react';

const Checkout = () => {
  const { state, clearCart } = useCart();
  const navigate = useNavigate();

  const handleWhatsAppOrder = () => {
    // Create order message with product details
    const orderDetails = state.items.map(item =>
      `• ${item.name}\n  Texture: ${item.texture}\n  Length: ${item.length}\n  Quantity: ${item.quantity}\n  Price: $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n\n');

    const total = state.total.toFixed(2);

    const message = `Hello! I would like to order the following items from ToyaSilk hair:\n\n${orderDetails}\n\n*Total: $${total}*\n\nPlease confirm availability and provide payment details.`;

    const whatsappUrl = `https://wa.me/263774562951?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Clear cart after sending to WhatsApp
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 1000);
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-16">
          <div className="text-center">
            <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h1 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h1>
            <p className="text-muted-foreground mb-8">Browse our catalog and add items to your cart.</p>
            <Button onClick={() => navigate('/shop')} variant="gold">
              Browse Catalog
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
        <div className="max-w-2xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <h1 className="text-3xl font-serif font-bold mb-2">Complete Your Order</h1>
          <p className="text-muted-foreground mb-8">
            Review your items and place your order via WhatsApp
          </p>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {state.items.map((item) => (
                  <div key={item.id} className="flex items-start space-x-4 pb-4 border-b last:border-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">{item.name}</h4>
                      <div className="flex gap-2 mb-2">
                        <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                          {item.texture}
                        </span>
                        <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                          {item.length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                        <p className="font-semibold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}

                <Separator className="my-4" />

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total:</span>
                    <span className="text-primary">${state.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <MessageCircle className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2 text-green-900 dark:text-green-100">
                    Order via WhatsApp
                  </h3>
                  <p className="text-sm text-green-800 dark:text-green-200 mb-4">
                    When you click the button below, you'll be redirected to WhatsApp with your order details pre-filled.
                    Our team will confirm availability, provide payment instructions, and arrange delivery or pickup.
                  </p>
                  <ul className="text-sm text-green-800 dark:text-green-200 space-y-1 list-disc list-inside">
                    <li>Instant confirmation</li>
                    <li>Direct communication with our team</li>
                    <li>Flexible payment options</li>
                    <li>Fast delivery in Bulawayo</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button
            onClick={handleWhatsAppOrder}
            className="w-full"
            variant="whatsapp"
            size="lg"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            Complete Order on WhatsApp
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-4">
            By placing an order, you agree to our terms and conditions
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
