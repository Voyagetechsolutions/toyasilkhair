# Design Document: WhatsApp Catalog Checkout

## Overview

This design document specifies the technical implementation for transforming the existing ToyaSilk e-commerce website into a WhatsApp-based catalog system. The system will maintain product browsing and cart functionality while replacing traditional payment processing with WhatsApp redirect for order completion.

### System Context

The current implementation is a React + TypeScript application using:
- **Frontend Framework**: React 18 with Vite
- **UI Components**: Radix UI + shadcn/ui with Tailwind CSS
- **State Management**: React Context API (CartContext, InventoryContext)
- **Routing**: React Router v6
- **Backend**: Supabase (currently used for inventory management)

### Key Design Decisions

1. **WhatsApp API Integration**: Use the WhatsApp Click to Chat API (`wa.me` URL scheme) rather than WhatsApp Business API, as it requires no authentication and works universally across web and mobile platforms.

2. **Cart Persistence**: Leverage browser localStorage to maintain cart state across sessions, ensuring customers don't lose selections during browsing.

3. **Message Format**: Structure WhatsApp messages as human-readable text with product details, avoiding complex formatting that may not render consistently across devices.

4. **Mobile Detection**: Use user agent detection and URL scheme handling to seamlessly open WhatsApp mobile app on mobile devices while opening WhatsApp Web on desktop.

5. **Minimal Code Changes**: Modify existing checkout flow rather than rebuilding, preserving the current cart management and product browsing functionality.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Browser"
        A[Product Catalog Pages] --> B[Cart Context]
        B --> C[Cart Drawer]
        C --> D[Checkout Page]
        D --> E[WhatsApp Message Generator]
        E --> F[WhatsApp Redirect Handler]
    end
    
    subgraph "External Services"
        F --> G[WhatsApp Web/App]
        G --> H[Business WhatsApp: +263774562951]
    end
    
    subgraph "Persistence Layer"
        B --> I[localStorage]
        I --> B
    end
    
    style D fill:#f9f,stroke:#333,stroke-width:2px
    style E fill:#f9f,stroke:#333,stroke-width:2px
    style F fill:#f9f,stroke:#333,stroke-width:2px
```

### Component Interaction Flow

```mermaid
sequenceDiagram
    participant User
    participant ProductPage
    participant CartContext
    participant CheckoutPage
    participant MessageGenerator
    participant WhatsAppAPI
    participant Business

    User->>ProductPage: Browse & Select Products
    ProductPage->>CartContext: addItem()
    CartContext->>localStorage: Persist cart
    User->>CheckoutPage: Navigate to checkout
    CheckoutPage->>User: Display cart summary
    User->>CheckoutPage: Click "Complete via WhatsApp"
    CheckoutPage->>MessageGenerator: Generate message with cart items
    MessageGenerator->>WhatsAppAPI: Redirect with pre-filled message
    WhatsAppAPI->>Business: Open chat with message
    User->>Business: Send message & complete order
```

### Data Flow

1. **Product Selection**: User adds products to cart → CartContext updates → localStorage persists
2. **Cart Management**: User modifies quantities → CartContext recalculates totals → UI updates
3. **Checkout Initiation**: User clicks checkout → Validation checks → Message generation
4. **WhatsApp Redirect**: Message formatted → URL encoded → Browser redirects to WhatsApp
5. **Order Completion**: User sends message → Business receives → Manual order processing

## Components and Interfaces

### Modified Components

#### 1. CheckoutPage Component

**Location**: `src/pages/Checkout.tsx`

**Current Functionality**: Full checkout flow with payment processing, customer information collection, and order creation.

**Required Changes**:
- Remove payment method selection UI (EcoCash, Innbucks radio buttons)
- Remove payment gateway integration logic
- Simplify customer information form (keep name, phone, optional email)
- Replace "Place Order" button with "Complete Order via WhatsApp" button
- Modify form submission to generate WhatsApp message instead of processing payment
- Remove order confirmation page navigation
- Add empty cart validation before allowing checkout

**New Interface**:
```typescript
interface CheckoutFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string; // Optional
  notes?: string; // Optional customer notes
}

interface CheckoutPageProps {
  // No props needed - uses CartContext
}
```

#### 2. WhatsAppMessageGenerator Utility

**Location**: `src/lib/whatsappMessageGenerator.ts` (new file)

**Purpose**: Generate formatted WhatsApp messages from cart data.

**Interface**:
```typescript
interface WhatsAppMessageConfig {
  businessPhone: string; // +263774562951
  businessName: string; // "ToyaSilk hair"
  greeting: string;
  closingMessage: string;
}

interface WhatsAppMessageParams {
  cartItems: CartItem[];
  total: number;
  customerInfo: {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
  };
  notes?: string;
}

function generateWhatsAppMessage(params: WhatsAppMessageParams): string;
function generateWhatsAppURL(message: string, phoneNumber: string): string;
function openWhatsApp(url: string): void;
```

**Message Format**:
```
Hello! I'm interested in purchasing the following items from ToyaSilk hair:

📦 Order Details:
━━━━━━━━━━━━━━━━━━━━
1. [Product Name]
   • Texture: [texture]
   • Length: [length]
   • Quantity: [qty]
   • Price: $[price]
   • Subtotal: $[subtotal]

2. [Product Name]
   ...

━━━━━━━━━━━━━━━━━━━━
💰 Total: $[total]

👤 Customer Information:
Name: [firstName lastName]
Phone: [phone]
Email: [email]

