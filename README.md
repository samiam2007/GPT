# MLS Flyer Generator

A mobile-first web application that converts MLS listing URLs into professional, high-value real estate flyers. Generate beautiful flyers with property photos, details, and agent information in seconds.

## Features

- **Mobile-Responsive Design** - Optimized for mobile devices with a clean, intuitive interface
- **MLS URL Import** - Paste any MLS listing URL to automatically extract property information
- **Multiple Templates** - Choose from Modern, Classic, or Luxury flyer designs
- **Photo Selection** - Select up to 6 photos from the listing to feature on your flyer
- **Export Options** - Download flyers as high-resolution PDFs or images
- **Agent Information** - Automatically includes agent contact details and branding
- **Professional Layouts** - Pre-designed templates that highlight key property features

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for responsive styling
- **html2canvas** for flyer rendering
- **jsPDF** for PDF generation
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:3000`

## Usage

1. **Enter MLS URL** - Paste any MLS listing URL (Realtor.com, Zillow, Redfin, etc.)
2. **Or Try Sample** - Click "Try with Sample Listing" to see a demo
3. **Choose Template** - Select from Modern, Classic, or Luxury designs
4. **Select Photos** - Pick up to 6 photos to feature on your flyer
5. **Export** - Download as PDF or high-resolution image
6. **Share** - Use the flyer for marketing, social media, or print

## Features in Detail

### Template Styles

- **Modern** - Clean, contemporary design with blue accents
- **Classic** - Traditional layout with professional styling
- **Luxury** - Dark, elegant design with gold accents

### Data Extraction

The app extracts the following information from MLS listings:

- Property address and location
- Price
- Bedrooms, bathrooms, square footage
- Year built and lot size
- Property description
- Key features and amenities
- All listing photos
- Agent name, contact info, and photo
- Brokerage information
- MLS number

### Export Formats

- **PDF** - Letter-sized (8.5" x 11") perfect for printing
- **PNG Image** - High-resolution (3x scale) for digital sharing

## Future Enhancements

- Real MLS API integration (RESO Web API, Bridge Interactive)
- More template designs
- Custom branding options
- Batch flyer generation
- Social media optimized formats
- QR code generation for virtual tours
- Multi-language support

## Notes

This is currently a demo version using sample data. To integrate with real MLS platforms, you would need:

1. MLS API access and credentials
2. Backend proxy server to handle API requests
3. Data parsing for different MLS formats
4. CORS handling for cross-origin requests

## License

MIT