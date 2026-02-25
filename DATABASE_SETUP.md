# Database Setup Guide - Make Products Visible Everywhere

## Problem

Products are currently stored in **localStorage** which means:
- ❌ Products only visible on the device where you added them
- ❌ Other devices can't see your products
- ❌ Products lost if browser data is cleared

## Solution

Use **Supabase database** to store products:
- ✅ Products visible on ALL devices
- ✅ Products never lost
- ✅ Multiple people can manage products
- ✅ Automatic backups

## Quick Setup (5 minutes)

### Step 1: Run the Database Migration

You need to create the `products` table in your Supabase database.

**Using Supabase Dashboard (Recommended - 2 minutes)**

1. **Open Supabase Dashboard**
   - Go to https://supabase.com/dashboard
   - Select your project: `bexuunjhnxtqufmwbgmh`

2. **Open SQL Editor**
   - Click "SQL Editor" in the left sidebar
   - Click "New Query" button

3. **Copy the Migration SQL**
   - Open the file: `supabase/migrations/COMBINED_MIGRATION.sql`
   - Copy ALL the SQL code from that file
   - Paste it into the SQL Editor

4. **Run the Migration**
   - Click the "Run" button (or press Ctrl+Enter)
   - You should see: ✅ "Success. No rows returned"

5. **Verify Tables Created**
   - Click "Table Editor" in the left sidebar
   - You should see 3 new tables:
     - `products` ✅
     - `orders` ✅
     - `inquiries` ✅

That's it! Your database is ready.

### Step 2: Verify the Setup

1. Go to your website: https://toyasilkhair.vercel.app/manage-products
2. Add a test product
3. Open the website on another device or browser
4. The product should appear!

### Step 3: Migrate Existing Products (If Any)

If you already added products in localStorage on one device:

1. Open that device's browser
2. Open Developer Console (F12)
3. Go to "Console" tab
4. Run this code:

```javascript
// Get products from localStorage
const products = JSON.parse(localStorage.getItem('toyasilk_products') || '[]');
console.log('Found products:', products);

// You'll need to manually re-add these products via /manage-products
// The database version will then be available everywhere
```

5. Manually re-add those products via `/manage-products`

## What Changed

### Before (localStorage)
```
Your Device → localStorage → Products only on your device
```

### After (Database)
```
Any Device → Supabase Database → Products visible everywhere
```

## Testing

1. **Add a product on your computer**
   - Go to `/manage-products`
   - Add a product with image

2. **Check on your phone**
   - Open https://toyasilkhair.vercel.app/shop
   - Product should appear!

3. **Check on another computer**
   - Open the website
   - Product should appear!

## Troubleshooting

### "Error loading products"

Check your `.env` file has correct Supabase credentials:

```env
VITE_SUPABASE_URL=https://bexuunjhnxtqufmwbgmh.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### "Products not showing"

1. Check Supabase dashboard → Table Editor → products table
2. Verify products exist in the database
3. Check browser console for errors (F12)

### "Cannot add products"

1. Verify the migration ran successfully
2. Check Supabase dashboard → SQL Editor → Run the migration again
3. Check browser console for errors

## Benefits of Database Storage

✅ **Multi-device access** - Manage products from anywhere  
✅ **Team collaboration** - Multiple people can add products  
✅ **Never lose data** - Automatic backups  
✅ **Better performance** - Optimized queries  
✅ **Scalable** - Handle thousands of products  

## Next Steps

1. Run the migration (Step 1 above)
2. Test by adding a product
3. Verify it appears on other devices
4. Start adding your real products!

## Need Help?

If you encounter any issues:
1. Check the Supabase dashboard for errors
2. Check browser console (F12) for error messages
3. Verify your `.env` file has correct credentials

---

**Once the migration is complete, all your products will be accessible from any device!** 🎉