[Optional notes]

Please confirm availability and provide payment instructions. Thank you!
```

#### 3. CartContext Enhancement

**Location**: `src/contexts/CartContext.tsx`

**Current Functionality**: Manages cart state with add, remove, update, and clear operations.

**Required Changes**:
- Add localStorage persistence on every cart operation
- Add cart restoration on context initialization
- Add cart expiration logic (optional - clear after 7 days)
- Add validation method for checkout readiness

**New Methods**:
```typescript
interface CartContextType {
  // Existing methods...
  state: CartState;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  
  // New methods
  persistCart: () => void;
  restoreCart: () => void;
  isCartValid: () => boolean; // Check if cart has items
  getCartAge: () => number; // Days since cart creation
}
```

#### 4. Brand Identity Updates

**Affected Components**:
- `src/components/Navbar.tsx` - Update business name in header
- `src/components/Footer.tsx` - Update business name and branding
- `src/pages/Index.tsx` - Update hero section and page title
- `index.html` - Update page title and meta tags

**Changes Required**:
```typescript
// Constants file: src/lib/constants.ts (new)
export const BRAND_CONFIG = {
  businessName: "ToyaSilk hair",
  whatsappNumber: "+263774562951",
  whatsappNumberDisplay: "+263 77 456 2951",
  tagline: "Premium Quality Hair Extensions",
  location: "Bulawayo, Zimbabwe"
};
```

### New Components

#### 5. WhatsAppCheckoutButton Component

**Location**: `src/components/WhatsAppCheckoutButton.tsx` (new file)

**Purpose**: Reusable button component for WhatsApp checkout with loading states and error handling.

**Interface**:
```typescript
interface WhatsAppCheckoutButtonProps {
  cartItems: CartItem[];
  customerInfo: CheckoutFormData;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  disabled?: boolean;
  className?: string;
}

export function WhatsAppCheckoutButton(props: WhatsAppCheckoutButtonProps): JSX.Element;
```

**Features**:
- Loading state during message generation
- Error handling with user-friendly messages
- Mobile vs desktop detection
- Fallback display of phone number if redirect fails

#### 6. EmptyCartGuard Component

**Location**: `src/components/EmptyCartGuard.tsx` (new file)

**Purpose**: Wrapper component that prevents checkout access when cart is empty.

**Interface**:
```typescript
interface EmptyCartGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function EmptyCartGuard(props: EmptyCartGuardProps): JSX.Element;
```

## Data Models

### Cart Data Model

```typescript
// Existing CartItem interface (no changes needed)
interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  texture: string;
  length: string;
  quantity: number;
}

// Existing CartState interface (no changes needed)
interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// New: localStorage schema
interface PersistedCart {
  items: CartItem[];
  total: number;
  itemCount: number;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}
