# Instagram Feed Setup Guide

## Current Status

Your Instagram feed section currently shows placeholder icons that link to your Instagram account (@toyasilk_hair). To display your actual Instagram posts, you need to set up Instagram API access.

## Why API Access is Needed

Instagram doesn't allow websites to directly fetch posts without authentication due to privacy and security reasons. You need to:
1. Create a Facebook Developer account
2. Create an app
3. Get an access token
4. Use the Instagram Basic Display API

## Setup Options

### Option 1: Instagram Basic Display API (Free, Recommended)

**Pros:**
- Free
- Official Instagram API
- Shows your recent posts
- Full control

**Cons:**
- Requires Facebook Developer account
- Setup takes 15-30 minutes
- Access token expires every 60 days (can be refreshed)

**Steps:**

1. **Create Facebook Developer Account**
   - Go to https://developers.facebook.com/
   - Click "Get Started"
   - Complete registration

2. **Create an App**
   - Go to https://developers.facebook.com/apps
   - Click "Create App"
   - Choose "Consumer" as app type
   - Name it "ToyaSilk Instagram Feed"

3. **Add Instagram Basic Display**
   - In your app dashboard, click "Add Product"
   - Find "Instagram Basic Display" and click "Set Up"

4. **Configure Instagram Basic Display**
   - Click "Create New App" in Instagram Basic Display
   - Fill in:
     - Display Name: ToyaSilk Hair
     - Valid OAuth Redirect URIs: `https://yourdomain.com/auth/instagram/callback`
     - Deauthorize Callback URL: `https://yourdomain.com/auth/instagram/deauthorize`
     - Data Deletion Request URL: `https://yourdomain.com/auth/instagram/delete`

5. **Add Instagram Test User**
   - Go to "Roles" > "Instagram Testers"
   - Click "Add Instagram Testers"
   - Enter your Instagram username: `toyasilk_hair`
   - Accept the invitation in your Instagram app

6. **Get Access Token**
   - Go to "Basic Display" > "User Token Generator"
   - Click "Generate Token" next to your Instagram account
   - Copy the access token

7. **Add Token to Your Website**
   - Open `.env` file
   - Add: `VITE_INSTAGRAM_ACCESS_TOKEN=your_token_here`

8. **Update the Code**
   - The code is already prepared in `src/components/InstagramFeed.tsx`
   - Uncomment the API call section
   - Restart your development server

### Option 2: Third-Party Service (Easiest)

**Recommended Services:**

1. **SnapWidget** (https://snapwidget.com/)
   - Free tier available
   - Easy embed code
   - No coding required
   - Paste embed code in your website

2. **Juicer** (https://www.juicer.io/)
   - Free for 1 social feed
   - Aggregates multiple platforms
   - Nice customization options

3. **Curator** (https://curator.io/)
   - Free trial
   - Professional features
   - Good for businesses

**How to Use:**
1. Sign up for the service
2. Connect your Instagram account
3. Get the embed code
4. Replace the InstagramFeed component with the embed code

### Option 3: Manual Update (Simplest, No API)

**For now, you can:**

1. Take screenshots of your 6 best Instagram posts
2. Save them as:
   - `public/instagram-1.jpg`
   - `public/instagram-2.jpg`
   - `public/instagram-3.jpg`
   - `public/instagram-4.jpg`
   - `public/instagram-5.jpg`
   - `public/instagram-6.jpg`

3. Update `src/components/InstagramFeed.tsx`:

```typescript
const placeholderPosts = [
  { id: '1', media_url: '/instagram-1.jpg', permalink: 'https://www.instagram.com/p/YOUR_POST_ID/' },
  { id: '2', media_url: '/instagram-2.jpg', permalink: 'https://www.instagram.com/p/YOUR_POST_ID/' },
  // ... etc
];
```

4. Update manually when you want to change the displayed posts

## Recommended Approach

**For Quick Launch:**
- Use Option 3 (Manual Update) - Takes 5 minutes
- Upload 6 of your best product photos
- Update the links to point to actual Instagram posts

**For Long-term:**
- Set up Option 1 (Instagram API) - Takes 30 minutes
- Automatic updates when you post on Instagram
- Professional integration

**For Easiest:**
- Use Option 2 (SnapWidget) - Takes 10 minutes
- Free tier works great
- No maintenance needed

## Current Implementation

The Instagram feed section currently:
- ✅ Links to your Instagram account (@toyasilk_hair)
- ✅ Links to your TikTok account (@toyasilkhair)
- ✅ Shows Instagram icon placeholders
- ✅ Has hover effects
- ⏳ Needs actual post images (use one of the options above)

## Need Help?

If you want me to:
1. Help you set up the Instagram API
2. Implement a third-party service
3. Set up manual image updates

Just let me know which option you prefer!

## Quick Start (Manual Method)

1. Go to your Instagram: https://www.instagram.com/toyasilk_hair/
2. Save 6 of your best product photos
3. Put them in the `public` folder as `instagram-1.jpg` through `instagram-6.jpg`
4. I'll update the code to use them
5. Done! Your real Instagram photos will show on the website

This takes 5 minutes and works immediately!
