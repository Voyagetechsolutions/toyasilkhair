import { Order } from '@/contexts/InventoryContext';

interface InvoiceGeneratorProps {
  order: Order;
  onClose: () => void;
}

const InvoiceGenerator = ({ order, onClose }: InvoiceGeneratorProps) => {
  const generateInvoice = () => {
    const invoiceWindow = window.open('', '_blank');
    if (!invoiceWindow) return;

    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice - ${order.id}</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
            .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 20px; }
            .company-info { flex: 1; }
            .invoice-info { text-align: right; }
            .customer-info { margin: 20px 0; padding: 15px; background-color: #f5f5f5; }
            .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .items-table th, .items-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            .items-table th { background-color: #f2f2f2; font-weight: bold; }
            .totals { margin-top: 20px; text-align: right; }
            .totals table { margin-left: auto; }
            .totals td { padding: 5px 15px; }
            .total-row { font-weight: bold; font-size: 18px; border-top: 2px solid #000; }
            .payment-info { margin: 20px 0; padding: 15px; background-color: #e8f4fd; }
            .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
            .logo { font-size: 24px; font-weight: bold; color: #d4af37; }
            @media print { body { margin: 0; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="company-info">
              <div class="logo">SILKY HAVEN HAIR</div>
              <p>Premium Luxury Wigs<br>
              Bulawayo, Zimbabwe<br>
              Tel: +263 77 456 2951<br>
              Email: info@silkyhavenhair.com</p>
            </div>
            <div class="invoice-info">
              <h2>INVOICE</h2>
              <p><strong>Invoice #:</strong> ${order.id}<br>
              <strong>Date:</strong> ${order.createdAt.toLocaleDateString()}<br>
              <strong>Due Date:</strong> ${new Date(order.createdAt.getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
            </div>
          </div>

          <div class="customer-info">
            <h3>Bill To:</h3>
            <p><strong>${order.customerInfo.firstName} ${order.customerInfo.lastName}</strong><br>
            ${order.customerInfo.phone}<br>
            ${order.customerInfo.email || ''}<br>
            ${order.customerInfo.address || ''}<br>
            ${order.customerInfo.city || ''} ${order.customerInfo.postalCode || ''}</p>
          </div>

          <table class="items-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.texture}, ${item.length}</td>
                  <td>${item.quantity}</td>
                  <td>$${item.price.toFixed(2)}</td>
                  <td>$${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="totals">
            <table>
              <tr>
                <td>Subtotal:</td>
                <td>$${order.subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td>VAT (15%):</td>
                <td>$${order.tax.toFixed(2)}</td>
              </tr>
              ${order.deliveryFee ? `
                <tr>
                  <td>Delivery Fee:</td>
                  <td>$${order.deliveryFee.toFixed(2)}</td>
                </tr>
              ` : ''}
              ${order.discount > 0 ? `
                <tr>
                  <td>Discount:</td>
                  <td>-$${order.discount.toFixed(2)}</td>
                </tr>
              ` : ''}
              <tr class="total-row">
                <td>Total:</td>
                <td>$${order.total.toFixed(2)}</td>
              </tr>
            </table>
          </div>

          <div class="payment-info">
            <h3>Payment Information</h3>
            <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}<br>
            <strong>Payment Status:</strong> ${order.paymentStatus.toUpperCase()}<br>
            <strong>Order Type:</strong> ${order.orderType.toUpperCase()}<br>
            <strong>Fulfillment:</strong> ${order.fulfillmentType.toUpperCase()}</p>
            ${order.notes ? `<p><strong>Notes:</strong> ${order.notes}</p>` : ''}
          </div>

          <div class="footer">
            <p>Thank you for your business!<br>
            For questions about this invoice, please contact us at +263 77 456 2951<br>
            Visit us online at www.silkyhavenhair.com</p>
          </div>

          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `;

    invoiceWindow.document.write(invoiceHTML);
    invoiceWindow.document.close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
        <h2 className="text-xl font-bold mb-4">Generate Invoice</h2>
        <p className="mb-4">Generate and print invoice for order {order.id}?</p>
        <div className="flex gap-4">
          <button
            onClick={generateInvoice}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Generate Invoice
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceGenerator;