```

### WhatsApp Message Data Model

```typescript
interface WhatsAppOrderMessage {
  greeting: string;
  orderDetails: {
    items: Array<{
      name: string;
      texture: string;
      length: string;
      quantity: number;
      price: number;
      subtotal: number;
      imageUrl?: string;
    }>;
    total: number;
  };
  customerInfo: {
    name: string;
    phone: string;
    email?: string;
  };
  notes?: string;
  closingMessage: string;
}
```

### Configuration Data Model

```typescript
interface AppConfig {
  brand: {
    name: string;
    tagline: string;
    location: string;
  };
  whatsapp: {
    businessNumber: string;
    businessNumberDisplay: string;
    messageTemplate: {
      greeting: string;
      closing: string;
    };
  };
  cart: {
    persistenceKey: string;
    expirationDays: number;
  };
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property Reflection

After analyzing all acceptance criteria, I identified several areas of redundancy:

1. **Cart Display Properties (2.2, 3.1, 3.2, 3.3)**: Properties about displaying cart items can be consolidated - if the WhatsApp message contains all required product details, it implicitly validates that the cart data is complete.

2. **Navigation Persistence (7.1, 7.2)**: Both test that cart persists during navigation - can be combined into a single property.

3. **Message Content Properties (3.1, 3.2, 3.3, 3.4)**: These can be consolidated into a comprehensive property that validates all required message components.

4. **Brand Identity Display (5.1, 5.2, 5.5)**: Can be combined into a single property about consistent brand display across components.

5. **Message Formatting (6.1, 6.3, 6.4)**: These formatting requirements can be tested together as a single message structure property.

### Property 1: Cart Addition Preserves Items

*For any* product and any cart state, adding the product to the cart should result in that product appearing in the cart items with quantity of at least 1.

**Validates: Requirements 2.1**

### Property 2: Cart Total Calculation Accuracy

*For any* cart state with items, the total should equal the sum of (price × quantity) for all items in the cart.

**Validates: Requirements 2.5**

### Property 3: Cart Quantity Update Reflects Changes

*For any* cart item and any positive quantity value, updating the item's quantity should result in the cart containing that item with the new quantity value.

**Validates: Requirements 2.3**

### Property 4: Cart Item Removal Completeness

*For any* cart item, removing that item should result in the cart no longer containing any item with that ID.

**Validates: Requirements 2.4**

### Property 5: WhatsApp Message Completeness

*For any* non-empty cart and customer information, the generated WhatsApp message should contain: all product names, all product quantities, all product prices, all product image URLs, the total order value, customer name, and customer phone number.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 10.1**

### Property 6: WhatsApp URL Format Validity

*For any* generated WhatsApp message, the resulting URL should match the format `https://wa.me/[phone]?text=[encoded_message]` where phone is the business number without special characters and the message is properly URL-encoded.

**Validates: Requirements 3.5, 3.6**

### Property 7: Message Structure Formatting

*For any* cart with multiple items, the generated WhatsApp message should contain line breaks separating each product, a greeting at the start, and a closing statement at the end.

**Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5**

### Property 8: Cart Persistence Round Trip

*For any* cart state, saving the cart to localStorage and then restoring it should produce an equivalent cart state with the same items, quantities, and total.

**Validates: Requirements 7.3**

### Property 9: Cart Persistence During Navigation

*For any* cart state and any page navigation within the application, the cart contents should remain unchanged after navigation completes.

**Validates: Requirements 7.1, 7.2**

### Property 10: Cart Persistence Until Cleared

*For any* cart state saved to localStorage, the cart data should remain in localStorage until explicitly cleared by the user or the clearCart action is called.

**Validates: Requirements 7.4**

### Property 11: Product Display Completeness

*For any* product in the catalog, the rendered product view should contain the product's image, name, description, and price.

**Validates: Requirements 1.2**

### Property 12: Product Navigation Correctness

*For any* product in the catalog, clicking the product should navigate to a route containing that product's ID.

**Validates: Requirements 1.3**

### Property 13: Brand Identity Consistency

*For any* page in the application, the rendered output should contain "ToyaSilk hair" as the business name in both header and footer components.

**Validates: Requirements 5.1, 5.2, 5.5**

### Property 14: Mobile WhatsApp URL Scheme

*For any* mobile user agent, the WhatsApp redirect URL should use the `whatsapp://` scheme instead of `https://wa.me/` to ensure the mobile app opens.

**Validates: Requirements 8.2**

### Property 15: Error Message Contact Information

*For any* error during checkout or message generation, the displayed error message should contain the business phone number as alternative contact method.

**Validates: Requirements 9.3, 9.4**

### Property 16: Image URL Accessibility

*For any* product image URL included in the WhatsApp message, the URL should be absolute (starting with http:// or https://) and publicly accessible.

**Validates: Requirements 10.2**

### Property 17: Product Catalog Display Completeness

*For any* state of the product catalog, the shop page should display all products that have `isActive: true` in the inventory.

**Validates: Requirements 1.1**

### Property 18: Legacy Payment Route Redirect

*For any* attempt to access removed payment processing routes, the system should redirect to the checkout page with WhatsApp flow.

**Validates: Requirements 4.5**

## Error Handling

### Error Scenarios and Handling Strategy

#### 1. Empty Cart Checkout Attempt

**Scenario**: User attempts to access checkout page with empty cart.

**Handling**:
- Display empty cart message with cart icon
- Show "Continue Shopping" button linking to /shop
- Prevent WhatsApp message generation
- Log event for analytics

**Implementation**:
```typescript
if (cartState.items.length === 0) {
  return <EmptyCartView />;
}
```

#### 2. WhatsApp Redirect Failure

**Scenario**: Browser blocks popup or WhatsApp fails to open.

**Handling**:
- Display error toast with business phone number
- Show manual instructions: "Please contact us at +263 77 456 2951"
- Provide "Copy Phone Number" button
- Log error with user agent details

**Implementation**:
```typescript
try {
  window.open(whatsappUrl, '_blank');
} catch (error) {
  showErrorToast({
    title: "Unable to open WhatsApp",
    description: "Please contact us at +263 77 456 2951",
    action: <CopyPhoneButton />
  });
  logError('whatsapp_redirect_failed', error);
}
```

#### 3. Message Generation Error

**Scenario**: Error during message formatting or URL encoding.

**Handling**:
- Catch error during message generation
- Display user-friendly error message
- Provide fallback: display formatted message for manual copy
- Log error with cart state for debugging

**Implementation**:
```typescript
try {
  const message = generateWhatsAppMessage(params);
  const url = generateWhatsAppURL(message, phoneNumber);
  return url;
} catch (error) {
  logError('message_generation_failed', { error, cartState });
  return {
    error: true,
    fallbackMessage: generateFallbackMessage(params),
    phoneNumber: BRAND_CONFIG.whatsappNumber
  };
}
```

#### 4. localStorage Unavailable

**Scenario**: Browser has localStorage disabled or quota exceeded.

**Handling**:
- Gracefully degrade to session-only cart (in-memory)
- Display warning: "Cart will not persist after closing browser"
- Continue allowing cart operations
- Log warning for monitoring

**Implementation**:
```typescript
function persistCart(cart: CartState) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn('localStorage unavailable, cart will not persist');
    showWarningToast('Cart will not be saved after closing browser');
  }
}
```

#### 5. Invalid Product Data

**Scenario**: Product missing required fields (name, price, image).

**Handling**:
- Use fallback values for missing fields
- Placeholder image for missing images
- "Unknown Product" for missing names
- Price of 0 with warning flag
- Log data quality issue

**Implementation**:
```typescript
function sanitizeProduct(product: Partial<CartItem>): CartItem {
  return {
    id: product.id || generateId(),
    name: product.name || 'Unknown Product',
    image: product.image || '/placeholder.svg',
    price: product.price || 0,
    texture: product.texture || 'Not specified',
    length: product.length || 'Not specified',
    quantity: product.quantity || 1
  };
}
```

#### 6. Network Timeout During Redirect

**Scenario**: Slow network prevents WhatsApp from loading.

**Handling**:
- Show loading state for 3 seconds
- If no response, show fallback instructions
- Provide "Try Again" button
- Display phone number for manual contact

**Implementation**:
```typescript
const [isRedirecting, setIsRedirecting] = useState(false);

function handleWhatsAppRedirect() {
  setIsRedirecting(true);
  
  setTimeout(() => {
    setIsRedirecting(false);
    showFallbackInstructions();
  }, 3000);
  
  window.open(whatsappUrl, '_blank');
}
```

### Error Logging Strategy

All errors should be logged with context for debugging:

```typescript
interface ErrorLog {
  timestamp: string;
  errorType: string;
  errorMessage: string;
  userAgent: string;
  cartState?: CartState;
  customerInfo?: Partial<CheckoutFormData>;
  stackTrace?: string;
}

function logError(type: string, context: any) {
  const errorLog: ErrorLog = {
    timestamp: new Date().toISOString(),
    errorType: type,
    errorMessage: context.error?.message || 'Unknown error',
    userAgent: navigator.userAgent,
    cartState: context.cartState,
    customerInfo: sanitizeCustomerInfo(context.customerInfo),
    stackTrace: context.error?.stack
  };
  
  console.error('[WhatsApp Checkout Error]', errorLog);
  // Could send to error tracking service (Sentry, etc.)
}
```

## Testing Strategy

### Dual Testing Approach

This feature requires both unit tests and property-based tests to ensure comprehensive coverage:

- **Unit Tests**: Validate specific examples, edge cases, UI components, and error conditions
- **Property-Based Tests**: Verify universal properties across randomized inputs

### Property-Based Testing Configuration

**Library Selection**: Use `fast-check` for TypeScript/JavaScript property-based testing.

**Installation**:
```bash
npm install --save-dev fast-check @types/fast-check
```

**Configuration**:
- Minimum 100 iterations per property test
- Each test must reference its design document property
- Tag format: `Feature: whatsapp-catalog-checkout, Property {number}: {property_text}`

### Test Organization

```
src/
  __tests__/
    unit/
      components/
        WhatsAppCheckoutButton.test.tsx
        EmptyCartGuard.test.tsx
        CartDrawer.test.tsx
      lib/
        whatsappMessageGenerator.test.ts
        constants.test.ts
      contexts/
        CartContext.test.tsx
    properties/
      cart.properties.test.ts
      whatsappMessage.properties.test.ts
      persistence.properties.test.ts
      navigation.properties.test.ts
```

### Property-Based Test Examples

#### Example 1: Cart Total Calculation (Property 2)

```typescript
import fc from 'fast-check';
import { describe, it, expect } from 'vitest';

describe('Feature: whatsapp-catalog-checkout, Property 2: Cart Total Calculation Accuracy', () => {
  it('should calculate total as sum of (price × quantity) for all items', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.uuid(),
            name: fc.string(),
            image: fc.webUrl(),
            price: fc.float({ min: 0.01, max: 1000, noNaN: true }),
            texture: fc.string(),
            length: fc.string(),
            quantity: fc.integer({ min: 1, max: 100 })
          }),
          { minLength: 1, maxLength: 20 }
        ),
        (items) => {
          const expectedTotal = items.reduce(
            (sum, item) => sum + (item.price * item.quantity),
            0
          );
          
          const cartState = { items, total: 0, itemCount: 0 };
          const calculatedTotal = calculateCartTotal(cartState);
          
          expect(calculatedTotal).toBeCloseTo(expectedTotal, 2);
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

#### Example 2: WhatsApp Message Completeness (Property 5)

```typescript
describe('Feature: whatsapp-catalog-checkout, Property 5: WhatsApp Message Completeness', () => {
  it('should include all required information in generated message', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.uuid(),
            name: fc.string({ minLength: 1 }),
            image: fc.webUrl(),
            price: fc.float({ min: 0.01, max: 1000 }),
            texture: fc.string({ minLength: 1 }),
            length: fc.string({ minLength: 1 }),
            quantity: fc.integer({ min: 1, max: 10 })
          }),
          { minLength: 1, maxLength: 10 }
        ),
        fc.record({
          firstName: fc.string({ minLength: 1 }),
          lastName: fc.string({ minLength: 1 }),
          phone: fc.string({ minLength: 10 })
        }),
        (cartItems, customerInfo) => {
          const message = generateWhatsAppMessage({ cartItems, customerInfo });
          
          // Check all product names are present
          cartItems.forEach(item => {
            expect(message).toContain(item.name);
            expect(message).toContain(item.quantity.toString());
            expect(message).toContain(item.price.toString());
            expect(message).toContain(item.image);
          });
          
          // Check customer info is present
          expect(message).toContain(customerInfo.firstName);
          expect(message).toContain(customerInfo.lastName);
          expect(message).toContain(customerInfo.phone);
          
          // Check total is present
          const total = cartItems.reduce((sum, item) => 
            sum + (item.price * item.quantity), 0
          );
          expect(message).toContain(total.toFixed(2));
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

#### Example 3: Cart Persistence Round Trip (Property 8)

```typescript
describe('Feature: whatsapp-catalog-checkout, Property 8: Cart Persistence Round Trip', () => {
  it('should restore cart to equivalent state after save/load cycle', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.uuid(),
            name: fc.string(),
            image: fc.webUrl(),
            price: fc.float({ min: 0.01, max: 1000 }),
            texture: fc.string(),
            length: fc.string(),
            quantity: fc.integer({ min: 1, max: 100 })
          }),
          { maxLength: 20 }
        ),
        (items) => {
          const originalCart: CartState = {
            items,
            total: items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            itemCount: items.reduce((sum, item) => sum + item.quantity, 0)
          };
          
          // Save to localStorage
          saveCartToLocalStorage(originalCart);
          
          // Load from localStorage
          const restoredCart = loadCartFromLocalStorage();
          
          // Verify equivalence
          expect(restoredCart.items).toEqual(originalCart.items);
          expect(restoredCart.total).toBeCloseTo(originalCart.total, 2);
          expect(restoredCart.itemCount).toBe(originalCart.itemCount);
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Unit Test Coverage

#### Component Tests

1. **WhatsAppCheckoutButton**
   - Renders with correct text
   - Shows loading state during redirect
   - Displays error message on failure
   - Calls onSuccess callback after redirect
   - Disabled state prevents clicks

2. **EmptyCartGuard**
   - Renders children when cart has items
   - Renders fallback when cart is empty
   - Updates when cart state changes

3. **CartDrawer**
   - Displays all cart items
   - Updates quantities correctly
   - Removes items on delete
   - Shows correct total
   - Auto-opens when items added

#### Utility Function Tests

1. **generateWhatsAppMessage**
   - Formats message with all required fields
   - Handles empty optional fields
   - Escapes special characters
   - Includes line breaks

2. **generateWhatsAppURL**
   - Produces valid wa.me URL
   - URL-encodes message properly
   - Includes correct phone number
   - Handles mobile vs desktop

3. **Cart Persistence Functions**
   - saveCartToLocalStorage stores data
   - loadCartFromLocalStorage retrieves data
   - Handles localStorage unavailable
   - Clears expired carts

#### Edge Case Tests

1. **Empty Cart Checkout** (Requirement 9.2)
   - Attempting checkout with empty cart shows error
   - Checkout button disabled when cart empty
   - Redirects to shop page

2. **Missing Product Images** (Requirement 10.3)
   - Products without images use placeholder
   - Placeholder URL is valid
   - Message generation doesn't fail

3. **localStorage Quota Exceeded**
   - Gracefully handles storage errors
   - Shows warning to user
   - Cart still works in memory

### Integration Tests

1. **Full Checkout Flow**
   - Add products to cart
   - Navigate to checkout
   - Fill customer information
   - Click WhatsApp button
   - Verify message format
   - Verify URL generation

2. **Cart Persistence Flow**
   - Add items to cart
   - Refresh page
   - Verify cart restored
   - Clear cart
   - Verify localStorage cleared

3. **Brand Identity Display**
   - Navigate to all pages
   - Verify "ToyaSilk hair" in header
   - Verify "ToyaSilk hair" in footer
   - Verify page titles

### Test Execution

```bash
# Run all tests
npm test

# Run unit tests only
npm test -- --grep "unit"

# Run property tests only
npm test -- --grep "Property"

# Run with coverage
npm test -- --coverage

# Run in watch mode during development
npm test -- --watch
```

### Coverage Goals

- **Line Coverage**: Minimum 80%
- **Branch Coverage**: Minimum 75%
- **Function Coverage**: Minimum 85%
- **Property Tests**: All 18 properties must have corresponding tests
- **Edge Cases**: All identified edge cases must have unit tests

### Continuous Integration

Property-based tests should run on every commit to catch regressions early. The randomized nature means different inputs are tested each run, increasing confidence over time.

```yaml
# .github/workflows/test.yml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm test -- --coverage
      - run: npm run test:properties -- --numRuns=1000  # More iterations in CI
```


## Implementation Plan

### Phase 1: Core Infrastructure (Priority: High)

#### 1.1 Create Constants and Configuration

**File**: `src/lib/constants.ts`

```typescript
export const BRAND_CONFIG = {
  businessName: "ToyaSilk hair",
  whatsappNumber: "+263774562951",
  whatsappNumberDisplay: "+263 77 456 2951",
  tagline: "Premium Quality Hair Extensions",
  location: "Bulawayo, Zimbabwe"
} as const;

export const CART_CONFIG = {
  persistenceKey: "toyasilk_cart",
  expirationDays: 7
} as const;

export const WHATSAPP_CONFIG = {
  greeting: "Hello! I'm interested in purchasing the following items from ToyaSilk hair:",
  closing: "Please confirm availability and provide payment instructions. Thank you!",
  webUrlScheme: "https://wa.me/",
  mobileUrlScheme: "whatsapp://send?phone="
} as const;
```

#### 1.2 Implement WhatsApp Message Generator

**File**: `src/lib/whatsappMessageGenerator.ts`

```typescript
import { CartItem } from '@/contexts/CartContext';
import { BRAND_CONFIG, WHATSAPP_CONFIG } from './constants';

export interface WhatsAppMessageParams {
  cartItems: CartItem[];
  customerInfo: {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
  };
  notes?: string;
}

export function generateWhatsAppMessage(params: WhatsAppMessageParams): string {
  const { cartItems, customerInfo, notes } = params;
  
  const total = cartItems.reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  );
  
  const itemsList = cartItems.map((item, index) => {
    const subtotal = item.price * item.quantity;
    return `${index + 1}. ${item.name}
   • Texture: ${item.texture}
   • Length: ${item.length}
   • Quantity: ${item.quantity}
   • Price: $${item.price.toFixed(2)}
   • Subtotal: $${subtotal.toFixed(2)}
   • Image: ${item.image}`;
  }).join('\n\n');
  
  const message = `${WHATSAPP_CONFIG.greeting}

📦 Order Details:
━━━━━━━━━━━━━━━━━━━━
${itemsList}

━━━━━━━━━━━━━━━━━━━━
💰 Total: $${total.toFixed(2)}

👤 Customer Information:
Name: ${customerInfo.firstName} ${customerInfo.lastName}
Phone: ${customerInfo.phone}
${customerInfo.email ? `Email: ${customerInfo.email}` : ''}

${notes ? `📝 Notes: ${notes}\n\n` : ''}${WHATSAPP_CONFIG.closing}`;

  return message;
}

export function generateWhatsAppURL(message: string, phoneNumber: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message);
  
  // Detect mobile device
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  
  if (isMobile) {
    return `${WHATSAPP_CONFIG.mobileUrlScheme}${cleanPhone}&text=${encodedMessage}`;
  } else {
    return `${WHATSAPP_CONFIG.webUrlScheme}${cleanPhone}?text=${encodedMessage}`;
  }
}

export function openWhatsApp(url: string): void {
  const newWindow = window.open(url, '_blank');
  
  if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
    throw new Error('Popup blocked or failed to open');
  }
}

