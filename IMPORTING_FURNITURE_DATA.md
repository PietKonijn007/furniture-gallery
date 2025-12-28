# Importing Your Furniture Data

## Current CSV Analysis

Your CSV file contains **13 beautiful Louis XV and Louis XVI style furniture pieces** with:
- ✅ English descriptions (excellent, detailed)
- ✅ Dutch descriptions (complete translations)
- ❌ **Google Drive File IDs** (MISSING - currently has Google Photos links)

## What's Missing

### Critical: Google Drive File IDs

Your CSV currently has Google Photos links like:
```
https://photos.google.com/photo/AF1QipMFPD4Gqej466CF1wXn172jEPOrtGbJY-spCSeV
```

But the website needs **Google Drive file IDs** like:
```
1ABC123xyz456DEF789
```

## How to Get Google Drive File IDs

### Step 1: Move Photos to Google Drive

1. Open Google Photos and select the furniture images
2. Download them to your computer, OR
3. Use Google Takeout to export from Google Photos

### Step 2: Upload to Google Drive

1. Go to [drive.google.com](https://drive.google.com)
2. Create a folder called "Furniture Gallery"
3. Upload all 13 furniture images

### Step 3: Get the File ID for Each Image

For EACH image in Google Drive:

1. **Right-click the image** → Select **"Share"**
2. Click **"Change to anyone with the link"**
3. Set to **"Anyone with the link can view"**
4. Click **"Copy link"**

The link will look like:
```
https://drive.google.com/file/d/1ABC123xyz456DEF789/view?usp=sharing
```

5. **Extract just the ID** (the part between `/d/` and `/view`):
```
1ABC123xyz456DEF789
```

### Step 4: Update Your CSV

Add a new column called "Google Drive File ID" to your CSV:

```csv
Image Reference,English Description,Dutch Description,Google Drive File ID
https://photos.google.com/...,A Fine 20th C. Louis XVI...,Een fraaie 20e-eeuwse...,1ABC123xyz456DEF789
```

## Your Furniture Pieces

Based on your CSV, here are the 13 items you need to get Drive IDs for:

1. **Louis XVI Style Marquetry Tall Case Clock** - Mahogany with Sèvres plaques
2. **Louis XVI Style Sectional Corner Library Bookcase** - Walnut with urn marquetry
3. **Four-Piece Silver Tea and Coffee Service** - Neoclassical with zoomorphic spouts
4. **Louis XV Style Five-Piece Bedroom Suite** - Cream lacquer with gilt accents
5. **Louis XV Style Two-Tier Occasional Table** - Geometric parquetry with brass gallery
6. **Transitional Style Oval Side Table** - Louis XV/XVI blend with ormolu
7. **Louis XV Style Bombe Commode** - Floral basket marquetry with marble top
8. **Louis XVI Style Breakfront Credenza** - Floral marquetry with porcelain plaques
9. **Louis XVI Style Painted Five-Door Armoire** - Cream with carved medallions
10. **Louis XV Style Dining Table and Chair Set** - Walnut with burl wood veneer
11. **Louis XVI Style Breakfront Credenza** (2nd variant) - With fleur-de-lis parquetry
12. **Louis XVI Style Meuble d'Appui** - With Sèvres plaques and bronze medallion
13. **Louis XV Style Walnut Vitrine** - Bombe form with curved glass

## Optional: Add Categories

Consider adding a "Category" column to help organize the pieces:

Suggested categories:
- **Storage & Display** (bookcases, vitrines, armoires)
- **Dining** (tables, chairs)
- **Bedroom** (bedroom suite, beds)
- **Accent Furniture** (side tables, occasional tables, commodes)
- **Decorative Objects** (tea service, clocks)

## Next Steps

1. ✅ Transfer all 13 images to Google Drive
2. ✅ Share each image with "Anyone with the link"
3. ✅ Extract all 13 file IDs
4. ✅ Create updated CSV with file IDs
5. ✅ Optionally add category column
6. ✅ Update `lib/furniture-data.ts` with the new data

## Need Help?

Once you have the Google Drive file IDs, I can help you:
- Create a script to parse your CSV automatically
- Update the furniture data file
- Deploy the website with your actual furniture images

## Example of Final Data Structure

```typescript
{
  id: "1",
  title: "Louis XVI Style Marquetry Tall Case Clock",
  description: "A Fine 20th C. Louis XVI Style Marquetry Tall Case Clock. Crafted from rich mahogany and varied woods...",
  descriptionDutch: "Een fraaie 20e-eeuwse staande klok in Lodewijk XVI-stijl met marqueterie...",
  category: "Decorative Objects",
  googleDriveId: "YOUR_ACTUAL_FILE_ID_HERE",
}
```
