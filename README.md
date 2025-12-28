# Furniture Gallery

A professional, responsive website for showcasing furniture for sale with high-resolution images hosted on Google Drive.

## Features

- 📸 **High-Resolution Image Viewer** - Click any item to view full-resolution images in a lightbox
- 🎨 **Professional Design** - Clean, modern interface with smooth animations
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🏷️ **Category Filtering** - Filter furniture by category with one click
- ⚡ **Fast Performance** - Optimized Next.js application with image optimization
- 🌐 **Google Drive Integration** - Images hosted on Google Drive for easy management

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Google Drive account for hosting images
- Vercel account for deployment

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Adding Furniture Items

### Step 1: Upload Images to Google Drive

1. Upload your furniture images to Google Drive
2. Right-click the image and select "Share"
3. Change access to "Anyone with the link can view"
4. Copy the file ID from the share link

**Example:** 
- Share link: `https://drive.google.com/file/d/1ABC123xyz456/view?usp=sharing`
- File ID: `1ABC123xyz456`

### Step 2: Add Item to Data File

Edit `lib/furniture-data.ts` and add a new item to the `furnitureItems` array:

```typescript
{
  id: "7",
  title: "Wooden Dining Chair",
  description: "Comfortable dining chair with cushioned seat. Oak wood construction.",
  price: "€85",
  category: "Dining Room", // or create a new category
  googleDriveId: "YOUR_GOOGLE_DRIVE_FILE_ID_HERE",
}
```

### Step 3: Test Locally

Run `npm run dev` and verify your new item appears correctly.

### Step 4: Deploy

Run the deploy script:
```bash
./deploy.sh
```

## Project Structure

```
furniture-gallery/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main gallery page
│   └── globals.css         # Global styles
├── components/
│   ├── FurnitureCard.tsx   # Individual furniture card
│   └── FurnitureGallery.tsx # Gallery with filtering & lightbox
├── lib/
│   └── furniture-data.ts   # Furniture items data
├── deploy.sh               # Deployment script
├── next.config.ts          # Next.js configuration
└── vercel.json            # Vercel deployment config
```

## Deployment to Vercel

### First Time Setup

1. **Create a GitHub repository:**
   ```bash
   cd /Users/jurgenhofkens/Documents/Code/furniture-gallery
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/furniture-gallery.git
   git push -u origin main
   ```

3. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js and deploy

### Subsequent Deployments

Simply run the deployment script:
```bash
./deploy.sh
```

This will:
- Commit your changes
- Push to GitHub
- Trigger automatic deployment on Vercel

## Customization

### Change Colors

Edit `app/page.tsx` and update the Tailwind CSS classes:
- Background: Change `bg-gradient-to-br from-gray-50 to-gray-100`
- Buttons: Change `bg-blue-600` to your preferred color
- Text: Update text colors with `text-*` classes

### Update Header

Edit `app/page.tsx` to change the title and description in the header section.

### Contact Information

Add your contact details in the footer section of `app/page.tsx`.

## Categories

Available categories:
- Dining Room
- Living Room
- Bedroom
- Storage
- Office

To add a new category, simply use it when adding a furniture item. The gallery will automatically include it in the filter buttons.

## Google Drive Image Requirements

For best results:
- **Format:** JPG or PNG
- **Resolution:** At least 1920x1080 for high-quality display
- **File size:** Under 5MB for faster loading
- **Aspect ratio:** Try to keep images roughly consistent

## Troubleshooting

### Images not loading

1. Verify the Google Drive file ID is correct
2. Check that the file sharing is set to "Anyone with the link"
3. Clear browser cache and reload

### Deployment issues

1. Ensure all changes are committed to Git
2. Verify GitHub repository is connected to Vercel
3. Check Vercel dashboard for build logs

## Tech Stack

- **Framework:** Next.js 15 with App Router
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Image Viewer:** yet-another-react-lightbox
- **Hosting:** Vercel
- **Image Storage:** Google Drive

## License

This is a private project for personal use.

## Support

For issues or questions, refer to the documentation or check the Vercel deployment logs.