export function generateFallbackMessage(params: WhatsAppMessageParams): string {
  // Same as generateWhatsAppMessage but without encoding
  return generateWhatsAppMessage(params);
}
```

#### 1.3 Enhance CartContext with Persistence

**File**: `src/contexts/CartContext.tsx` (modifications)

```typescript
// Add to existing CartContext.tsx

const CART_STORAGE_KEY = 'toyasilk_cart';
const CART_EXPIRATION_DAYS = 7;

interface PersistedCart extends CartState {
  createdAt: string;
  updatedAt: string;
}

// Add persistence functions
function saveCartToLocalStorage(state: CartState): void {
  try {
    const persistedCart: PersistedCart = {
      ...state,
      createdAt: localStorage.getItem(CART_STORAGE_KEY) 
        ? JSON.parse(localStorage.getItem(CART_STORAGE_KEY)!).createdAt 
        : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(persistedCart));
  } catch (error) {
    console.warn('Failed to persist cart:', error);
  }
}

function loadCartFromLocalStorage(): CartState | null {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return null;
    
    const persistedCart: PersistedCart = JSON.parse(stored);
    
    // Check expiration
    const createdDate = new Date(persistedCart.createdAt);
    const daysSinceCreation = (Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24);
    
    if (daysSinceCreation > CART_EXPIRATION_DAYS) {
      localStorage.removeItem(CART_STORAGE_KEY);
      return null;
    }
    
    return {
      items: persistedCart.items,
      total: persistedCart.total,
      itemCount: persistedCart.itemCount
    };
  } catch (error) {
    console.warn('Failed to load cart:', error);
    return null;
  }
}

