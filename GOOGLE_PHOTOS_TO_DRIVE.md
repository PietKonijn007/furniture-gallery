# Converting Google Photos to Google Drive

## Current Status

Your updated CSV contains **Google Photos sharing links** like:
```
https://photos.app.goo.gl/EnAk6KGbZSTresdy9
```

❌ **These won't work directly with the website** - The website needs Google Drive file IDs.

## Why Google Drive?

The Next.js Image component and our configuration require stable, direct image URLs that Google Drive provides. Google Photos links are dynamic and won't work for a public website.

## Quick Conversion Process

### Option 1: Download & Re-upload (Recommended)

1. **Download all 13 images from Google Photos**
   - Open each link in your browser
   - Click the download button (⬇️) on each photo
   - Save to a folder on your computer

2. **Upload to Google Drive**
   - Go to [drive.google.com](https://drive.google.com)
   - Create a folder: "Furniture Collection"
   - Drag and drop all 13 images into this folder

3. **Share each image**
   - Right-click each image → "Share"
   - Change to "Anyone with the link" → "Viewer"
   - Copy the link (will look like: `https://drive.google.com/file/d/1ABC123xyz.../view`)
   - Extract the ID (the part between `/d/` and `/view`): `1ABC123xyz...`

4. **Create a simple text file with the IDs**
   ```
   1. Louis XVI Clock: 1ABC123xyz...
   2. Library Bookcase: 1DEF456xyz...
   3. Silver Tea Service: 1GHI789xyz...
   ... etc
   ```

5. **Send me the list and I'll update the website**

### Option 2: Google Photos Album (Alternative)

If you want to keep using Google Photos:
1. Create a Google Photos album with all 13 images
2. Share the album publicly
3. However, this would require significant changes to the website architecture

**Recommendation:** Use Option 1 - it's the cleanest solution and gives you full control.

## Your 13 Furniture Pieces to Upload

Here's the list for easy reference:

1. ✅ Louis XVI Style Marquetry Tall Case Clock
2. ✅ Louis XVI Style Sectional Corner Library Bookcase
3. ✅ Four-Piece Silver Tea and Coffee Service
4. ✅ Louis XV Style Five-Piece Bedroom Suite
5. ✅ Louis XV Style Two-Tier Occasional Table
6. ✅ Transitional Style Oval Side Table
7. ✅ Louis XV Style Bombe Commode
8. ✅ Louis XVI Style Breakfront Credenza (variant 1)
9. ✅ Louis XVI Style Painted Five-Door Armoire
10. ✅ Louis XV Style Dining Table and Chair Set
11. ✅ Louis XVI Style Breakfront Credenza (variant 2)
12. ✅ Louis XVI Style Meuble d'Appui
13. ✅ Louis XV Style Walnut Vitrine

## Time Estimate

- Downloading 13 photos: ~5 minutes
- Uploading to Google Drive: ~5 minutes
- Sharing and collecting IDs: ~10 minutes
- **Total: ~20 minutes**

## What Happens Next

Once you provide the Google Drive file IDs:
1. I'll update the `lib/furniture-data.ts` file with your actual data
2. The website will display your real furniture images
3. You can test it locally
4. Deploy to Vercel with `./deploy.sh`
5. Your website will be live!

## Need Help?

Just provide me with the 13 Google Drive file IDs in any format:
- A list in a text file
- An updated CSV with a "Google Drive ID" column
- A simple numbered list in chat

I'll handle the rest!
