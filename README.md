# ToyaSilk Hair - WhatsApp Catalog

A modern web catalog for ToyaSilk hair, featuring WhatsApp-based ordering and product management.

## 🌟 Features

- **WhatsApp Ordering** - Customers order directly via WhatsApp with product details
- **Product Manager** - Easy-to-use interface for adding/editing products
- **Length Variants** - Support for multiple lengths with different prices
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Social Media Integration** - Links to Instagram and TikTok
- **LocalStorage Persistence** - Products saved locally (upgradeable to database)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Voyagetechsolutions/toyasilkhair.git
cd toyasilkhair

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see your catalog.

## 📦 Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

The build files will be in the `dist` folder.

## 🛠️ Product Management

### Adding Products

1. Navigate to `/manage-products`
2. Click "Add Product"
3. Upload product image
4. Fill in product details
5. Add length variants with prices
6. Click "Add Product"

### Length Variants

Each product can have multiple lengths with different prices:
- 18 inches - $250
- 22 inches - $299
- 26 inches - $349
- 30 inches - $399

See `LENGTH_VARIANTS_GUIDE.md` for detailed instructions.

## 📱 WhatsApp Integration

When customers checkout, they're redirected to WhatsApp with:
- Product details
- Selected length
- Quantity
- Total price
- Product image

**WhatsApp Number:** +263 77 456 2951

## 🎨 Branding

- **Business Name:** ToyaSilk hair
- **Instagram:** [@toyasilk_hair](https://www.instagram.com/toyasilk_hair/)
- **TikTok:** [@toyasilkhair](https://www.tiktok.com/@toyasilkhair)
- **Location:** Bulawayo, Zimbabwe

## 📂 Project Structure

```
toyasilkhair/
├── public/              # Static assets
│   ├── toyasilkhair.png # Logo and favicon
│   └── ...
├── src/
│   ├── components/      # React components
│   ├── contexts/        # State management
│   ├── pages/          # Page components
│   │   ├── Index.tsx   # Homepage
│   │   ├── Shop.tsx    # Product catalog
│   │   ├── ProductManager.tsx  # Admin interface
│   │   └── Checkout.tsx # WhatsApp checkout
│   └── ...
├── supabase/           # Database migrations (optional)
└── ...
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
```

### WhatsApp Number

Update in:
- `src/pages/Checkout.tsx`
- `src/pages/Contact.tsx`
- `src/components/Footer.tsx`
- `src/components/HeroSection.tsx`

## 📖 Documentation

- `PRODUCT_UPLOAD_GUIDE.md` - How to add products with images
- `LENGTH_VARIANTS_GUIDE.md` - Managing length variants and pricing
- `QUICK_START.md` - Quick reference for product management
- `INSTAGRAM_SETUP.md` - Connect to Instagram API (optional)

## 🚢 Deployment

### Netlify

1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy!

### Vercel

1. Import your GitHub repository
2. Framework: Vite
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy!

## 🔄 Upgrading to Database

Currently, products are stored in localStorage. To upgrade to database storage:

1. Set up Neon or Supabase database
2. Run migrations in `supabase/migrations/`
3. Update `src/contexts/InventoryContext.tsx` to use database
4. See `supabase/migrations/20250101000000_create_products_table.sql`

## 🛡️ Tech Stack

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Build Tool:** Vite
- **State Management:** React Context
- **Routing:** React Router
- **Database:** Neon/Supabase (optional)

## 📝 License

Private - All rights reserved

## 🤝 Support

For support, contact:
- WhatsApp: +263 77 456 2951
- Email: hello@toyasilkhair.com

---

**Made by Voyage Technologies and Solutions**