// Modify CartProvider to use persistence
export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => {
    const loaded = loadCartFromLocalStorage();
    return loaded || initial;
  });

  // Save to localStorage on every state change
  useEffect(() => {
    saveCartToLocalStorage(state);
  }, [state]);

  // ... rest of the provider implementation
};
```

### Phase 2: Component Development (Priority: High)

#### 2.1 Create WhatsAppCheckoutButton Component

**File**: `src/components/WhatsAppCheckoutButton.tsx`

```typescript
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { CartItem } from '@/contexts/CartContext';
import { generateWhatsAppMessage, generateWhatsAppURL, openWhatsApp } from '@/lib/whatsappMessageGenerator';
import { BRAND_CONFIG } from '@/lib/constants';

interface WhatsAppCheckoutButtonProps {
  cartItems: CartItem[];
  customerInfo: {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
  };
  notes?: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  disabled?: boolean;
  className?: string;
}

export function WhatsAppCheckoutButton({
  cartItems,
  customerInfo,
  notes,
  onSuccess,
  onError,
  disabled,
  className
}: WhatsAppCheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleClick = async () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before checkout.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      const message = generateWhatsAppMessage({
        cartItems,
        customerInfo,
        notes
      });

      const url = generateWhatsAppURL(message, BRAND_CONFIG.whatsappNumber);
      
      openWhatsApp(url);
      
      toast({
        title: "Opening WhatsApp",
        description: "Complete your order in WhatsApp chat."
      });

      onSuccess?.();
    } catch (error) {
      console.error('WhatsApp redirect failed:', error);
      
      toast({
        title: "Unable to open WhatsApp",
        description: `Please contact us directly at ${BRAND_CONFIG.whatsappNumberDisplay}`,
        variant: "destructive",
        action: (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard.writeText(BRAND_CONFIG.whatsappNumber);
              toast({ title: "Phone number copied!" });
            }}
          >
            Copy Number
          </Button>
        )
      });

      onError?.(error as Error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleClick}
      disabled={disabled || isLoading || cartItems.length === 0}
      className={className}
      variant="gold"
      size="lg"
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          Opening WhatsApp...
        </>
      ) : (
        <>
          <MessageCircle className="h-4 w-4 mr-2" />
          Complete Order via WhatsApp
        </>
      )}
    </Button>
  );
}
```

#### 2.2 Create EmptyCartGuard Component

**File**: `src/components/EmptyCartGuard.tsx`

```typescript
import { ReactNode } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

