# Length Variants & Pricing Guide

## Overview

Your Product Manager now supports adding multiple length options with different prices for the same wig style. This is perfect for hair products where longer lengths cost more.

## How It Works

### Example: Water Wave Wig

Instead of creating separate products for each length, you can now add one product with multiple variants:

- **Water Wave - 18 inches** → $250
- **Water Wave - 22 inches** → $299
- **Water Wave - 26 inches** → $349
- **Water Wave - 30 inches** → $399

All variants share:
- Same product name
- Same image
- Same description
- Same texture/category

But each variant has its own:
- Length
- Price
- Cost
- Stock quantity
- Unique SKU

## Step-by-Step: Adding a Product with Length Variants

### 1. Go to Product Manager
- Visit `/manage-products`
- Click "Add Product"

### 2. Fill in Basic Product Info

**Product Details (shared by all lengths):**
- Upload product image
- Product Name: e.g., "Luxe Water Wave"
- Base SKU: e.g., "LWW-001"
- Category: Select from dropdown
- Texture: e.g., "Water Wave"
- Description: Product description

### 3. Add Length Variants

**First Variant (automatically shown):**
- Length: `18 inches`
- Price: `250.00`
- Cost: `125.00` (optional - your cost)
- Stock: `15`

**Add More Lengths:**
- Click "Add Length" button
- Fill in details for each length

**Example Setup:**
```
Variant 1:
- Length: 18 inches
- Price: $250
- Cost: $125
- Stock: 15

Variant 2:
- Length: 22 inches
- Price: $299
- Cost: $150
- Stock: 20

Variant 3:
- Length: 26 inches
- Price: $349
- Cost: $175
- Stock: 12

Variant 4:
- Length: 30 inches
- Price: $399
- Cost: $200
- Stock: 8
```

### 4. Save

Click "Add Product with X Variants" button

## What Happens

The system creates separate product entries for each length:
- Each appears as a separate item in your catalog
- Each has its own SKU (e.g., LWW-001-18in, LWW-001-22in)
- Customers can see all lengths and choose
- Each length can be ordered independently via WhatsApp

## SKU Naming

**Base SKU:** `LWW-001`

**Automatic SKU Generation:**
- 18 inches → `LWW-001-18inches`
- 22 inches → `LWW-001-22inches`
- 26 inches → `LWW-001-26inches`
- 30 inches → `LWW-001-30inches`

## Pricing Strategy Tips

### Common Pricing Patterns

**Linear Increase:**
- 18" → $250
- 22" → $300 (+$50)
- 26" → $350 (+$50)
- 30" → $400 (+$50)

**Incremental Increase:**
- 18" → $250
- 22" → $299 (+$49)
- 26" → $359 (+$60)
- 30" → $429 (+$70)

**Bundle Pricing:**
- 18" → $250
- 22" → $280 (popular length, competitive price)
- 26" → $350
- 30" → $420

## Managing Variants

### Editing a Variant
- Each length variant appears as a separate product card
- Click "Edit" on any variant to update its details
- Changes only affect that specific length

### Deleting a Variant
- Click the trash icon on any variant
- Only that specific length will be deleted
- Other lengths remain available

### Stock Management
- Each length has independent stock
- Update stock for each length separately
- Low stock alerts work per variant

## Customer Experience

### In the Catalog
Customers see each length as a separate product:
- "Luxe Water Wave - 18 inches - $250"
- "Luxe Water Wave - 22 inches - $299"
- "Luxe Water Wave - 26 inches - $349"

### WhatsApp Orders
When ordering, the message includes:
- Product name
- Specific length chosen
- Price for that length
- Quantity

Example:
```
Hello! I would like to order:

• Luxe Water Wave
  Texture: Water Wave
  Length: 22 inches
  Quantity: 1
  Price: $299.00

Total: $299.00
```

## Best Practices

### 1. Consistent Naming
Use the same format for all lengths:
- ✅ "18 inches", "22 inches", "26 inches"
- ❌ "18in", "22 inch", "26"

### 2. Clear Pricing
Make sure price increases make sense:
- Longer = More expensive
- Consistent increments
- Competitive with market

### 3. Stock Management
- Keep popular lengths (20-24") well-stocked
- Monitor which lengths sell fastest
- Adjust inventory accordingly

### 4. Product Photos
- Use the same image for all lengths
- Or upload different images showing the length
- Ensure image clearly shows the texture

## Quick Reference

### Adding Single Length Product
1. Fill basic info
2. Add one length variant
3. Save

### Adding Multiple Lengths
1. Fill basic info
2. Add first length variant
3. Click "Add Length" for each additional length
4. Fill in details for each
5. Save all at once

### Removing a Length Variant
- Click the X button next to the variant
- Only works if you have more than one variant
- Changes before saving

## Common Questions

**Q: Can I add more lengths later?**
A: Yes! Just add a new product with the same name and new length.

**Q: Can I change prices for existing lengths?**
A: Yes! Click "Edit" on that length variant and update the price.

**Q: Do I need different images for each length?**
A: No, all lengths share the same image. But you can create separate products with different images if you prefer.

**Q: How do customers know which length to choose?**
A: They see all available lengths in the catalog with their prices and can choose based on their preference and budget.

**Q: Can I have different stock for each length?**
A: Yes! Each length has its own stock counter.

## Example: Complete Product Setup

**Product:** Bone Straight Wig

**Basic Info:**
- Name: Bone Straight Luxury
- SKU: BSL-001
- Category: Straight
- Texture: Bone Straight
- Description: Ultra-sleek bone straight wig with natural shine

**Length Variants:**

| Length | Price | Cost | Stock | SKU |
|--------|-------|------|-------|-----|
| 16 inches | $220 | $110 | 20 | BSL-001-16inches |
| 20 inches | $270 | $135 | 25 | BSL-001-20inches |
| 24 inches | $320 | $160 | 18 | BSL-001-24inches |
| 28 inches | $380 | $190 | 12 | BSL-001-28inches |
| 32 inches | $450 | $225 | 8 | BSL-001-32inches |

**Result:** 5 separate products in catalog, all with same image and description, but different lengths and prices.

---

Need help setting up your products? Just ask!