interface EmptyCartGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function EmptyCartGuard({ children, fallback }: EmptyCartGuardProps) {
  const { state } = useCart();
  const navigate = useNavigate();

  if (state.items.length === 0) {
    return fallback || (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-serif font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">
          Add some beautiful hair products to your cart before checkout.
        </p>
        <Button onClick={() => navigate('/shop')} variant="gold" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Continue Shopping
        </Button>
      </div>
    );
  }

  return <>{children}</>;
}
```

### Phase 3: Checkout Page Modification (Priority: High)

#### 3.1 Simplify Checkout Page

**File**: `src/pages/Checkout.tsx` (major refactor)

Key changes:
1. Remove payment method selection (EcoCash, Innbucks)
2. Remove payment gateway integration
3. Remove order creation logic (no longer storing orders)
4. Simplify customer information form
5. Replace submit button with WhatsAppCheckoutButton
6. Add EmptyCartGuard wrapper
7. Remove invoice generation
8. Remove fulfillment type selection (not needed for WhatsApp flow)

```typescript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/contexts/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WhatsAppCheckoutButton } from '@/components/WhatsAppCheckoutButton';
import { EmptyCartGuard } from '@/components/EmptyCartGuard';
import { ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const { state, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSuccess = () => {
    // Optionally clear cart after successful WhatsApp redirect
    // clearCart();
    // Or keep cart for user reference
  };

  const isFormValid = formData.firstName && formData.lastName && formData.phone;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-16">
        <EmptyCartGuard>
          <div className="max-w-4xl mx-auto">
            <Button 
              variant="ghost" 
              onClick={() => navigate(-1)}
              className="mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            
            <h1 className="text-3xl font-serif font-bold mb-8">Complete Your Order</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Customer Information Form */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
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
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+263 77 456 2951"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div>
                      <Label htmlFor="notes">Additional Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Any special requests or questions?"
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">How it works:</h3>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Click the button below to open WhatsApp</li>
                      <li>Your order details will be pre-filled</li>
                      <li>Send the message to complete your order</li>
                      <li>We'll confirm availability and payment details</li>
                    </ol>
                  </CardContent>
                </Card>

                <WhatsAppCheckoutButton
                  cartItems={state.items}
                  customerInfo={{
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    phone: formData.phone,
                    email: formData.email
                  }}
                  notes={formData.notes}
                  onSuccess={handleSuccess}
                  disabled={!isFormValid}
                  className="w-full"
                />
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
                          <h4 className="font-medium text-sm">{item.name}</h4>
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
                    
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center text-lg font-semibold">
                        <span>Total:</span>
                        <span>${state.total.toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Final price and payment details will be confirmed via WhatsApp
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </EmptyCartGuard>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
```

### Phase 4: Brand Identity Updates (Priority: Medium)

#### 4.1 Update Navbar Component

**File**: `src/components/Navbar.tsx`

Replace hardcoded business name with:
```typescript
import { BRAND_CONFIG } from '@/lib/constants';

// In the component:
<span className="text-xl font-serif font-bold">{BRAND_CONFIG.businessName}</span>
```

#### 4.2 Update Footer Component

**File**: `src/components/Footer.tsx`

Replace hardcoded business name with:
```typescript
import { BRAND_CONFIG } from '@/lib/constants';

// In the component:
<h3 className="text-lg font-serif font-bold">{BRAND_CONFIG.businessName}</h3>
<p className="text-sm text-muted-foreground">{BRAND_CONFIG.tagline}</p>
<p className="text-sm text-muted-foreground">{BRAND_CONFIG.location}</p>
```

#### 4.3 Update Page Titles

**File**: `index.html`

```html
<title>ToyaSilk hair - Premium Quality Hair Extensions</title>
<meta name="description" content="Browse and purchase premium quality hair extensions from ToyaSilk hair in Bulawayo, Zimbabwe." />
```

### Phase 5: Cleanup and Removal (Priority: Low)

#### 5.1 Remove Unused Components

Files to remove or deprecate:
- `src/components/InvoiceGenerator.tsx` (if only used for online payments)
- Payment processing logic from `src/contexts/InventoryContext.tsx`
- Any Stripe/PayPal integration files

#### 5.2 Remove Unused Dependencies

```bash
# Review and remove if present:
npm uninstall stripe @stripe/stripe-js
npm uninstall paypal-checkout
```

#### 5.3 Update Routes

**File**: `src/App.tsx`

Remove or redirect any payment-specific routes:
```typescript
// Remove routes like:
// /payment-success
// /payment-failed
// /order-confirmation

// Add redirect for legacy routes:
<Route path="/payment/*" element={<Navigate to="/checkout" replace />} />
```

## Migration Strategy

### Pre-Deployment Checklist

1. **Backup Current System**
   - Export all product data
   - Backup database
   - Save current codebase to separate branch

2. **Test in Staging Environment**
   - Deploy to staging URL
   - Test all user flows
   - Verify WhatsApp integration on multiple devices
   - Test cart persistence across sessions

3. **User Communication**
   - Notify existing customers of new checkout process
   - Update any external links or documentation
   - Prepare customer support for questions

4. **Monitoring Setup**
   - Set up error tracking (Sentry, LogRocket, etc.)
   - Monitor WhatsApp redirect success rates
   - Track cart abandonment rates

### Deployment Steps

1. **Deploy Backend Changes** (if any database schema changes)
2. **Deploy Frontend Changes**
   - Build production bundle
   - Deploy to hosting (Vercel, Netlify, etc.)
   - Verify deployment successful

3. **Post-Deployment Verification**
   - Test checkout flow on production
   - Verify WhatsApp messages arrive correctly
   - Test on multiple devices (iOS, Android, Desktop)
   - Verify cart persistence works

4. **Rollback Plan**
   - Keep previous version deployed on separate URL
   - Document rollback procedure
   - Monitor for critical issues in first 24 hours

### Gradual Rollout Option

Consider A/B testing approach:
- 10% of users see new WhatsApp checkout
- 90% see old checkout
- Gradually increase percentage based on success metrics
- Full rollout after 1-2 weeks of monitoring

## Performance Considerations

### Optimization Strategies

1. **localStorage Performance**
   - Debounce cart saves (save max once per 500ms)
   - Use compression for large carts (if needed)
   - Clean up expired carts on app initialization

2. **Message Generation**
   - Memoize message generation for same cart state
   - Pre-generate message on checkout page load
   - Cache URL encoding results

3. **Image Loading**
   - Use lazy loading for product images
   - Optimize image sizes (WebP format)
   - Use CDN for image delivery

4. **Bundle Size**
   - Code-split checkout page
   - Lazy load WhatsApp components
   - Tree-shake unused UI components

### Performance Metrics

Target metrics:
- **Time to Interactive**: < 3 seconds
- **First Contentful Paint**: < 1.5 seconds
- **localStorage Operations**: < 50ms
- **Message Generation**: < 100ms
- **WhatsApp Redirect**: < 500ms

## Security Considerations

### Data Protection

1. **Customer Information**
   - Never store sensitive payment information
   - Clear customer data after WhatsApp redirect (optional)
   - Use HTTPS for all connections
   - Sanitize user inputs before message generation

2. **localStorage Security**
   - Don't store sensitive data in localStorage
   - Validate data when loading from localStorage
   - Handle corrupted localStorage data gracefully

3. **URL Generation**
   - Properly encode all user inputs
   - Validate phone number format
   - Prevent XSS through message content

### Input Validation

```typescript
function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .trim()
    .substring(0, 500); // Limit length
}

function validatePhoneNumber(phone: string): boolean {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
```

## Accessibility Considerations

### WCAG 2.1 Compliance

1. **Keyboard Navigation**
   - All interactive elements accessible via keyboard
   - Logical tab order through checkout form
   - Focus indicators visible

2. **Screen Reader Support**
   - Proper ARIA labels on form fields
   - Error messages announced
   - Loading states communicated

3. **Color Contrast**
   - Minimum 4.5:1 contrast ratio for text
   - Error messages not relying solely on color
   - Focus indicators meet contrast requirements

4. **Mobile Accessibility**
   - Touch targets minimum 44x44px
   - Form fields properly labeled
   - Error messages clearly visible

### Implementation Example

```typescript
<Button
  onClick={handleWhatsAppRedirect}
  aria-label="Complete order via WhatsApp"
  aria-describedby="whatsapp-help-text"
>
  <MessageCircle aria-hidden="true" />
  Complete Order via WhatsApp
</Button>
<p id="whatsapp-help-text" className="sr-only">
  Opens WhatsApp with your order details pre-filled
</p>
```

## Monitoring and Analytics

### Key Metrics to Track

1. **Conversion Metrics**
   - Cart abandonment rate
   - Checkout initiation rate
   - WhatsApp redirect success rate
   - Order completion rate (manual tracking via WhatsApp)

2. **Technical Metrics**
   - WhatsApp redirect failures
   - localStorage errors
   - Message generation errors
   - Page load times

3. **User Behavior**
   - Average cart size
   - Most added products
   - Time spent on checkout page
   - Device types used

### Analytics Implementation

```typescript
// Example using Google Analytics
function trackWhatsAppRedirect(success: boolean, cartValue: number) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'whatsapp_redirect', {
      event_category: 'checkout',
      event_label: success ? 'success' : 'failure',
      value: cartValue
    });
  }
}

function trackCartPersistence(action: 'save' | 'load' | 'clear') {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'cart_persistence', {
      event_category: 'cart',
      event_label: action
    });
  }
}
```

## Future Enhancements

### Potential Improvements

1. **WhatsApp Business API Integration**
   - Automated order confirmations
   - Order status updates
   - Catalog sync with WhatsApp Business

2. **Enhanced Cart Features**
   - Save for later functionality
   - Share cart via link
   - Cart recommendations

3. **Customer Experience**
   - Order history (requires backend)
   - Wishlist functionality
   - Product reviews and ratings

4. **Analytics Dashboard**
   - Real-time order tracking
   - Sales analytics
   - Customer insights

5. **Multi-Channel Support**
   - SMS fallback option
   - Email order submission
   - Phone call scheduling

## Conclusion

This design document provides a comprehensive technical specification for transforming the ToyaSilk e-commerce website into a WhatsApp-based catalog system. The implementation focuses on:

- **Minimal disruption**: Leveraging existing cart and product browsing functionality
- **User experience**: Seamless WhatsApp integration with clear instructions
- **Reliability**: Robust error handling and fallback mechanisms
- **Maintainability**: Clean architecture with testable components
- **Quality assurance**: Comprehensive testing strategy with property-based tests

The phased implementation approach allows for incremental development and testing, reducing risk and ensuring a smooth transition from traditional e-commerce to WhatsApp-based ordering.
